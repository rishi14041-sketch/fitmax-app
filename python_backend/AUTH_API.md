# Updated endpoints in python_backend/app.py

- POST /signup   → Register a new user (JSON: email, password)
- POST /login    → Login with email and password (JSON: email, password)

Example request for signup:
{
  "email": "user@example.com",
  "password": "yourpassword"
}

Example request for login:
{
  "email": "user@example.com",
  "password": "yourpassword"
}

Note: This is an in-memory user store for demo purposes. For production, use a database and password hashing.
