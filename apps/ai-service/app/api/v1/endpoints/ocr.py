from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from typing import Optional
from app.ocr.extractor import DocumentOCRExtractor

router = APIRouter()
extractor = DocumentOCRExtractor()

@router.post("/extract")
async def extract_document_text(
    file: UploadFile = File(...),
    language: Optional[str] = Form("en")
):
    """
    Extracts text from PDF, DOCX, or scanned document images.
    Preserves document structure, headings, page numbers, and detected language.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="Invalid file uploaded")
    
    content = await file.read()
    result = await extractor.process_file(content, file.filename, language or "en")
    return result
