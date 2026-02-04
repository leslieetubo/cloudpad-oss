from sqlalchemy import text
from backend.database import engine

def migrate():
    print("Starting migration...")
    try:
        with engine.connect() as conn:
            # Try adding columns, ignore if they exist (for SQLite compatibility)
            try:
                conn.execute(text('ALTER TABLE "user" ADD COLUMN github_access_token VARCHAR'))
                print("Added github_access_token to user")
            except Exception as e:
                print(f"Skipping github_access_token (might already exist): {e}")

            try:
                conn.execute(text('ALTER TABLE "project" ADD COLUMN github_repo VARCHAR'))
                print("Added github_repo to project")
            except Exception as e:
                print(f"Skipping github_repo (might already exist): {e}")
            
            conn.commit()
        print("Migration successful")
    except Exception as e:
        print(f"Migration failed: {e}")

if __name__ == "__main__":
    migrate()
