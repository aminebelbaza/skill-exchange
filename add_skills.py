from database import SessionLocal
from models import Skill

def add_more_skills():
    db = SessionLocal()
    new_skills = [
        "React", "Vue.js", "Angular", "Svelte", 
        "Node.js", "Express", "NestJS", "Django", "Flask", "FastAPI",
        "Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go", "Rust", "Ruby", "PHP",
        "HTML/CSS", "TailwindCSS", "Sass", 
        "Docker", "Kubernetes", "AWS", "Google Cloud", "Azure",
        "SQL", "PostgreSQL", "MySQL", "MongoDB", "Redis",
        "Machine Learning", "Deep Learning", "Data Science", "Data Analysis",
        "UI/UX Design", "Figma", "Adobe XD",
        "Project Management", "Agile/Scrum", "SEO", "Digital Marketing", "Content Writing",
        "Cybersecurity", "Ethical Hacking", "Cryptography",
        "Game Development", "Unity", "Unreal Engine",
        "Mobile App Development", "Flutter", "React Native", "Swift", "Kotlin"
    ]
    
    try:
        added = 0
        for skill_name in new_skills:
            existing = db.query(Skill).filter(Skill.name == skill_name).first()
            if not existing:
                db.add(Skill(name=skill_name))
                added += 1
        db.commit()
        print(f"Successfully added {added} new skills to the database.")
    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    add_more_skills()
