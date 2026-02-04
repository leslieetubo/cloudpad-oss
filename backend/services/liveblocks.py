import httpx
from config import settings
from fastapi import HTTPException

async def create_or_update_room(room_id: str, user_id: str, scopes: list, metadata: dict = None):
    """
    Creates a Liveblocks room or updates it if it already exists.
    Ensures the specified user has the given scopes.
    """
    if not settings.LIVEBLOCKS_SECRET_KEY:
        print("[LIVEBLOCKS] Warning: LIVEBLOCKS_SECRET_KEY not set. Skipping room creation.")
        return

    if not settings.LIVEBLOCKS_SECRET_KEY.startswith("sk_"):
        print(f"[LIVEBLOCKS] Warning: LIVEBLOCKS_SECRET_KEY does not start with 'sk_'. It might be a public key. Key starts with: {settings.LIVEBLOCKS_SECRET_KEY[:4]}...")
    else:
        print(f"[LIVEBLOCKS] Using secret key starting with: {settings.LIVEBLOCKS_SECRET_KEY[:4]}...")

    if metadata is None:
        metadata = {}

    async with httpx.AsyncClient() as client:
        try:
            print(f"[LIVEBLOCKS] Attempting to create/update room: {room_id} for user {user_id} with scopes: {scopes}")
            
            # Prepare payload
            room_data = {
                "id": room_id,
                "defaultAccesses": [], # Private by default
                "metadata": metadata,
                "usersAccesses": {
                    user_id: scopes
                }
            }

            # 1. Try to create room
            room_resp = await client.post(
                "https://api.liveblocks.io/v2/rooms",
                json=room_data,
                headers={
                    "Authorization": f"Bearer {settings.LIVEBLOCKS_SECRET_KEY}",
                },
            )
            
            print(f"[LIVEBLOCKS] Create room response: {room_resp.status_code} - {room_resp.text}")
            
            if room_resp.status_code == 409:
                # Room exists, update it to ensure user has access
                print(f"[LIVEBLOCKS] Room exists, updating permissions for user {user_id}")
                update_resp = await client.post(
                    f"https://api.liveblocks.io/v2/rooms/{room_id}",
                    json={
                        "usersAccesses": {
                            user_id: scopes
                        }
                    },
                    headers={
                        "Authorization": f"Bearer {settings.LIVEBLOCKS_SECRET_KEY}",
                    },
                )
                print(f"[LIVEBLOCKS] Update room response: {update_resp.status_code} - {update_resp.text}")
                
                if update_resp.status_code != 200:
                    raise Exception(f"Failed to update room permissions: {update_resp.status_code} {update_resp.text}")

            elif room_resp.status_code not in [200, 201]:
                raise Exception(f"Failed to create room: {room_resp.status_code} {room_resp.text}")
                
        except Exception as e:
            print(f"[LIVEBLOCKS] Error in create_or_update_room: {e}")
            # Re-raise to let caller handle or fail
            raise e
