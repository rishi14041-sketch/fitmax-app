# Analytics Endpoints

- POST /stats/update  → Update user stats (JSON: email, stats)
- GET  /stats/<email> → Get stats for a user

Example update request:
{
  "email": "user@example.com",
  "stats": {
    "workouts": 5,
    "calories": 2000
  }
}

Example get request:
GET /stats/user@example.com

Note: This is an in-memory store for demo purposes. For production, use a database.
