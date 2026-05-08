"""
Conversation memory manager for the AI chat service.
Stores and retrieves conversation history per user/session.
"""
from typing import Optional
from collections import defaultdict
from datetime import datetime, timedelta

# In-memory conversation store (replace with Redis/MongoDB in production)
_conversations: dict[str, list[dict]] = defaultdict(list)
_last_activity: dict[str, datetime] = {}

MAX_HISTORY = 20  # Max messages to keep per session
SESSION_TIMEOUT = timedelta(hours=2)


def get_conversation(session_id: str) -> list[dict]:
    """Get conversation history for a session."""
    _cleanup_expired()
    return _conversations.get(session_id, [])


def add_message(session_id: str, role: str, content: str):
    """Add a message to conversation history."""
    _conversations[session_id].append({
        "role": role,
        "content": content,
        "timestamp": datetime.now().isoformat(),
    })
    _last_activity[session_id] = datetime.now()
    
    # Trim to max history
    if len(_conversations[session_id]) > MAX_HISTORY:
        _conversations[session_id] = _conversations[session_id][-MAX_HISTORY:]


def clear_conversation(session_id: str):
    """Clear conversation history for a session."""
    _conversations.pop(session_id, None)
    _last_activity.pop(session_id, None)


def get_formatted_history(session_id: str, last_n: int = 10) -> list[dict]:
    """Get formatted history for LLM context."""
    history = get_conversation(session_id)
    recent = history[-last_n:] if len(history) > last_n else history
    return [{"role": msg["role"], "content": msg["content"]} for msg in recent]


def get_conversation_summary(session_id: str) -> Optional[str]:
    """Generate a brief summary of the conversation context."""
    history = get_conversation(session_id)
    if not history:
        return None
    
    topics = set()
    for msg in history:
        content = msg["content"].lower()
        if any(w in content for w in ["blouse", "kurti", "bridal", "saree", "lehenga"]):
            topics.add("clothing/design")
        if any(w in content for w in ["measure", "size", "bust", "waist", "shoulder"]):
            topics.add("measurements")
        if any(w in content for w in ["order", "track", "status", "delivery"]):
            topics.add("orders")
        if any(w in content for w in ["pay", "price", "cost", "razorpay", "advance"]):
            topics.add("payments")
        if any(w in content for w in ["book", "consult", "appointment", "video"]):
            topics.add("booking")
    
    if topics:
        return f"Previous topics discussed: {', '.join(topics)}"
    return None


def _cleanup_expired():
    """Remove expired sessions."""
    now = datetime.now()
    expired = [sid for sid, last in _last_activity.items() if now - last > SESSION_TIMEOUT]
    for sid in expired:
        _conversations.pop(sid, None)
        _last_activity.pop(sid, None)
