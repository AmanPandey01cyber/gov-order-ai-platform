from fastapi import APIRouter
from pydantic import BaseModel, Field
from typing import List, Optional
from app.summarization.summarizer import DocumentSummarizer

router = APIRouter()
summarizer = DocumentSummarizer()

class SummarizationRequest(BaseModel):
    text: str = Field(..., min_length=10)
    language: str = Field(default="en")
    document_number: Optional[str] = None
    department_name: Optional[str] = None

class SummarizationResponse(BaseModel):
    short_summary: str
    detailed_summary: str
    key_points: List[str]
    important_dates: List[str]
    deadlines: List[str]
    eligibility_criteria: List[str]
    required_documents: List[str]
    department_info: Optional[str] = None
    disclaimer: str = "This summary is AI-generated for public convenience. Please refer to the authenticated official document for legal validity."

@router.post("/generate", response_model=SummarizationResponse)
async def generate_summary(payload: SummarizationRequest):
    return await summarizer.summarize(
        text=payload.text,
        language=payload.language,
        doc_number=payload.document_number,
        department=payload.department_name
    )
