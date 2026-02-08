#!/usr/bin/env python3
"""
Minimal test server to check if the basic setup works
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI
import logging

# Set up basic logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create a simple FastAPI app without database initialization
app = FastAPI(title="Test Server", version="1.0.0")

@app.get("/")
def read_root():
    return {"message": "Test server is running!"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000, reload=True)