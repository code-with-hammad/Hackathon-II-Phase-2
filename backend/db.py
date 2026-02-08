from sqlmodel import Session
from typing import Generator
import os
from dotenv import load_dotenv
from sqlalchemy import create_engine

# Load environment variables
load_dotenv()


def get_database_url():
    """
    Get the database URL from environment, defaulting to local SQLite
    """
    return os.getenv("DATABASE_URL", "sqlite:///./todo_app.db")


def get_engine():
    """
    Create and return a database engine based on the current database URL
    """
    database_url = get_database_url()

    # Added connect_args for SQLite to avoid threading issues
    if database_url.startswith("sqlite"):
        return create_engine(database_url, echo=True, connect_args={"check_same_thread": False})
    else:
        # For PostgreSQL/NeonDB, use pool settings appropriate for production
        return create_engine(
            database_url,
            echo=True,
            pool_pre_ping=True,  # Verify connections before use
            pool_recycle=300,    # Recycle connections every 5 minutes
            pool_size=10,        # Number of connection pools
            max_overflow=20      # Allow up to 20 additional connections beyond pool_size
        )


def get_session() -> Generator[Session, None, None]:
    """
    Get a database session for dependency injection
    """
    engine = get_engine()
    with Session(engine) as session:
        yield session