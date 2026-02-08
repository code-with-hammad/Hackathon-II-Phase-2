#!/usr/bin/env python3
"""
Test script to check signup and login functionality
"""

import sys
import os
import requests
import json

# Add the backend directory to the Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# Test credentials
TEST_EMAIL = "testuser@example.com"
TEST_PASSWORD = "testpassword123"
TEST_NAME = "Test User"

BASE_URL = "http://localhost:8000"

def test_signup():
    """Test the signup endpoint"""
    print("Testing signup...")
    signup_url = f"{BASE_URL}/auth/signup"

    payload = {
        "email": TEST_EMAIL,
        "password": TEST_PASSWORD,
        "name": TEST_NAME
    }

    try:
        response = requests.post(signup_url, json=payload)
        print(f"Signup response status: {response.status_code}")

        if response.status_code == 200:
            data = response.json()
            print(f"Signup successful! User ID: {data.get('user_id')}")
            print(f"Token received: {'Yes' if data.get('token') else 'No'}")
            return data
        else:
            print(f"Signup failed: {response.text}")
            return None

    except Exception as e:
        print(f"Error during signup: {e}")
        return None

def test_login():
    """Test the login endpoint"""
    print("\nTesting login...")
    login_url = f"{BASE_URL}/auth/login"

    payload = {
        "email": TEST_EMAIL,
        "password": TEST_PASSWORD
    }

    try:
        response = requests.post(login_url, json=payload)
        print(f"Login response status: {response.status_code}")

        if response.status_code == 200:
            data = response.json()
            print(f"Login successful! User ID: {data.get('user_id')}")
            print(f"Token received: {'Yes' if data.get('token') else 'No'}")
            return data
        else:
            print(f"Login failed: {response.text}")
            return None

    except Exception as e:
        print(f"Error during login: {e}")
        return None

def main():
    print("Starting authentication test...")
    print(f"Base URL: {BASE_URL}")
    print(f"Test email: {TEST_EMAIL}")

    # First try login (in case user already exists)
    login_result = test_login()

    if not login_result:
        # If login failed, try signing up first
        signup_result = test_signup()

        if signup_result:
            # Then try logging in
            login_result = test_login()

    if login_result:
        print("\n✅ Authentication test completed successfully!")
        print("You should now be able to log in with your credentials.")
    else:
        print("\n❌ Authentication test failed!")
        print("Make sure the backend server is running on http://localhost:8000")

if __name__ == "__main__":
    main()