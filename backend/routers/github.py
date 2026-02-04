from fastapi import APIRouter, Depends, Request, HTTPException
from fastapi.responses import RedirectResponse, JSONResponse
import httpx
from sqlmodel import Session, select
from pydantic import BaseModel
from database import get_session
from models import User, Project
from deps import get_current_user
from config import settings

router = APIRouter()

class CreateRepoRequest(BaseModel):
    name: str
    description: str = ""
    private: bool = True
    project_id: str

@router.get("/login")
def login(request: Request, current_user: User = Depends(get_current_user)):
    """
    Initiate GitHub OAuth flow
    """
    if not settings.GITHUB_CLIENT_ID:
        raise HTTPException(status_code=500, detail="GitHub Client ID not configured")

    redirect_uri = f"{settings.FRONTEND_URL.rstrip('/')}/api/auth/github/callback"
    # In production, you might want to use the backend URL for callback if you want backend to handle it directly
    # But here we'll let the backend handle the callback logic
    
    # Actually, standard flow: Frontend -> Backend /login -> Redirect to GitHub -> GitHub redirects to Backend /callback -> Backend redirects to Frontend
    
    # Use FRONTEND_URL to ensure consistency with GitHub App configuration
    # This assumes FRONTEND_URL includes the protocol (https://) and domain
    base_url = settings.FRONTEND_URL.rstrip('/')
    callback_url = f"{base_url}/api/auth/github/callback"
    
    github_auth_url = (
        f"https://github.com/login/oauth/authorize"
        f"?client_id={settings.GITHUB_CLIENT_ID}"
        f"&redirect_uri={callback_url}"
        f"&scope=repo,read:user"
        f"&state={current_user.id}" # Pass user ID as state to identify user on callback if session cookie is lost (though cookie should persist)
    )
    
    return RedirectResponse(github_auth_url)

@router.get("/callback")
async def callback(
    code: str, 
    state: str, 
    request: Request, 
    session: Session = Depends(get_session)
):
    """
    Handle GitHub OAuth callback
    """
    if not settings.GITHUB_CLIENT_ID or not settings.GITHUB_CLIENT_SECRET:
        raise HTTPException(status_code=500, detail="GitHub credentials not configured")

    # Verify state (user ID) matches current session if possible, or just use it to fetch user
    # Ideally we should use a proper random state string and verify it, but for now we use it to recover user context
    
    user_id = int(state)
    user = session.get(User, user_id)
    
    if not user:
        # Try to get from session if state fails
        # But this endpoint is hit by GitHub, so session cookie might be strict
        frontend_url = settings.FRONTEND_URL.rstrip('/')
        return RedirectResponse(f"{frontend_url}?error=github_auth_failed_user_not_found")

    # Exchange code for access token
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://github.com/login/oauth/access_token",
            json={
                "client_id": settings.GITHUB_CLIENT_ID,
                "client_secret": settings.GITHUB_CLIENT_SECRET,
                "code": code,
            },
            headers={"Accept": "application/json"}
        )
        
        if response.status_code != 200:
            frontend_url = settings.FRONTEND_URL.rstrip('/')
            return RedirectResponse(f"{frontend_url}?error=github_token_exchange_failed")
            
        data = response.json()
        access_token = data.get("access_token")
        
        if not access_token:
            frontend_url = settings.FRONTEND_URL.rstrip('/')
            return RedirectResponse(f"{frontend_url}?error=github_no_token")
            
        # Store token
        user.github_access_token = access_token
        session.add(user)
        session.commit()
        
        # Redirect back to frontend settings
        frontend_url = settings.FRONTEND_URL.rstrip('/')
        return RedirectResponse(f"{frontend_url}/projects?github_connected=true")

