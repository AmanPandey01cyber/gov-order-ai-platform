from fastapi import APIRouter
from app.api.v1.endpoints import health, ocr, translation, summarization, chatbot, embeddings

api_router = APIRouter()

api_router.include_router(health.router, prefix="/health", tags=["System Health"])
api_router.include_router(ocr.router, prefix="/ocr", tags=["Document OCR & Extraction"])
api_router.include_router(translation.router, prefix="/translation", tags=["Multilingual AI Translation"])
api_router.include_router(summarization.router, prefix="/summarization", tags=["AI Document Summarization"])
api_router.include_router(chatbot.router, prefix="/chatbot", tags=["RAG Government Assistant"])
api_router.include_router(embeddings.router, prefix="/embeddings", tags=["Vector Embeddings"])
