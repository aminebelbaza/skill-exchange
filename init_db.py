import database
import models

print("--- Initializing Database ---")
print(f"Engine URL: {database.engine.url}")

try:
    print("Attempting to create tables...")
    models.Base.metadata.create_all(bind=database.engine)
    print("Tables created successfully!")
except Exception as e:
    print(f"An error occurred: {e}")