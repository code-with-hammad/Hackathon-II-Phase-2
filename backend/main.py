import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from db import get_engine
from models import create_db_and_tables
import routes.tasks
import routes.auth
from sqlmodel import Session
import logging

# Set up basic logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    """
    Lifespan event handler to initialize the database
    """
    logger.info("Initializing database...")
    create_db_and_tables()
    logger.info("Database initialized successfully")
    yield
    logger.info("Shutting down...")

# Create the FastAPI app
app = FastAPI(
    title="Todo Backend API",
    description="API for the Phase II Todo Full-Stack Web Application backend",
    version="1.0.0",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, restrict this to your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # Add exposed headers to allow frontend to access response headers
    expose_headers=["Access-Control-Allow-Origin", "Content-Length", "Content-Type"],
)

# Include the auth router
app.include_router(routes.auth.router, prefix="/auth", tags=["auth"])

# Include the tasks router
app.include_router(routes.tasks.router, prefix="/api", tags=["tasks"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Todo Backend API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

# Add global exception handlers
@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    logger.error(f"Global exception: {exc}")
    return HTTPException(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        detail="Internal server error"
    )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)