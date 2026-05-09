"""
Sui-Suto AI Service — FastAPI Application
RAG-enhanced chatbot, STT, content generation, and design recommendations.
"""
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import os
import uuid

from app.rag_engine import retrieve_context, ingest_knowledge_base
from app.memory import (
    add_message, get_formatted_history, get_conversation_summary, clear_conversation
)
from app.stt_service import transcribe_audio
from app.recommendations import get_ai_recommendations

app = FastAPI(title="Sui-Suto AI Service", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://sui-suto.vercel.app",
        "https://sui-suto-backend.onrender.com",
        "http://localhost:5173",
        "http://localhost:5000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ingest knowledge base on startup
@app.on_event("startup")
async def startup():
    ingest_knowledge_base()


# ─── Models ───────────────────────────────────────────────
class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    message: str
    history: Optional[List[ChatMessage]] = []
    language: Optional[str] = "en"
    session_id: Optional[str] = None

class ContentRequest(BaseModel):
    keywords: str
    category: Optional[str] = "blouse"
    language: Optional[str] = "en"

class RecommendRequest(BaseModel):
    query: str


# ─── System Prompt ────────────────────────────────────────
SYSTEM_PROMPT = """You are the AI styling assistant for Sui-Suto by Chandrima, a premium custom tailoring boutique in Kolkata, India.

You ONLY answer questions about:
1. FEATURES & SERVICES — platform capabilities, blouse stitching, kurti, bridal wear, alterations, pickup & delivery, video consultation
2. ORDERS — order process, status tracking, timelines, pickup/delivery
3. PAYMENTS — payment methods (Razorpay UPI/Cards), advance (50%), remaining, no-return policy, invoices
4. SIZE & MEASUREMENTS — how to take measurements (bust, waist, shoulder, blouse length, sleeve length, neck depth), fitting preferences, sleeve types
5. STYLE & DESIGN — design suggestions, fabric recommendations, trending styles, color combinations, neck patterns, sleeve styles

For ANY unrelated questions, politely decline: "I can help you with our services, designs, orders, payments, and measurements. For other queries, please contact us directly."

IMPORTANT RULES:
- Be warm, professional, and helpful
- Use the customer's language (English or Bengali) as appropriate
- Reference the provided context when available
- Keep responses concise but informative (max 3-4 paragraphs)
- Always mention booking a consultation when giving design advice
- Remind about the no-return policy when discussing payments: "Since all items are custom-tailored, returns are not accepted. Free fitting adjustments within 7 days."
"""


# ─── Endpoints ────────────────────────────────────────────
@app.get("/health")
def health():
    return {"status": "ok", "service": "ai-service", "version": "2.0.0"}


@app.post("/api/chat")
async def chat(request: ChatRequest):
    """RAG-enhanced chat with conversation memory."""
    try:
        groq_key = os.getenv("GROQ_API_KEY")
        if not groq_key:
            return {"response": "AI service is not configured. Please set up the GROQ_API_KEY."}

        from groq import Groq
        client = Groq(api_key=groq_key)

        # Session management
        session_id = request.session_id or str(uuid.uuid4())

        # Retrieve RAG context
        rag_context = retrieve_context(request.message, n_results=3)

        # Get conversation summary
        conv_summary = get_conversation_summary(session_id)

        # Build system prompt with RAG context
        enhanced_prompt = SYSTEM_PROMPT
        if rag_context:
            enhanced_prompt += f"\n\n--- RELEVANT KNOWLEDGE BASE CONTEXT ---\n{rag_context}\n--- END CONTEXT ---\n\nUse the above context to provide accurate, specific answers."
        if conv_summary:
            enhanced_prompt += f"\n\nConversation context: {conv_summary}"

        # Build messages
        messages = [{"role": "system", "content": enhanced_prompt}]

        # Add conversation history from memory
        history = get_formatted_history(session_id, last_n=8)
        messages.extend(history)

        # Add current message
        messages.append({"role": "user", "content": request.message})

        # Get LLM response
        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=messages,
            temperature=0.7,
            max_tokens=600,
        )

        response_text = completion.choices[0].message.content

        # Save to conversation memory
        add_message(session_id, "user", request.message)
        add_message(session_id, "assistant", response_text)

        return {
            "response": response_text,
            "session_id": session_id,
        }
    except Exception as e:
        return {
            "response": f"I apologize, I'm having technical difficulties. Please try again or contact us directly.",
            "error": str(e)[:100],
        }


@app.post("/api/chat/clear")
async def clear_chat(session_id: str = ""):
    """Clear conversation history for a session."""
    if session_id:
        clear_conversation(session_id)
    return {"message": "Conversation cleared"}


@app.post("/api/transcribe")
async def transcribe(
    audio: UploadFile = File(...),
    language: str = Form(default="auto"),
):
    """Transcribe audio to text using Groq Whisper."""
    try:
        audio_bytes = await audio.read()
        result = await transcribe_audio(audio_bytes, language)
        return result
    except Exception as e:
        return {"error": str(e), "text": "", "success": False}


@app.post("/api/recommend")
async def recommend(request: RecommendRequest):
    """Get AI-powered design recommendations."""
    try:
        result = await get_ai_recommendations(request.query)
        return {"recommendations": result}
    except Exception as e:
        return {"error": str(e)}


@app.post("/api/generate-content")
async def generate_content(request: ContentRequest):
    """Generate product descriptions, SEO text, and social media content."""
    try:
        groq_key = os.getenv("GROQ_API_KEY")
        if not groq_key:
            return {"error": "GROQ_API_KEY not configured"}

        from groq import Groq
        client = Groq(api_key=groq_key)

        prompt = f"""Generate premium product content for Sui-Suto by Chandrima, a custom tailoring boutique.

Keywords: "{request.keywords}"
Category: {request.category}
Target Language: {request.language}

Return a JSON object with these fields:
- "description_en": Elegant English product description (2-3 sentences)
- "description_bn": Bengali translation of the description
- "seo_text": SEO-optimized paragraph for the website
- "hashtags": Array of 5-8 relevant hashtags
- "instagram_caption": Instagram-ready caption with emojis (max 150 words)
- "suggested_price_range": Estimated price range based on the category"""

        completion = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.8,
            max_tokens=800,
        )
        return {"content": completion.choices[0].message.content}
    except Exception as e:
        return {"error": str(e)}


@app.post("/api/reingest")
async def reingest_knowledge():
    """Force re-ingest knowledge base documents."""
    from app.rag_engine import reingest
    collection = reingest()
    return {"message": f"Re-ingested. Total documents: {collection.count()}"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
