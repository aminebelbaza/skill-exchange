import os
from database import SessionLocal
from models import User, Skill
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def seed_test_user():
    db = SessionLocal()
    try:
        # Check if Jane already exists
        jane = db.query(User).filter(User.username == "Jane").first()
        if not jane:
            # Create Jane
            hashed_password = pwd_context.hash("password123")
            jane = User(
                username="Jane",
                email="jane@example.com",
                hashed_password=hashed_password,
            )
            db.add(jane)
            db.commit()
            db.refresh(jane)
            print("Created user Jane.")
        
        # Give Jane ALL skills for teaching and learning so she matches with everyone
        all_skills = db.query(Skill).all()
        jane.teach_skills = all_skills
        jane.learn_skills = all_skills
        
        db.commit()
        print("Gave Jane all skills! She will now match with you.")
    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_test_user()
