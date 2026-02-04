import os
from dotenv import load_dotenv

from pathlib import Path

env_path = Path(__file__).parent / ".env"
load_dotenv(dotenv_path=env_path)

class Settings:
    PROJECT_NAME: str = "Cloudpad API"
    API_V1_STR: str = "/api/v1"
    
    # WorkOS
    WORKOS_CLIENT_ID: str = os.getenv("WORKOS_CLIENT_ID", "")
    WORKOS_API_KEY: str = os.getenv("WORKOS_API_KEY", "")
    WORKOS_REDIRECT_URI: str = os.getenv("WORKOS_REDIRECT_URI", "http://localhost:8000/api/auth/callback")
    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:5173")
    WORKOS_API_BASE: str = os.getenv("WORKOS_API_BASE", "https://api.workos.com")
    
    # Liveblocks
    LIVEBLOCKS_SECRET_KEY: str = os.getenv("LIVEBLOCKS_SECRET_KEY", "")

    # GitHub
    GITHUB_CLIENT_ID: str = os.getenv("GITHUB_CLIENT_ID", "")
    GITHUB_CLIENT_SECRET: str = os.getenv("GITHUB_CLIENT_SECRET", "")
    
    # Database
    DATABASE_URL: str = os.getenv("DATABASE_URL") or os.getenv("POSTGRES_URL") or "sqlite:///./cloudpad.db"
    
    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "supersecretkey") # Change in production!
    SESSION_COOKIE: str = os.getenv("SESSION_COOKIE", "session")
    ALLOWED_ORIGINS: str = os.getenv("ALLOWED_ORIGINS", "")
    
    # SMTP / Email
    SMTP_HOST: str = os.getenv("SMTP_HOST", "")
    SMTP_PORT: int = int(os.getenv("SMTP_PORT") or 587)
    SMTP_USER: str = os.getenv("SMTP_USER", "")
    SMTP_PASSWORD: str = os.getenv("SMTP_PASSWORD", "")
    EMAILS_FROM_EMAIL: str = os.getenv("EMAILS_FROM_EMAIL", "noreply@cloudpad.engineer")
    CONTACT_EMAIL: str = os.getenv("CONTACT_EMAIL", "support@cloudpad.engineer")
    BREVO_API_KEY: str = os.getenv("BREVO_API_KEY", "")

settings = Settings()
print(f"DEBUG: WORKOS_REDIRECT_URI loaded as: {settings.WORKOS_REDIRECT_URI}")
print(f"DEBUG: FRONTEND_URL loaded as: {settings.FRONTEND_URL}")
print(f"DEBUG: ALLOWED_ORIGINS loaded as: {settings.ALLOWED_ORIGINS}")
