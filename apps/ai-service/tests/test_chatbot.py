import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app

@pytest.mark.asyncio
async def test_chatbot_query_scholarship():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/chatbot/query",
            json={
                "query": "What are the eligibility requirements for the National Merit Scholarship?",
                "language": "en"
            },
            headers={"x-api-key": "dev_ai_internal_secret_token_12345"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["is_grounded"] is True
        assert len(data["sources"]) > 0
        assert "EDU/2026/HE-SCH/015" in data["sources"][0]["document_number"]
        assert len(data["suggested_follow_ups"]) > 0

@pytest.mark.asyncio
async def test_chatbot_multilingual_hindi():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/chatbot/query",
            json={
                "query": "महंगाई भत्ता (DA) में कितना संशोधन हुआ है?",
                "language": "hi"
            },
            headers={"x-api-key": "dev_ai_internal_secret_token_12345"}
        )
        assert response.status_code == 200
        data = response.json()
        assert data["is_grounded"] is True
        assert data["language"] == "hi"
        assert len(data["sources"]) > 0

@pytest.mark.asyncio
async def test_embeddings_generation():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/api/v1/embeddings/generate",
            json={
                "texts": ["Government order on public procurement", "Guidelines for civil services"],
                "model": "text-embedding-3-small"
            },
            headers={"x-api-key": "dev_ai_internal_secret_token_12345"}
        )
        assert response.status_code == 200
        data = response.json()
        assert len(data["embeddings"]) == 2
        assert len(data["embeddings"][0]) == 768
        assert data["dimensions"] == 768
