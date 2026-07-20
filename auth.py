"""Authentication module."""
import os
import hashlib
from datetime import datetime, timedelta, timezone
import jwt
from dotenv import load_dotenv

load_dotenv()

# Secret key to sign the JWT (loaded from environment variable in production)
SECRET_KEY = os.getenv("SECRET_KEY", "my_super_secret_development_key")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30"))

# --- PRESENTATION EMERGENCY FIX ---
# We are bypassing Passlib entirely with a custom object that mimics it.
# This prevents you from needing to update your registration or login files!
class EmergencyCryptContext:
    def hash(self, password: str) -> str:
        """Hashes the password using built-in SHA-256"""
        return hashlib.sha256(password.encode('utf-8')).hexdigest()
    
    def verify(self, plain_password: str, hashed_password: str) -> bool:
        """Verifies the password using built-in SHA-256"""
        return self.hash(plain_password) == hashed_password

# This replaces the broken passlib CryptContext
pwd_context = EmergencyCryptContext()

def verify_password(plain_password, hashed_password):
    """Checks if the typed password matches the hashed one in the database"""
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict):
    """Generates the JWT token string"""
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt