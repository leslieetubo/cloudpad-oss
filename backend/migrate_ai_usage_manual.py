import sqlite3
import os

def migrate():
    # Hardcoded for simplicity
    db_path = "cloudpad.db"
    
    if not os.path.exists(db_path):
        print(f"Database not found at {db_path}")
        return

    print(f"Migrating database at {db_path}...")

    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        # Create AIUsage table
        print("Creating 'aiusage' table...")
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS aiusage (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            timestamp DATETIME NOT NULL,
            tokens_used INTEGER DEFAULT 0,
            action VARCHAR DEFAULT 'analyze',
            FOREIGN KEY(user_id) REFERENCES user(id)
        )
        """)
        conn.commit()
        print("Migration successful!")
            
        conn.close()
    except Exception as e:
        print(f"Migration failed: {e}")

if __name__ == "__main__":
    migrate()
