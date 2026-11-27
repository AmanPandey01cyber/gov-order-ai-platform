import pytest
from app.ocr.extractor import DocumentOCRExtractor

@pytest.mark.asyncio
async def test_text_cleaner_and_metadata():
    extractor = DocumentOCRExtractor()
    sample_text = (
        "GOVERNMENT OF INDIA\n"
        "Ministry of Personnel\n"
        "Order No: PERS/2024/G-102\n"
        "Dated: 15/08/2024\n"
        "All departments must implement digital publishing."
    )
    metadata = extractor._extract_order_metadata(sample_text)
    assert metadata["order_number"] == "PERS/2024/G-102"
    assert metadata["order_date"] == "15/08/2024"

@pytest.mark.asyncio
async def test_process_text_file():
    extractor = DocumentOCRExtractor()
    content = b"Official Circular No: CIR/2024/09\nDated: 12-10-2024\nNotice to all state officers."
    result = await extractor.process_file(content, "circular.txt", "en")
    assert result["status"] == "COMPLETED"
    assert "Notice to all state officers." in result["extracted_text"]
    assert result["total_pages"] == 1
