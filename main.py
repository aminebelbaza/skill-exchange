from sqlalchemy import or_
from models import User, Skill, Message
from schemas import MessageCreate, MessageResponse
from fastapi import FastAPI, HTTPException, status, Depends
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from sqlalchemy.orm import Session
from sqlalchemy import text
from passlib.context import CryptContext
import jwt
from typing import List
from auth import verify_password, create_access_token, SECRET_KEY, ALGORITHM
from database import SessionLocal, engine
import models
from models import User, Skill
from schemas import UserCreate, SkillResponse, UserProfileUpdate
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException, status, Depends, WebSocket, WebSocketDisconnect

import os
from dotenv import load_dotenv

load_dotenv()

# This creates the tables based on the models defined
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS: Allow the frontend to talk to the backend
# In development: http://localhost:5173
# In production: your Vercel domain (set via FRONTEND_URL env var)
allowed_origins = ["http://localhost:5173", "http://localhost:5174"]
frontend_url = os.getenv("FRONTEND_URL")
if frontend_url:
    allowed_origins.append(frontend_url)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security configuration
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="login")
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Database dependency function
@app.on_event("startup")
def seed_skills():
    db = SessionLocal()
    try:
        # Check if the skills table is completely empty
        if db.query(Skill).count() == 0:
            default_skills = [
                "Python", "React", "Node.js", "SQL", 
                "UI/UX Design", "Digital Marketing", 
                "English", "French", "Public Speaking"
            ]
            for skill_name in default_skills:
                db.add(Skill(name=skill_name))
            db.commit()
            print("--- Database successfully seeded with default skills! ---")
    except Exception as e:
        print(f"Error seeding skills: {e}")
    finally:
        db.close()

        
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/")
def read_root():
    return {"message": "Welcome to the Skill Exchange Platform"}


@app.get("/test-db")
def test_db():
    db = SessionLocal()
    try:
        db.execute(text("SELECT 1"))
        return {"status": "success", "message": "Database connection successful"}
    except Exception as exc:
        return {"status": "error", "message": f"Database connection failed: {exc}"}
    finally:
        db.close()


@app.post("/register", status_code=201)
def register_user(user: UserCreate, db: Session = Depends(get_db)):
    # 1. Check if the email already exists
    existing_email = db.query(User).filter(User.email == user.email).first()
    if existing_email:
        raise HTTPException(status_code=400, detail="Email already registered")
        
    # 2. Check if the username is already taken
    existing_username = db.query(User).filter(User.username == user.username).first()
    if existing_username:
        raise HTTPException(status_code=400, detail="Username already taken")

    # 3. If both checks pass, create the user
    hashed_password = pwd_context.hash(user.password)
    new_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hashed_password,
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@app.post("/login")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == form_data.username).first()
    
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}


@app.get("/users/me")
def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid token")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")
        
    user = db.query(User).filter(User.username == username).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
        
    return {
        "id": user.id, 
        "username": user.username, 
        "email": user.email,
        "profile_picture_url": user.profile_picture_url
    }

# --- NEW SKILL EXCHANGE ROUTES ---

# --- WEBSOCKET CONNECTION MANAGER ---
class ConnectionManager:
    def __init__(self):
        # Maps user_id to their active websocket connection
        self.active_connections = {} 

    async def connect(self, websocket: WebSocket, user_id: int):
        await websocket.accept()
        self.active_connections[user_id] = websocket

    def disconnect(self, user_id: int):
        if user_id in self.active_connections:
            del self.active_connections[user_id]

    async def send_personal_message(self, message: dict, user_id: int):
        if user_id in self.active_connections:
            websocket = self.active_connections[user_id]
            await websocket.send_json(message)

manager = ConnectionManager()

@app.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: int):
    """Handles the live connection for instant messaging."""
    await manager.connect(websocket, user_id)
    try:
        while True:
            # Keeps the connection open and listening
            await websocket.receive_text() 
    except WebSocketDisconnect:
        manager.disconnect(user_id)

@app.get("/skills", response_model=List[SkillResponse])
def get_all_skills(db: Session = Depends(get_db)):
    """Returns the predefined list of skills for the frontend dropdown."""
    return db.query(Skill).all()


@app.put("/users/me/skills")
def update_my_skills(
    profile_data: UserProfileUpdate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user)
):
    """Allows a logged-in user to save which skills they teach and learn."""
    user = db.query(User).filter(User.id == current_user["id"]).first()
    
    teach_skills = db.query(Skill).filter(Skill.id.in_(profile_data.teach_skill_ids)).all()
    learn_skills = db.query(Skill).filter(Skill.id.in_(profile_data.learn_skill_ids)).all()
    
    user.teach_skills = teach_skills
    user.learn_skills = learn_skills
    if profile_data.profile_picture_url is not None:
        user.profile_picture_url = profile_data.profile_picture_url
    
    db.commit()
    return {"message": "Profile updated successfully!"}


@app.get("/matches")
def find_matches(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    """Finds other users who teach what you want to learn, and learn what you teach."""
    user = db.query(User).filter(User.id == current_user["id"]).first()
    
    my_teach_ids = [skill.id for skill in user.teach_skills]
    my_learn_ids = [skill.id for skill in user.learn_skills]
    
    matches = db.query(User).filter(
        User.id != user.id, 
        User.teach_skills.any(Skill.id.in_(my_learn_ids)), 
        User.learn_skills.any(Skill.id.in_(my_teach_ids))  
    ).all()
    
    return [{"user_id": m.id, "username": m.username, "profile_picture_url": m.profile_picture_url} for m in matches]


# Route 1: Send a message to someone (Upgraded with WebSockets)
@app.post("/messages", response_model=MessageResponse, status_code=201)
async def send_message(
    message: MessageCreate, 
    db: Session = Depends(get_db), 
    current_user: dict = Depends(get_current_user)
):
    # Verify the person you are messaging actually exists
    receiver = db.query(User).filter(User.id == message.receiver_id).first()
    if not receiver:
        raise HTTPException(status_code=404, detail="User not found")
        
    new_msg = Message(
        sender_id=current_user["id"],
        receiver_id=message.receiver_id,
        content=message.content
    )
    
    db.add(new_msg)
    db.commit()
    db.refresh(new_msg)

    # NEW: Broadcast the message instantly if the receiver is online!
    msg_dict = {
        "id": new_msg.id,
        "sender_id": new_msg.sender_id,
        "receiver_id": new_msg.receiver_id,
        "content": new_msg.content,
        "timestamp": new_msg.timestamp.isoformat()
    }
    await manager.send_personal_message(msg_dict, message.receiver_id)
    
    return new_msg

# Route 2: Get chat history with a specific user
@app.get("/messages/{other_user_id}", response_model=List[MessageResponse])
def get_chat_history(
    other_user_id: int, 
    db: Session = Depends(get_db), 
    current_user: dict = Depends(get_current_user)
):
    my_id = current_user["id"]
    
    # Query for messages where I am the sender and they are the receiver, OR vice versa.
    messages = db.query(Message).filter(
        or_(
            (Message.sender_id == my_id) & (Message.receiver_id == other_user_id),
            (Message.sender_id == other_user_id) & (Message.receiver_id == my_id)
        )
    ).order_by(Message.timestamp.asc()).all()
    
    return messages

