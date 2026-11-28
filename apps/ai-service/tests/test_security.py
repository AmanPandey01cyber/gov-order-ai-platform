import pytest
from httpx import AsyncClient, ASGITransport
from app.main import app

@pytest.mark.asyncio
async def test_health_check_endpoint():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        res = await client.get("/api/v1/health")
        assert res.status_code == 200
        assert res.json()["status"] == "healthy"

@pytest.mark.asyncio
async def test_summarization_payload_validation():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Request with missing text should trigger 422 Unprocessable Entity
        res = await client.post(
            "/api/v1/summarization/generate",
            json={},
            headers={"x-api-key": "dev_ai_internal_secret_token_12345"}
        )
        assert res.status_code == 422

@pytest.mark.asyncio
async def test_translation_payload_validation():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        # Request with empty payload should trigger 422 Unprocessable Entity
        res = await client.post(
            "/api/v1/translation/translate",
            json={}
        )
        assert res.status_code == 422
