from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Hack-2-Web API"
    API_V1_STR: str = "/api/v1"

    # DATABASE
    DATABASE_URL: str = "postgresql+asyncpg://user:pass@localhost/dbname"

    # SECURITY - Better Auth JWT Configuration
    # Better Auth uses HS256 (symmetric) by default for JWT signing
    # The same secret is used for both signing (frontend) and verification (backend)
    BETTER_AUTH_SECRET: str = "iSZSRozz8nrF/CGNKvq/33xsHpJo87UamzebJtmhMrM="
    ALGORITHM: str = "HS256"  # Must match Better Auth's JWT algorithm
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    model_config = SettingsConfigDict(
        env_file=".env",  # Relative to where the app is run from (backend/)
        case_sensitive=True,
        extra="ignore"
    )

settings = Settings()
