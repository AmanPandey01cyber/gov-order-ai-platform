from fastapi import APIRouter
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from app.chatbot.rag_engine import RAGChatbotEngine

router = APIRouter()
rag_engine = RAGChatbotEngine()

class ChatRequest(BaseModel):
    query: str = Field(..., min_length=1)
    language: str = Field(default="en")
    session_id: Optional[str] = None
    department_filter: Optional[str] = None
    document_context: Optional[List[Dict[str, Any]]] = None

class SourceCitation(BaseModel):
    document_id: str
    document_number: str
    title: str
    department: str
    page_number: Optional[int] = None
    relevance_score: float

class ChatResponse(BaseModel):
    answer: str
    language: str
    sources: List[SourceCitation]
    suggested_follow_ups: List[str]
    is_grounded: bool
    disclaimer: str = "Answers are synthesized exclusively from verified and published Government Orders."

@router.post("/query", response_model=ChatResponse)
async def query_assistant(payload: ChatRequest):
    return await rag_engine.answer_query(
        query=payload.query,
        language=payload.language,
        session_id=payload.session_id,
        department_filter=payload.department_filter,
        context_docs=payload.document_context
    )
