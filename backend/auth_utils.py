import workos
import httpx
from config import settings

# Initialize WorkOS client
workos_client = workos.WorkOSClient(
    api_key=settings.WORKOS_API_KEY,
    client_id=settings.WORKOS_CLIENT_ID
)

def get_authorization_url(force_new_session: bool = False):
    url = workos_client.user_management.get_authorization_url(
        provider="authkit",
        redirect_uri=settings.WORKOS_REDIRECT_URI,
    )
    if force_new_session:
        separator = '&' if '?' in url else '?'
        url = f"{url}{separator}prompt=login"
    return url

def get_profile_and_token(code: str):
    return workos_client.user_management.authenticate_with_code(
        code=code,
    )

def get_logout_url_for_session(session_id: str, return_to: str):
    return workos_client.user_management.get_logout_url(
        session_id=session_id,
        return_to=return_to
    )

def revoke_all_workos_sessions(workos_user_id: str):
    if not workos_user_id:
        return

    headers = {
        "Authorization": f"Bearer {settings.WORKOS_API_KEY}",
        "Content-Type": "application/json",
    }
    params = {"user_id": workos_user_id}
    sessions_url = f"{settings.WORKOS_API_BASE.rstrip('/')}/user_management/sessions"

    with httpx.Client(timeout=10.0) as client:
        try:
            resp = client.get(sessions_url, headers=headers, params=params)
            resp.raise_for_status()
        except httpx.HTTPError as exc:
            print(f"[AUTH] Failed to fetch WorkOS sessions: {exc}")
            return

        data = resp.json()
        sessions = data.get("data", [])

        for session in sessions:
            session_id = session.get("id")
            if not session_id:
                continue
            revoke_url = f"{sessions_url}/{session_id}/revoke"
            try:
                revoke_resp = client.post(revoke_url, headers=headers)
                revoke_resp.raise_for_status()
                print(f"[AUTH] Revoked WorkOS session {session_id}")
            except httpx.HTTPError as exc:
                print(f"[AUTH] Failed to revoke session {session_id}: {exc}")

def test_workos_config():
    """Test if WorkOS is properly configured"""
    return {
        "client_id_set": bool(settings.WORKOS_CLIENT_ID),
        "api_key_set": bool(settings.WORKOS_API_KEY),
        "redirect_uri": settings.WORKOS_REDIRECT_URI,
    }
