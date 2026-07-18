from database import engine
from sqlalchemy import text

with engine.connect() as conn:
    try:
        conn.execute(text('ALTER TABLE users ADD COLUMN profile_picture_url VARCHAR(255)'))
        conn.commit()
        print('Migration complete!')
    except Exception as e:
        print(f"Migration failed or already applied: {e}")
