import os
import random
from database import SessionLocal
from models import User, Skill
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def seed_many_users():
    db = SessionLocal()
    try:
        # Get all skills
        all_skills = db.query(Skill).all()
        if not all_skills:
            print("No skills found in the database. Please run the app once to initialize skills.")
            return

        names = [
            "Alex", "Sam", "Jordan", "Taylor", "Morgan", 
            "Casey", "Riley", "Jamie", "Quinn", "Avery",
            "Liam", "Emma", "Noah", "Olivia", "William",
            "Ava", "James", "Isabella", "Oliver", "Sophia",
            "Lucas", "Mia", "Benjamin", "Amelia", "Elijah",
            "Harper", "Daniel", "Evelyn", "Matthew", "Abigail"
        ]

        print(f"Adding {len(names)} test users...")

        hashed_password = pwd_context.hash("password123")

        added_count = 0
        for name in names:
            # Check if user already exists
            existing = db.query(User).filter(User.username == name).first()
            if not existing:
                user = User(
                    username=name,
                    email=f"{name.lower()}@example.com",
                    hashed_password=hashed_password,
                )
                db.add(user)
                db.commit()
                db.refresh(user)
                
                # Give them 2-4 random skills to teach and 2-4 random skills to learn
                # Make sure everyone teaches at least something, and learns at least something
                # We give them a high chance to overlap by selecting from all_skills
                user.teach_skills = random.sample(all_skills, k=random.randint(2, 5))
                user.learn_skills = random.sample(all_skills, k=random.randint(2, 5))
                
                db.commit()
                added_count += 1

        print(f"Successfully added {added_count} new users with random skills!")
        print("They are ready to be matched with.")

    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    seed_many_users()
