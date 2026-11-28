import secrets

from fastapi import APIRouter, Depends, Header, HTTPException, status

from app.config import settings
from app.api.v1.endpoints import health, ocr, translation, summarization, chatbot, embeddings

api_router = APIRouter()


def verify_api_key(x_api_key: str | None = Header(default=None)) -> None:
    if x_api_key is None or not secrets.compare_digest(x_api_key, settings.SECRET_KEY):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or missing API key",
        )


api_router.include_router(health.router, prefix="/health", tags=["System Health"])
api_router.include_router(
    ocr.router,
    prefix="/ocr",
    tags=["Document OCR & Extraction"],
    dependencies=[Depends(verify_api_key)],
)
api_router.include_router(
    translation.router,
    prefix="/translation",
    tags=["Multilingual AI Translation"],
    dependencies=[Depends(verify_api_key)],
)
api_router.include_router(
    summarization.router,
    prefix="/summarization",
    tags=["AI Document Summarization"],
    dependencies=[Depends(verify_api_key)],
)
api_router.include_router(
    chatbot.router,
    prefix="/chatbot",
    tags=["RAG Government Assistant"],
    dependencies=[Depends(verify_api_key)],
)
api_router.include_router(
    embeddings.router,
    prefix="/embeddings",
    tags=["Vector Embeddings"],
    dependencies=[Depends(verify_api_key)],
)
