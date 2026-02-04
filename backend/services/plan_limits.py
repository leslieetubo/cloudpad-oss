from datetime import datetime
from fastapi import HTTPException
from sqlmodel import Session, select
from models import User, UserPlan, Project, AIUsage

class PlanLimits:
    @staticmethod
    def check_private_project_limit(user: User, session: Session):
        """
        Enforces the private project limit for Free tier users.
        Raises HTTPException(402) if limit is exceeded.
        """
        if user.plan == UserPlan.FREE:
            # Count existing private projects
            statement = select(Project).where(
                Project.owner_id == user.id,
                Project.is_public == False
            )
            existing_private = session.exec(statement).all()
            
            if len(existing_private) >= 1:
                raise HTTPException(
                    status_code=402, # Payment Required
                    detail="Free plan is limited to 1 private project. Upgrade to Pro for unlimited private projects."
                )

    @staticmethod
    def check_ai_usage_limit(user: User, session: Session):
        """
        Enforces the daily AI usage limit for Free tier users.
        Raises HTTPException(402) if limit is exceeded.
        """
        if user.plan == UserPlan.FREE:
            today_start = datetime.utcnow().replace(hour=0, minute=0, second=0, microsecond=0)
            
            usage_count = session.exec(
                select(AIUsage).where(
                    AIUsage.user_id == user.id,
                    AIUsage.timestamp >= today_start
                )
            ).all()
            
            if len(usage_count) >= 5:
                 raise HTTPException(
                    status_code=402, # Payment Required
                    detail="Free plan is limited to 5 AI analyses per day. Upgrade to Pro for unlimited usage."
                )
