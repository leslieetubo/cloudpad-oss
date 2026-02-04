import sys
import os

# Ensure backend directory is in path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from dotenv import load_dotenv
# Load .env.prod from parent directory
prod_env_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), ".env.prod")
print(f"Loading env from: {prod_env_path}")
load_dotenv(prod_env_path)

from services.email import send_welcome_email
from config import settings

print("--- Manual Email Test ---")
print(f"Sending to: leslie.etubo@gmail.com")

try:
    send_welcome_email("leslie.etubo@gmail.com", "Leslie")
    print("Email sent successfully.")
except Exception as e:
    print(f"Error calling send_welcome_email: {e}")
