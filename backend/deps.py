from fastapi import Depends, HTTPException, status, Request
from sqlmodel import Session, select
from database import get_session
from models import User

async def get_current_user(session: Session = Depends(get_session)) -> User:
    # For open source version, we use a single default user
    email = "opensource@cloudpad.local"
    statement = select(User).where(User.email == email)
    user = session.exec(statement).first()
    
    if not user:
        user = User(
            email=email, 
            name="Open Source User", 
            avatar="https://ui-avatars.com/api/?name=Open+Source",
        )
        session.add(user)
        session.commit()
        session.refresh(user)
        
    return user
