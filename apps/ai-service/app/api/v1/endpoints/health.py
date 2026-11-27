from fastapi import APIRouter
import time

router = APIRouter()

@router.get("")
def health_check():
    return {
        "status": "healthy",
        "service": "gov-order-ai-service",
        "timestamp": int(time.time()),
        "capabilities": {
            "ocr": True,
            "multilingual_translation": True,
            "summarization": True,
            "rag_chatbot": True,
            "embeddings": True
        }
    }
