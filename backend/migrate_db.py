
from sqlmodel import create_engine, text
from config import settings

def migrate():
    print(f"Connecting to database: {settings.DATABASE_URL.split('@')[1]}")
    engine = create_engine(settings.DATABASE_URL)
    
    with engine.connect() as connection:
        # Commit manually if needed, or use autocommit
        connection.execution_options(isolation_level="AUTOCOMMIT")
        
        print("Running manual migrations...")
        
        # Add last_ai_analysis
        try:
            connection.execute(text("ALTER TABLE project ADD COLUMN IF NOT EXISTS last_ai_analysis JSON;"))
            print("Added column: last_ai_analysis")
        except Exception as e:
            print(f"Error adding last_ai_analysis: {e}")
            
        # Add last_ai_run_at
        try:
            connection.execute(text("ALTER TABLE project ADD COLUMN IF NOT EXISTS last_ai_run_at TIMESTAMP;"))
            print("Added column: last_ai_run_at")
        except Exception as e:
            print(f"Error adding last_ai_run_at: {e}")
            
        # Add last_cost_estimate
        try:
            connection.execute(text("ALTER TABLE project ADD COLUMN IF NOT EXISTS last_cost_estimate JSON;"))
            print("Added column: last_cost_estimate")
        except Exception as e:
            print(f"Error adding last_cost_estimate: {e}")
            
        # Add last_cost_run_at
        try:
            connection.execute(text("ALTER TABLE project ADD COLUMN IF NOT EXISTS last_cost_run_at TIMESTAMP;"))
            print("Added column: last_cost_run_at")
        except Exception as e:
            print(f"Error adding last_cost_run_at: {e}")

        # Add drift_status
        try:
            connection.execute(text("ALTER TABLE project ADD COLUMN IF NOT EXISTS drift_status VARCHAR DEFAULT 'UNKNOWN';"))
            print("Added column: drift_status")
        except Exception as e:
            print(f"Error adding drift_status: {e}")

        # Add last_drift_check
        try:
            connection.execute(text("ALTER TABLE project ADD COLUMN IF NOT EXISTS last_drift_check TIMESTAMP;"))
            print("Added column: last_drift_check")
        except Exception as e:
            print(f"Error adding last_drift_check: {e}")

        # Add drift_details
        try:
            connection.execute(text("ALTER TABLE project ADD COLUMN IF NOT EXISTS drift_details JSON;"))
            print("Added column: drift_details")
        except Exception as e:
            print(f"Error adding drift_details: {e}")
            
        print("Migration complete.")

if __name__ == "__main__":
    migrate()
