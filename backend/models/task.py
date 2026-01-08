from typing import Optional, Annotated
from datetime import datetime, timezone
from sqlmodel import SQLModel, Field, Relationship

class TaskBase(SQLModel):
    title: str = Field(index=True)
    description: Optional[str] = None
    is_completed: bool = Field(default=False)
    due_date: Optional[datetime] = None
    priority: int = Field(default=0)
    category: Optional[str] = None

    # Recurrence rules (simple string representation or JSON)
    recurrence_rule: Optional[str] = None  # e.g., "daily", "weekly", "CRON sequence"

class Task(TaskBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True) # Strict isolation
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc).replace(tzinfo=None))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc).replace(tzinfo=None))

class TaskCreate(TaskBase):
    pass

class TaskUpdate(SQLModel):
    title: Optional[str] = None
    description: Optional[str] = None
    is_completed: Optional[bool] = None
    due_date: Optional[datetime] = None
    priority: Optional[int] = None
    category: Optional[str] = None
    recurrence_rule: Optional[str] = None

class TaskRead(TaskBase):
    id: int
    user_id: str
    created_at: datetime
    updated_at: datetime
