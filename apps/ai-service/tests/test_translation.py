import pytest
from app.translation.translator import MultilingualTranslator

@pytest.mark.asyncio
async def test_official_glossary_translation():
    translator = MultilingualTranslator()
    text = "Government of India Order by Department of Education."
    result = await translator.translate(
        text=text,
        source_lang="en",
        target_lang="hi",
        title="Education Order"
    )
    assert result["source_language"] == "en"
    assert result["target_language"] == "hi"
    assert "भारत सरकार" in result["translated_text"]
    assert "विभाग" in result["translated_text"]
    assert result["confidence_score"] > 0.8
