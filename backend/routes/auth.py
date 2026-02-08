from fastapi import APIRouter, HTTPException, status, Depends
from sqlmodel import Session, select
import os
from datetime import datetime, timedelta
from jose import JWTError, jwt
from typing import Optional
import logging
import bcrypt
from pydantic import BaseModel

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from db import get_session
from models import User, Task

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize router
router = APIRouter()

# Get the JWT secret from environment
SECRET_KEY = os.getenv("BETTER_AUTH_SECRET", "Kf9TRhkuFA1rOsM67u5fH8Wuy0LypejY")
ALGORITHM = "HS256"

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """
    Create a JWT access token
    """
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=30)

    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_password_hash(password: str) -> str:
    """
    Hash a password using bcrypt
    """
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verify a password against its hash
    """
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))

class LoginRequest(BaseModel):
    email: str
    password: str

class SignupRequest(BaseModel):
    email: str
    password: str
    name: str = ""

@router.post("/login")
def login_user(request: LoginRequest, session: Session = Depends(get_session)):
    """
    Login endpoint that verifies credentials and returns a JWT token
    """
    email = request.email
    password = request.password

    logger.info(f"Login attempt for email: {email}")

    # Query the database for the user
    statement = select(User).where(User.email == email)
    user = session.exec(statement).first()

    if not user:
        logger.warning(f"Login failed - user not found: {email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "success": False,
                "error": "Unauthorized",
                "message": "Email not found"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )

    if not verify_password(password, user.hashed_password):
        logger.warning(f"Login failed - invalid password for email: {email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={
                "success": False,
                "error": "Unauthorized",
                "message": "Incorrect password"
            },
            headers={"WWW-Authenticate": "Bearer"},
        )

    logger.info(f"Login successful for user ID: {user.id}, email: {user.email}")

    # Create access token
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": str(user.id), "userId": str(user.id), "email": user.email},
        expires_delta=access_token_expires
    )

    # Return response in the format expected by frontend
    response_data = {
        "success": True,
        "user_id": user.id,
        "email": user.email,
        "name": user.name,
        "token": access_token
    }

    logger.info(f"Returning login success response for user: {user.email}")
    return response_data

@router.post("/signup")
def signup_user(request: SignupRequest, session: Session = Depends(get_session)):
    """
    Signup endpoint that creates a new user and returns a JWT token
    """
    email = request.email
    password = request.password
    name = request.name

    logger.info(f"Signup attempt for email: {email}")

    # Log the incoming request data
    logger.info(f"Incoming signup data - email: {email}, name: {name}")

    # Check if user already exists
    statement = select(User).where(User.email == email)
    existing_user = session.exec(statement).first()

    if existing_user:
        logger.warning(f"Signup failed - email already exists: {email}")
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={
                "success": False,
                "error": "Conflict",
                "message": "User with this email already exists"
            }
        )

    try:
        # Hash the password - ONLY ONE HASH OPERATION
        hashed_password = get_password_hash(password)
        logger.info(f"Password hashed successfully for email: {email}")

        # Create new user
        new_user = User(
            email=email,
            hashed_password=hashed_password,
            name=name
        )

        # Add user to session and commit - THIS ENSURES THE TRANSACTION COMPLETES
        session.add(new_user)
        session.commit()
        session.refresh(new_user)  # Refresh to get the auto-generated ID

        # CRITICAL: Verify the user was actually inserted by querying it back
        verified_user = session.exec(select(User).where(User.email == email)).first()

        if not verified_user:
            logger.error(f"CRITICAL: User was not found after insertion for email: {email}")
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail={
                    "success": False,
                    "error": "Internal Server Error",
                    "message": "User creation failed - unable to verify insertion"
                }
            )

        logger.info(f"User created and verified successfully with ID: {verified_user.id}, email: {verified_user.email}")

        # Create access token
        access_token_expires = timedelta(minutes=30)
        access_token = create_access_token(
            data={"sub": str(verified_user.id), "userId": str(verified_user.id), "email": verified_user.email},
            expires_delta=access_token_expires
        )

        # Return response in the format expected by frontend
        response_data = {
            "success": True,
            "user_id": verified_user.id,
            "email": verified_user.email,
            "name": verified_user.name,
            "token": access_token
        }

        logger.info(f"Returning signup success response for user: {verified_user.email}")
        return response_data

    except Exception as e:
        # Rollback the transaction on error
        session.rollback()
        logger.error(f"Signup failed with error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={
                "success": False,
                "error": "Internal Server Error",
                "message": f"Signup failed: {str(e)}"
            }
        )

@router.post("/logout")
def logout_user():
    """
    Logout endpoint that clears the session
    """
    logger.info("Logout request received")

    # For stateless JWT, we just inform the client to clear local storage
    return {
        "success": True,
        "message": "Logged out successfully"
    }