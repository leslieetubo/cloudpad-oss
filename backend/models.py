from typing import Optional, List
from datetime import datetime
from enum import Enum
import uuid
from sqlmodel import SQLModel, Field, Relationship, JSON, Column

# Enum for drift status
class DriftStatus(str, Enum):
    SYNCED = "SYNCED"
    DRIFTED = "DRIFTED"
    UNKNOWN = "UNKNOWN"
    ERROR = "ERROR"

# User Model
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(index=True, unique=True)
    name: str
    avatar: Optional[str] = None
    # Removed auth fields, keeping minimal for compatibility
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    projects: List["Project"] = Relationship(back_populates="owner")

# Project Model
class Project(SQLModel, table=True):
    id: Optional[uuid.UUID] = Field(default_factory=uuid.uuid4, primary_key=True)
    name: str
    owner_id: int = Field(foreign_key="user.id")
    data: dict = Field(default={}, sa_column=Column(JSON))
    github_repo: Optional[str] = Field(default=None)
    is_public: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    # Caching / Optimization Fields
    last_cost_estimate: Optional[dict] = Field(default=None, sa_column=Column(JSON))
    last_cost_run_at: Optional[datetime] = Field(default=None)

    # Drift Management
    drift_status: DriftStatus = Field(default=DriftStatus.UNKNOWN)
    last_drift_check: Optional[datetime] = Field(default=None)
    drift_details: Optional[dict] = Field(default=None, sa_column=Column(JSON))
    
    owner: User = Relationship(back_populates="projects")

# Pydantic Models for API
class ProjectCreate(SQLModel):
    name: str
    data: dict = {}
    is_public: bool = False

class ProjectUpdate(SQLModel):
    name: Optional[str] = None
    data: Optional[dict] = None

