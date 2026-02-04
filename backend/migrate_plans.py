from sqlalchemy import text
from database import engine

def migrate():
    print("Migrating database...")
    
    with engine.connect() as conn:
        # Check if column exists
        # This query works for Postgres. For SQLite it might be different but let's try a generic approach or handle exceptions.
        # Actually, standard SQL doesn't have a simple "IF COLUMN EXISTS".
        # But we can try to select the column and catch error, or check information_schema (Postgres) / pragma (SQLite).
        
        # Simpler approach: Try to add the column and ignore "duplicate column" error.
        try:
            conn.execute(text("ALTER TABLE \"user\" ADD COLUMN plan VARCHAR DEFAULT 'FREE'"))
            conn.commit()
            print("Added 'plan' column to 'user' table.")
        except Exception as e:
            # Check for specific error messages for Postgres and SQLite
            error_str = str(e).lower()
            if "duplicate column" in error_str or "already exists" in error_str:
                conn.rollback()
                print("'plan' column already exists. Updating default and existing values...")
                try:
                    # Update default value
                    conn.execute(text("ALTER TABLE \"user\" ALTER COLUMN plan SET DEFAULT 'FREE'"))
                    # Update existing 'free' values to 'FREE'
                    conn.execute(text("UPDATE \"user\" SET plan = 'FREE' WHERE plan = 'free'"))
                    conn.commit()
                    print("Updated 'plan' column default and values to uppercase.")
                except Exception as inner_e:
                    print(f"Failed to update existing column: {inner_e}")
            else:
                print(f"Migration note (might be already done): {e}")

if __name__ == "__main__":
    migrate()
