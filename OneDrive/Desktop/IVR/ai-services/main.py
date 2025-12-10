"""
CitySamadhan AI Services
Voice-to-Text, NLP, and Multi-language Support
"""

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import os
from typing import Optional

# Import services
from services.voice_to_text import VoiceToTextService
from services.nlp_classifier import NLPClassifier
from services.translator import TranslatorService

app = FastAPI(
    title="CitySamadhan AI API",
    description="AI-powered services for voice transcription and NLP",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
voice_service = VoiceToTextService()
nlp_service = NLPClassifier()
translator = TranslatorService()

# Models
class VoiceRequest(BaseModel):
    audio_url: str
    language: str = "en"

class TextRequest(BaseModel):
    text: str
    language: str = "en"

class TranslationRequest(BaseModel):
    text: str
    source_lang: str
    target_lang: str

@app.get("/")
def read_root():
    return {
        "message": "CitySamadhan AI Services API",
        "version": "1.0.0",
        "status": "active"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/api/voice-to-text")
async def transcribe_voice(file: UploadFile = File(...), language: str = "en"):
    """
    Convert voice recording to text
    Supports: Hindi, English, Bengali, Marathi, Tamil, Telugu, Gujarati, Kannada, Odia, Malayalam
    """
    try:
        # Save uploaded file temporarily
        temp_file = f"temp_{file.filename}"
        with open(temp_file, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
        
        # Transcribe
        transcription = voice_service.transcribe(temp_file, language)
        
        # Clean up
        os.remove(temp_file)
        
        return {
            "status": "success",
            "transcription": transcription,
            "language": language
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/nlp/categorize")
def categorize_complaint(request: TextRequest):
    """
    Categorize complaint using NLP
    Returns: category, priority, urgency
    """
    try:
        result = nlp_service.categorize(request.text, request.language)
        return {
            "status": "success",
            "category": result["category"],
            "priority": result["priority"],
            "confidence": result["confidence"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/nlp/prioritize")
def prioritize_complaint(request: TextRequest):
    """
    Determine complaint priority using NLP
    Returns: low, medium, high, urgent
    """
    try:
        priority = nlp_service.prioritize(request.text, request.language)
        return {
            "status": "success",
            "priority": priority["level"],
            "score": priority["score"],
            "reasoning": priority["reasoning"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/translate")
def translate_text(request: TranslationRequest):
    """
    Translate text between supported languages
    """
    try:
        translation = translator.translate(
            request.text,
            request.source_lang,
            request.target_lang
        )
        return {
            "status": "success",
            "original": request.text,
            "translated": translation,
            "source_lang": request.source_lang,
            "target_lang": request.target_lang
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/text-to-speech")
def text_to_speech(request: TextRequest):
    """
    Convert text to speech for IVR responses
    """
    try:
        audio_url = voice_service.text_to_speech(request.text, request.language)
        return {
            "status": "success",
            "audio_url": audio_url,
            "language": request.language
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/languages")
def get_supported_languages():
    """
    Get list of supported languages
    """
    return {
        "status": "success",
        "languages": [
            {"code": "hi", "name": "Hindi", "native": "हिंदी"},
            {"code": "en", "name": "English", "native": "English"},
            {"code": "bn", "name": "Bengali", "native": "বাংলা"},
            {"code": "mr", "name": "Marathi", "native": "मराठी"},
            {"code": "ta", "name": "Tamil", "native": "தமிழ்"},
            {"code": "te", "name": "Telugu", "native": "తెలుగు"},
            {"code": "gu", "name": "Gujarati", "native": "ગુજરાતી"},
            {"code": "kn", "name": "Kannada", "native": "ಕನ್ನಡ"},
            {"code": "or", "name": "Odia", "native": "ଓଡ଼ିଆ"},
            {"code": "ml", "name": "Malayalam", "native": "മലയാളം"}
        ]
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
