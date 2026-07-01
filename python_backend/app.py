from flask import Flask, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
import jwt
import datetime
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your_secret_key_here'  # Change this in production
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///users.db'
db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(128), nullable=False)
    name = db.Column(db.String(120))
    phone = db.Column(db.String(20))
    profile_pic = db.Column(db.Text)

def create_db():
    with app.app_context():
        db.create_all()
create_db()

# In-memory analytics store (for demo only)
user_stats = {}
# In-memory workout plans and nutrition store (for demo only)
user_workouts = {}
user_nutrition = {}

def token_required(f):
    from functools import wraps
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            token = request.headers['Authorization'].split(' ')[-1]
        if not token:
            return jsonify({'error': 'Token is missing!'}), 401
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=['HS256'])
            current_user = get_user_by_email(data['email'])
            if not current_user:
                raise Exception('User not found')
        except Exception as e:
            return jsonify({'error': 'Token is invalid!'}), 401
        return f(*args, **kwargs)
    return decorated

@app.route('/workouts/update', methods=['POST'])
@token_required
def update_workouts():
    data = request.get_json()
    email = data.get('email', '').lower()
    workouts = data.get('workouts', [])
    if not email or not isinstance(workouts, list):
        return jsonify({'error': 'Email and workouts required'}), 400
    if not get_user_by_email(email):
        return jsonify({'error': 'User not found'}), 404
    user_workouts[email] = workouts
    return jsonify({'message': 'Workouts updated', 'workouts': user_workouts[email]})

@app.route('/workouts/<email>', methods=['GET'])
@token_required
def get_workouts(email):
    email = email.lower()
    if not get_user_by_email(email):
        return jsonify({'error': 'User not found'}), 404
    workouts = user_workouts.get(email, [])
    return jsonify({'email': email, 'workouts': workouts})

@app.route('/nutrition/update', methods=['POST'])
@token_required
def update_nutrition():
    data = request.get_json()
    email = data.get('email', '').lower()
    nutrition = data.get('nutrition', {})
    if not email or not isinstance(nutrition, dict):
        return jsonify({'error': 'Email and nutrition required'}), 400
    if not get_user_by_email(email):
        return jsonify({'error': 'User not found'}), 404
    user_nutrition[email] = nutrition
    return jsonify({'message': 'Nutrition updated', 'nutrition': user_nutrition[email]})

@app.route('/nutrition/<email>', methods=['GET'])
@token_required
def get_nutrition(email):
    email = email.lower()
    if not get_user_by_email(email):
        return jsonify({'error': 'User not found'}), 404
    nutrition = user_nutrition.get(email, {})
    return jsonify({'email': email, 'nutrition': nutrition})

@app.route('/stats/update', methods=['POST'])
@token_required
def update_stats():
    data = request.get_json()
    email = data.get('email', '').lower()
    stats = data.get('stats', {})
    if not email or not isinstance(stats, dict):
        return jsonify({'error': 'Email and stats required'}), 400
    if not get_user_by_email(email):
        return jsonify({'error': 'User not found'}), 404
    user_stats[email] = user_stats.get(email, {})
    user_stats[email].update(stats)
    return jsonify({'message': 'Stats updated', 'stats': user_stats[email]})

@app.route('/stats/<email>', methods=['GET'])
@token_required
def get_stats(email):
    email = email.lower()
    if not get_user_by_email(email):
        return jsonify({'error': 'User not found'}), 404
    stats = user_stats.get(email, {})
    return jsonify({'email': email, 'stats': stats})

# --- New Registration System ---
# --- End New Registration System ---

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email', '').lower()
    password = data.get('password', '')
    user = get_user_by_email(email)
    if not user or not check_password_hash(user.password, password):
        return jsonify({'error': 'Invalid credentials'}), 401
    token = jwt.encode({
        'email': email,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=2)
    }, app.config['SECRET_KEY'], algorithm='HS256')
    return jsonify({'message': 'Login successful', 'email': email, 'token': token})

@app.route('/')
def home():
    return 'FITMAX Python API Running'

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.get_json()
    weight = float(data.get('weight', 0))
    height = float(data.get('height', 0))
    age = int(data.get('age', 0))
    gender = data.get('gender', '').lower()
    activity = data.get('activity', '').lower()
    # Example: BMI calculation
    if height > 0:
        bmi = weight / ((height / 100) ** 2)
    else:
        bmi = 0
    return jsonify({
        'bmi': round(bmi, 2),
        'message': 'Calculation successful'
    })

def get_user_by_email(email):
    return User.query.filter_by(email=email.lower()).first()

if __name__ == '__main__':
    app.run(debug=True, port=5000)
