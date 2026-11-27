from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import List, Optional
from app.translation.translator import MultilingualTranslator

router = APIRouter()
translator = MultilingualTranslator()

class TranslationRequest(BaseModel):
    text: str = Field(..., min_length=1, description="Original text from Government Order")
    source_language: str = Field(default="en", description="Source ISO language code")
    target_language: str = Field(..., description="Target Indian language code: hi, pa, bn, ta, te, mr, gu, en")
    document_title: Optional[str] = None
    preserve_legal_terms: bool = True

class TranslationResponse(BaseModel):
    source_language: str
    target_language: str
    original_text: str
    translated_text: str
    translated_title: Optional[str] = None
    confidence_score: float
    disclaimer: str = "AI-generated translation requires certified human officer review prior to official gazette publication."

@router.post("/translate", response_model=TranslationResponse)
async def translate_text(payload: TranslationRequest):
    result = await translator.translate(
        text=payload.text,
        source_lang=payload.source_language,
        target_lang=payload.target_language,
        title=payload.document_title,
        preserve_legal_terms=payload.preserve_legal_terms
    )
    return result
