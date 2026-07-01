# Workout Plans API

- POST /workouts/update  → Update user workout plans (JSON: email, workouts [list])
- GET  /workouts/<email> → Get workout plans for a user

Example update request:
{
  "email": "user@example.com",
  "workouts": [
    {"day": "Monday", "plan": "Push-ups, Squats"},
    {"day": "Tuesday", "plan": "Running, Plank"}
  ]
}

Example get request:
GET /workouts/user@example.com

---
# Nutrition API

- POST /nutrition/update  → Update user nutrition info (JSON: email, nutrition [dict])
- GET  /nutrition/<email> → Get nutrition info for a user

Example update request:
{
  "email": "user@example.com",
  "nutrition": {
    "calories": 2200,
    "protein": 120,
    "carbs": 300,
    "fat": 60
  }
}

Example get request:
GET /nutrition/user@example.com

Note: All data is in-memory for demo. Use a database for production.
