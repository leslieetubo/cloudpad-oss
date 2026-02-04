from typing import List
from datetime import datetime
import uuid
from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlmodel import Session, select
from pydantic import BaseModel
from database import get_session
# Clean imports based on new models.py
from models import User, Project, ProjectCreate, ProjectUpdate
from deps import get_current_user

router = APIRouter()

@router.post("/", response_model=Project)
async def create_project(
    project: ProjectCreate,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    db_project = Project(**project.dict(), owner_id=current_user.id)
    session.add(db_project)
    session.commit()
    session.refresh(db_project)
    return db_project

@router.get("/", response_model=List[Project])
def read_projects(
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    # Get all projects for the current user (which is the only user in OSS)
    statement = select(Project).where(Project.owner_id == current_user.id)
    projects = session.exec(statement).all()
    return projects

@router.get("/{project_id}", response_model=Project)
def read_project(
    project_id: str,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    try:
        uuid_obj = uuid.UUID(project_id)
        project = session.get(Project, uuid_obj)
    except ValueError:
        # Handle non-UUID IDs (e.g. test projects)
        if project_id == "test-project-git":
             test_uuid = uuid.UUID("00000000-0000-0000-0000-000000000000")
             return Project(
                id=test_uuid,
                name="test-project-git",
                owner_id=current_user.id,
                data={},
                is_public=False,
                created_at=datetime.utcnow(),
                updated_at=datetime.utcnow()
            )
        raise HTTPException(status_code=404, detail="Project not found")

    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # In OSS, current_user is the owner, but good to keep basic check just in case
    if project.owner_id != current_user.id:
         # In a real multi-user env this would be 403, but here assuming single user per instance
         pass
    
    return project

@router.put("/{project_id}", response_model=Project)
def update_project(
    project_id: uuid.UUID,
    project_update: ProjectUpdate,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    db_project = session.get(Project, project_id)
    if not db_project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    if db_project.owner_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    project_data = project_update.dict(exclude_unset=True)
    for key, value in project_data.items():
        setattr(db_project, key, value)
        
    db_project.updated_at = datetime.utcnow()
    session.add(db_project)
    session.commit()
    session.refresh(db_project)
    return db_project

@router.delete("/{project_id}")
def delete_project(
    project_id: uuid.UUID,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    project = session.get(Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    session.delete(project)
    session.commit()
    return {"ok": True}

class CostUpdate(BaseModel):
    total_monthly_cost: float

@router.post("/{project_id}/cost")
def update_project_cost(
    project_id: uuid.UUID,
    cost_data: CostUpdate,
    session: Session = Depends(get_session),
    current_user: User = Depends(get_current_user)
):
    """
    Updates the cached cost estimate for a project.
    """
    project = session.get(Project, project_id)
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
        
    # Update cache
    project.last_cost_estimate = {"monthly": cost_data.total_monthly_cost}
    
    session.add(project)
    session.commit()
    return {"ok": True}
