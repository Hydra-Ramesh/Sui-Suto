"""
Voice-to-text service using Groq Whisper API.
Supports Bengali and English audio transcription.
"""
import os
import tempfile
from typing import Optional


async def transcribe_audio(audio_bytes: bytes, language: str = "auto") -> dict:
    """
    Transcribe audio using Groq Whisper API.
    
    Args:
        audio_bytes: Raw audio file bytes
        language: Language code ('en', 'bn', or 'auto' for detection)
    
    Returns:
        dict with 'text', 'language', and 'confidence'
    """
    groq_key = os.getenv("GROQ_API_KEY")
    if not groq_key:
        return {"error": "GROQ_API_KEY not configured", "text": ""}

    try:
        from groq import Groq
        client = Groq(api_key=groq_key)

        # Write audio to temp file (Groq API needs a file)
        with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
            tmp.write(audio_bytes)
            tmp_path = tmp.name

        try:
            # Use Whisper via Groq
            with open(tmp_path, "rb") as audio_file:
                params = {
                    "file": ("audio.wav", audio_file),
                    "model": "whisper-large-v3",
                    "response_format": "json",
                }
                if language != "auto":
                    params["language"] = language

                transcription = client.audio.transcriptions.create(**params)

            return {
                "text": transcription.text,
                "language": language if language != "auto" else "detected",
                "success": True,
            }
        finally:
            os.unlink(tmp_path)

    except Exception as e:
        return {"error": str(e), "text": "", "success": False}


async def transcribe_for_chat(audio_bytes: bytes, language: str = "auto") -> str:
    """Transcribe audio and return just the text for chat input."""
    result = await transcribe_audio(audio_bytes, language)
    return result.get("text", "")
