from database import create_db_and_tables
from models import AIUsage # Ensure model is registered

if __name__ == "__main__":
    print("Initializing database tables...")
    create_db_and_tables()
    print("Database tables initialized.")
