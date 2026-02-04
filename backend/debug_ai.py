import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.environ.get("GEMINI_API_KEY")
if not api_key:
    print("Error: GEMINI_API_KEY not found in env")
    exit(1)

genai.configure(api_key=api_key)

print(f"Library Version: {genai.__version__}")

print("\n--- Available Models ---")
try:
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
except Exception as e:
    print(f"Error listing models: {e}")

print("\n--- Testing Generation ---")
models_to_test = [
    'gemini-1.5-flash',
    'gemini-1.5-flash-latest',
    'models/gemini-1.5-flash',
    'gemini-1.0-pro', 
    'gemini-pro',
    'gemini-flash-latest' # The old one
]

for model_name in models_to_test:
    print(f"Testing {model_name}...", end=" ")
    try:
        model = genai.GenerativeModel(model_name)
        response = model.generate_content("Hello")
        print("SUCCESS")
    except Exception as e:
        print(f"FAILED: {str(e).splitlines()[0]}")
