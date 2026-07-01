# Python Backend Setup Instructions

1. Open a terminal and navigate to the python_backend directory:
   cd python_backend

2. (Optional but recommended) Create a virtual environment:
   python -m venv venv
   
   # Activate the virtual environment:
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate

3. Install dependencies:
   pip install -r requirements.txt

4. Run the Flask server:
   python app.py

The API will be available at http://localhost:5000/

Endpoints:
- GET /            → Health check
- POST /calculate  → Calculate BMI (send JSON: weight, height, age, gender, activity)
