from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    PROJECT_NAME: str = "GOV-ORDER AI Processing Engine"
    API_V1_STR: str = "/api/v1"
    SECRET_KEY: str = "dev_ai_internal_secret_token_12345"
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "https://govorder.gov.in"
    ]
    
    # AI Engine Keys
    GEMINI_API_KEY: str = ""
    OPENAI_API_KEY: str = ""
    
    # Database and Redis
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/gov_order_ai"
    REDIS_URL: str = "redis://localhost:6379"

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
