from datetime import datetime
from pydantic import BaseModel
from typing import List, Optional

class UserCreate(BaseModel):
    username: str
    email: str
    password: str

class SkillResponse(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True

class UserProfileUpdate(BaseModel):
    teach_skill_ids: List[int] = []
    learn_skill_ids: List[int] = []
    profile_picture_url: Optional[str] = None
    
class MessageCreate(BaseModel):
    receiver_id: int
    content: str

class MessageResponse(BaseModel):
    id: int
    sender_id: int
    receiver_id: int
    content: str
    timestamp: datetime

    class Config:
        from_attributes = True

class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    profile_picture_url: Optional[str] = None
    teach_skills: List[SkillResponse] = []
    learn_skills: List[SkillResponse] = []

    class Config:
        from_attributes = True