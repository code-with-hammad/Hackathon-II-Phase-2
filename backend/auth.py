from datetime import datetime, timedelta
from typing import Optional
from fastapi import HTTPException, status, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt
import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from db import get_session
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize the security scheme
security = HTTPBearer()

# Get the JWT secret from environment
SECRET_KEY = os.getenv("BETTER_AUTH_SECRET", "Kf9TRhkuFA1rOsM67u5fH8Wuy0LypejY")
ALGORITHM = "HS256"

def verify_token(token: str) -> dict:
    """
    Verify the JWT token and return the payload
    """
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("userId")

        if user_id is None:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Could not validate credentials",
                headers={"WWW-Authenticate": "Bearer"},
            )

        return payload
    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    """
    Get the current user from the JWT token
    """
    token = credentials.credentials
    payload = verify_token(token)
    user_id = payload.get("userId")

    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )

    return user_id

def verify_user_id_match(token_user_id: str, url_user_id: str) -> bool:
    """
    Verify that the user_id from the token matches the user_id in the URL
    """
    return token_user_id == str(url_user_id)