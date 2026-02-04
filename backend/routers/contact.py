from fastapi import APIRouter, HTTPException, BackgroundTasks
from pydantic import BaseModel, EmailStr

from config import settings

router = APIRouter()

class ContactRequest(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    message: str

from services.email import send_email

def send_email_task(contact_data: ContactRequest):
    subject = f"New Contact Form: {contact_data.first_name} {contact_data.last_name}"
    
    html_content = f"""
    <html>
      <body>
        <h3>New Contact Message</h3>
        <p><strong>Name:</strong> {contact_data.first_name} {contact_data.last_name}</p>
        <p><strong>Email:</strong> {contact_data.email}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-wrap;">{contact_data.message}</p>
      </body>
    </html>
    """
    
    # Send to admin contact email (from config)
    send_email(settings.CONTACT_EMAIL, subject, html_content)

def sync_to_brevo(contact_data: ContactRequest):
    if not settings.BREVO_API_KEY:
        return

    try:
        import httpx
        url = "https://api.brevo.com/v3/contacts"
        headers = {
            "accept": "application/json",
            "api-key": settings.BREVO_API_KEY,
            "content-type": "application/json"
        }
        payload = {
            "email": contact_data.email,
            "attributes": {
                "FIRSTNAME": contact_data.first_name,
                "LASTNAME": contact_data.last_name
            },
            "updateEnabled": True
        }
        
        # Use sync HTTP client inside background task (or async if we refactor)
        # Since this is a background task running in a threadpool usually, sync is fine, 
        # but httpx is nice.
        with httpx.Client() as client:
            response = client.post(url, json=payload, headers=headers)
            if response.status_code in [201, 204]:
                print(f"Synced {contact_data.email} to Brevo CRM")
            else:
                print(f"Failed to sync to Brevo: {response.text}")
    except Exception as e:
        print(f"Error syncing to Brevo CRM: {e}")

@router.post("/send")
async def send_contact_message(contact_data: ContactRequest, background_tasks: BackgroundTasks):
    # We use background tasks so the UI doesn't hang waiting for SMTP
    background_tasks.add_task(send_email_task, contact_data)
    background_tasks.add_task(sync_to_brevo, contact_data)
    return {"message": "Message sent successfully"}
