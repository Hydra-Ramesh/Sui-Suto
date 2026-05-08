"""
Design recommendation engine.
Analyzes user preferences and suggests designs based on occasion, body type, and style.
"""
import os
from typing import Optional


DESIGN_CATALOG = [
    {"id": "d1", "name": "Royal Maroon Bridal Blouse", "category": "bridal", "neck": "Deep Back", "sleeve": "Full", "fabric": "Brocade", "occasion": "wedding", "price_min": 5000, "price_max": 12000, "style": "traditional", "embellishment": "zardozi"},
    {"id": "d2", "name": "Gold Embroidered Silk Blouse", "category": "blouse", "neck": "Round", "sleeve": "Short", "fabric": "Silk", "occasion": "festive", "price_min": 1500, "price_max": 3000, "style": "traditional", "embellishment": "thread_work"},
    {"id": "d3", "name": "Indigo A-Line Kurti", "category": "kurti", "neck": "V-Neck", "sleeve": "Three-Quarter", "fabric": "Cotton", "occasion": "casual", "price_min": 1200, "price_max": 2500, "style": "contemporary", "embellishment": "none"},
    {"id": "d4", "name": "Pastel Pink Puff Sleeve Blouse", "category": "blouse", "neck": "Boat Neck", "sleeve": "Puff", "fabric": "Georgette", "occasion": "party", "price_min": 800, "price_max": 2000, "style": "modern", "embellishment": "sequin"},
    {"id": "d5", "name": "Bridal Lehenga Blouse Set", "category": "bridal", "neck": "Sweetheart", "sleeve": "Cap", "fabric": "Velvet", "occasion": "wedding", "price_min": 8000, "price_max": 25000, "style": "luxury", "embellishment": "mirror_work"},
    {"id": "d6", "name": "Everyday Cotton Kurti", "category": "kurti", "neck": "Round", "sleeve": "Short", "fabric": "Cotton", "occasion": "daily", "price_min": 800, "price_max": 1500, "style": "casual", "embellishment": "none"},
    {"id": "d7", "name": "Black Halter Party Blouse", "category": "blouse", "neck": "Halter", "sleeve": "Sleeveless", "fabric": "Georgette", "occasion": "party", "price_min": 1000, "price_max": 2500, "style": "modern", "embellishment": "beadwork"},
    {"id": "d8", "name": "Festive Red Bell Sleeve Kurti", "category": "kurti", "neck": "Square", "sleeve": "Bell", "fabric": "Chanderi", "occasion": "festive", "price_min": 1500, "price_max": 3500, "style": "fusion", "embellishment": "block_print"},
    {"id": "d9", "name": "Banarasi Silk Bridal Blouse", "category": "bridal", "neck": "High Neck", "sleeve": "Full", "fabric": "Brocade", "occasion": "wedding", "price_min": 6000, "price_max": 15000, "style": "traditional", "embellishment": "zari"},
    {"id": "d10", "name": "Sage Green Anarkali Kurti", "category": "kurti", "neck": "V-Neck", "sleeve": "Three-Quarter", "fabric": "Georgette", "occasion": "festive", "price_min": 2000, "price_max": 5000, "style": "contemporary", "embellishment": "thread_work"},
]


def get_recommendations(
    occasion: Optional[str] = None,
    category: Optional[str] = None,
    budget_max: Optional[int] = None,
    style: Optional[str] = None,
    preferred_neck: Optional[str] = None,
    preferred_sleeve: Optional[str] = None,
    limit: int = 5,
) -> list[dict]:
    """
    Get design recommendations based on preferences.
    """
    results = []
    
    for design in DESIGN_CATALOG:
        score = 0
        
        # Category match
        if category and design["category"] == category.lower():
            score += 3
        
        # Occasion match
        if occasion:
            occ = occasion.lower()
            if design["occasion"] == occ:
                score += 3
            elif occ in ["wedding", "bridal"] and design["occasion"] == "wedding":
                score += 3
            elif occ in ["party", "evening"] and design["occasion"] == "party":
                score += 2
        
        # Budget match
        if budget_max and design["price_min"] <= budget_max:
            score += 2
            if design["price_max"] <= budget_max:
                score += 1
        
        # Style match
        if style and design["style"] == style.lower():
            score += 2
        
        # Neck preference
        if preferred_neck and design["neck"].lower() == preferred_neck.lower():
            score += 1
        
        # Sleeve preference
        if preferred_sleeve and design["sleeve"].lower() == preferred_sleeve.lower():
            score += 1
        
        if score > 0:
            results.append({**design, "match_score": score})
    
    # Sort by score descending
    results.sort(key=lambda x: x["match_score"], reverse=True)
    return results[:limit]


async def get_ai_recommendations(user_query: str) -> str:
    """Use LLM to parse user query and generate recommendations."""
    groq_key = os.getenv("GROQ_API_KEY")
    if not groq_key:
        return "AI recommendation service not available."

    try:
        from groq import Groq
        client = Groq(api_key=groq_key)

        # First, extract preferences from the query
        extract_prompt = f"""Extract design preferences from this customer query. Return JSON only:
Query: "{user_query}"

Return format:
{{"occasion": "wedding/party/casual/festive/daily or null", "category": "blouse/kurti/bridal or null", "budget_max": number or null, "style": "traditional/modern/contemporary/fusion or null", "neck": "neck pattern or null", "sleeve": "sleeve type or null"}}"""

        extraction = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": extract_prompt}],
            temperature=0.1,
            max_tokens=200,
        )

        import json
        try:
            prefs = json.loads(extraction.choices[0].message.content)
        except:
            prefs = {}

        # Get catalog recommendations
        recs = get_recommendations(
            occasion=prefs.get("occasion"),
            category=prefs.get("category"),
            budget_max=prefs.get("budget_max"),
            style=prefs.get("style"),
            preferred_neck=prefs.get("neck"),
            preferred_sleeve=prefs.get("sleeve"),
        )

        if not recs:
            return "I'd love to help! Could you share more about the occasion, your preferred style, or budget range so I can suggest the perfect designs for you?"

        # Format recommendations
        rec_text = "\n".join([
            f"• **{r['name']}** — {r['fabric']}, {r['neck']}, {r['sleeve']} sleeve — ₹{r['price_min']:,} - ₹{r['price_max']:,}"
            for r in recs
        ])

        return f"Based on your preferences, here are my top recommendations:\n\n{rec_text}\n\nWould you like to know more about any of these designs, or shall I help you book a consultation?"

    except Exception as e:
        return f"I can suggest designs based on your preferences. Could you tell me more about the occasion and your budget?"
