from fastapi import APIRouter
from pydantic import BaseModel, Field
from typing import List
from app.embeddings.generator import EmbeddingGenerator

router = APIRouter()
generator = EmbeddingGenerator()

class EmbeddingRequest(BaseModel):
    texts: List[str] = Field(..., min_items=1)
    model: str = Field(default="text-embedding-3-small")

class EmbeddingResponse(BaseModel):
    model: str
    embeddings: List[List[float]]
    dimensions: int

@router.post("/generate", response_model=EmbeddingResponse)
async def generate_embeddings(payload: EmbeddingRequest):
    return await generator.create_embeddings(payload.texts, payload.model)
