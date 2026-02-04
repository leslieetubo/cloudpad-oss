from fastapi import FastAPI
from contextlib import asynccontextmanager
from database import create_db_and_tables
from config import settings
from starlette.middleware.sessions import SessionMiddleware
from fastapi.middleware.cors import CORSMiddleware
# Keep only necessary routers
from routers import users, projects, runner, contact

@asynccontextmanager
async def lifespan(app: FastAPI):
    try:
        print(f"Starting up... DB URL: {settings.DATABASE_URL.split('@')[-1] if '@' in settings.DATABASE_URL else settings.DATABASE_URL}")
        create_db_and_tables()
    except Exception as e:
        print(f"Startup Error: {e}")
    yield

app = FastAPI(lifespan=lifespan)

# Add CORS middleware
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
]
if settings.ALLOWED_ORIGINS:
    origins.extend([origin.strip() for origin in settings.ALLOWED_ORIGINS.split(",")])

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add SessionMiddleware (kept for consistency, though auth is minimal)
app.add_middleware(
    SessionMiddleware, 
    secret_key=settings.SECRET_KEY or "opensource_secret_key",
    same_site="lax", # Relaxed for local dev
    https_only=False # False for local dev
)

# Include Routers
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(projects.router, prefix="/api/projects", tags=["projects"])
app.include_router(runner.router, prefix="/api/runner", tags=["runner"])
app.include_router(contact.router, prefix="/api/contact", tags=["contact"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Cloudpad OSS API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}
