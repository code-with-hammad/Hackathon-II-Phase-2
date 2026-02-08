from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime
import os
import logging
from dotenv import load_dotenv
from passlib.context import CryptContext
import db

# Load environment variables
load_dotenv()

# Password hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Create the database engine
engine = db.get_engine()


class User(SQLModel, table=True):
    """
    User model representing an application user
    """
    id: Optional[int] = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)
    hashed_password: str
    name: Optional[str] = Field(default=None)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class Task(SQLModel, table=True):
    """
    Task model representing a user's task
    """
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(index=True)  # Reference to User.id (foreign key removed for SQLite compatibility)
    title: str = Field(min_length=1, max_length=200)  # Title between 1-200 chars
    description: Optional[str] = Field(default=None)  # Optional description
    completed: bool = Field(default=False)  # Default to not completed
    created_at: datetime = Field(default_factory=datetime.utcnow)  # Auto-generated on creation
    updated_at: datetime = Field(default_factory=datetime.utcnow)  # Auto-generated on creation and updates


def create_db_and_tables():
    """
    Create database tables
    """
    try:
        logger = logging.getLogger(__name__)
        logger.info("Creating database tables...")
        SQLModel.metadata.create_all(engine)
        logger.info("Database tables created successfully")
    except Exception as e:
        logger = logging.getLogger(__name__)
        logger.error(f"Error creating database tables: {str(e)}")
        raise e


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a plain password against its hash
    """
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """
    Generate a hash for the given password
    """
    return pwd_context.hash(password)