from sqlalchemy import text
from database import engine

def downgrade_all_users():
    print("Downgrading all users to FREE plan...")
    
    with engine.connect() as conn:
        try:
            # Update all users to 'FREE'
            result = conn.execute(text("UPDATE \"user\" SET plan = 'FREE'"))
            conn.commit()
            print(f"Successfully downgraded {result.rowcount} users to FREE plan.")
        except Exception as e:
            print(f"Failed to downgrade users: {e}")
            conn.rollback()

if __name__ == "__main__":
    downgrade_all_users()