@router.post("/disconnect")
def disconnect(
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Disconnect GitHub account
    """
    current_user.github_access_token = None
    session.add(current_user)
    session.commit()
    return {"message": "GitHub disconnected"}

@router.get("/status")
def status(current_user: User = Depends(get_current_user)):
    """
    Check GitHub connection status
    """
    return {"connected": bool(current_user.github_access_token)}

@router.post("/repos")
async def create_repo(
    repo_data: CreateRepoRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Create a new GitHub repository
    """
    if not current_user.github_access_token:
        raise HTTPException(status_code=400, detail="GitHub not connected")
        
    # Verify project ownership
    project = session.get(Project, repo_data.project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to modify this project")

    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.github.com/user/repos",
            json={
                "name": repo_data.name,
                "description": repo_data.description,
                "private": repo_data.private,
                "auto_init": True # Initialize with README
            },
            headers={
                "Authorization": f"Bearer {current_user.github_access_token}",
                "Accept": "application/vnd.github.v3+json"
            }
        )
        
        if response.status_code not in (200, 201):
            raise HTTPException(status_code=response.status_code, detail=f"GitHub API error: {response.text}")
            
        repo_info = response.json()
        
        # Update project with repo URL
        project.github_repo = repo_info.get("html_url")
        session.add(project)
        session.commit()
        session.refresh(project)
        
        return repo_info

@router.delete("/repos")
async def delete_repo(
    project_id: str,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Delete GitHub repository and unlink from project
    """
    if not current_user.github_access_token:
        raise HTTPException(status_code=400, detail="GitHub not connected")
        
    project = session.get(Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to modify this project")

    if not project.github_repo:
        raise HTTPException(status_code=400, detail="Project has no linked repository")

    # Extract owner and repo name from URL
    # Format: https://github.com/owner/repo
    try:
        parts = project.github_repo.rstrip('/').split('/')
        repo_name = parts[-1]
        owner = parts[-2]
    except IndexError:
        raise HTTPException(status_code=400, detail="Invalid repository URL")

    async with httpx.AsyncClient() as client:
        response = await client.delete(
            f"https://api.github.com/repos/{owner}/{repo_name}",
            headers={
                "Authorization": f"Bearer {current_user.github_access_token}",
                "Accept": "application/vnd.github.v3+json"
            }
        )
        
        if response.status_code != 204:
             # If 404, it might be already deleted, so we can proceed to unlink
             if response.status_code != 404:
                raise HTTPException(status_code=response.status_code, detail=f"GitHub API error: {response.text}")
            
    # Unlink from project
        project.github_repo = None
        session.add(project)
        session.commit()
        
        return {"message": "Repository deleted and unlinked"}

class PushRepoRequest(BaseModel):
    project_id: str
    files: dict[str, str] # filename -> content
    message: str = "Update infrastructure"
    branch: str = "main"

@router.post("/push")
async def push_to_repo(
    push_data: PushRepoRequest,
    current_user: User = Depends(get_current_user),
    session: Session = Depends(get_session)
):
    """
    Push multiple files to GitHub repository using Git Data API (Tree/Commit)
    """
    if not current_user.github_access_token:
        raise HTTPException(status_code=400, detail="GitHub not connected")
        
    project = session.get(Project, push_data.project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    if project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to modify this project")

    if not project.github_repo:
        raise HTTPException(status_code=400, detail="Project has no linked repository")

    try:
        parts = project.github_repo.rstrip('/').split('/')
        repo_name = parts[-1]
        owner = parts[-2]
    except IndexError:
        raise HTTPException(status_code=400, detail="Invalid repository URL")

    async with httpx.AsyncClient() as client:
        headers = {
            "Authorization": f"Bearer {current_user.github_access_token}",
            "Accept": "application/vnd.github.v3+json"
        }
        base_url = f"https://api.github.com/repos/{owner}/{repo_name}"

        try:
            # 1. Get reference to HEAD
            # Use /git/refs/heads/ instead of /git/ref/heads/ for consistency and standard API usage
            ref_url = f"{base_url}/git/refs/heads/{push_data.branch}"
            ref_response = await client.get(ref_url, headers=headers)
            
            if ref_response.status_code != 200:
                # Try creating the branch if it doesn't exist? 
                # For now, just report error. If repo is empty, this might fail.
                 raise HTTPException(status_code=ref_response.status_code, detail=f"Could not get branch ref: {ref_response.text}")
            
            latest_commit_sha = ref_response.json()["object"]["sha"]

            # 2. Get the commit to get the tree
            commit_url = f"{base_url}/git/commits/{latest_commit_sha}"
            commit_response = await client.get(commit_url, headers=headers)
            if commit_response.status_code != 200:
                raise HTTPException(status_code=commit_response.status_code, detail=f"Could not get latest commit: {commit_response.text}")
                
            base_tree_sha = commit_response.json()["tree"]["sha"]

            # 3. Create a new tree
            tree_items = []
            for filename, content in push_data.files.items():
                tree_items.append({
                    "path": filename,
                    "mode": "100644",
                    "type": "blob",
                    "content": content
                })
                
            tree_url = f"{base_url}/git/trees"
            tree_response = await client.post(tree_url, json={
                "base_tree": base_tree_sha,
                "tree": tree_items
            }, headers=headers)
            
            if tree_response.status_code != 201:
                 raise HTTPException(status_code=tree_response.status_code, detail=f"Failed to create tree: {tree_response.text}")
                 
            new_tree_sha = tree_response.json()["sha"]

            # 4. Create a new commit
            new_commit_url = f"{base_url}/git/commits"
            new_commit_response = await client.post(new_commit_url, json={
                "message": push_data.message,
                "tree": new_tree_sha,
                "parents": [latest_commit_sha]
            }, headers=headers)
            
            if new_commit_response.status_code != 201:
                raise HTTPException(status_code=new_commit_response.status_code, detail=f"Failed to create commit: {new_commit_response.text}")
                
            new_commit_sha = new_commit_response.json()["sha"]

            # 5. Update the reference
            update_ref_response = await client.patch(ref_url, json={
                "sha": new_commit_sha
            }, headers=headers)
            
            if update_ref_response.status_code != 200:
                 raise HTTPException(status_code=update_ref_response.status_code, detail=f"Failed to update ref: {update_ref_response.text}")

            return {"message": "Pushed successfully", "commit_sha": new_commit_sha}
            
        except HTTPException:
            raise
        except Exception as e:
            import traceback
            traceback.print_exc()
            raise HTTPException(status_code=500, detail=f"Internal server error during push: {str(e)}")
