from sqlmodel import SQLModel, create_engine, Session
from config import settings

# Database connection
connect_args = {}
if "sqlite" in settings.DATABASE_URL:
    connect_args = {"check_same_thread": False}

# Fix for Vercel/Heroku Postgres using "postgres://" instead of "postgresql://"
db_url = settings.DATABASE_URL
if db_url.startswith("postgres://"):
    db_url = db_url.replace("postgres://", "postgresql://", 1)

engine = create_engine(
    db_url, 
    echo=True, 
    connect_args=connect_args,
    pool_pre_ping=True,
    pool_recycle=1800
)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
