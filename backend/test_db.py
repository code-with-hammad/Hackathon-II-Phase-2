#!/usr/bin/env python3
"""
Test script to check database connection
"""

import sys
import os

# Add the backend directory to the Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Import the database components
from db import get_database_url, get_engine
from models import create_db_and_tables, User, Task

database_url = get_database_url()
engine = get_engine()

print(f"DATABASE_URL: {database_url}")
print(f"Engine URL: {engine.url}")

# Test the connection
try:
    with engine.connect() as conn:
        print("Connection successful!")
        # Check if it's actually SQLite
        if 'sqlite' in str(engine.url).lower():
            print("Using SQLite database")
        else:
            print("Using non-SQLite database")
except Exception as e:
    print(f"Connection failed: {e}")

# Create tables
print("\nCreating database tables...")
create_db_and_tables()
print("Tables created successfully!")

# Test if the database file exists
if 'sqlite' in str(database_url).lower():
    import os
    db_file = database_url.replace('sqlite:///', '')
    if os.path.exists(db_file):
        print(f"SQLite database file exists: {db_file}")
        print(f"File size: {os.path.getsize(db_file)} bytes")
    else:
        print(f"SQLite database file does not exist: {db_file}")