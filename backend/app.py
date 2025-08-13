from flask import Flask, request, jsonify, session
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta
import json
import os
import jwt
import uuid
from functools import wraps

app = Flask(__name__)
CORS(app, supports_credentials=True)

# Configuration
app.config['SECRET_KEY'] = 'schoolmanagement-secretkey-2023'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///school_management.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JWT_EXPIRATION_DELTA'] = 24 * 60 * 60  # 24 hours in seconds

db = SQLAlchemy(app)

# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    password = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    role = db.Column(db.String(20), nullable=False)  # admin, teacher, student, parent
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime, nullable=True)

class Student(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    admission_no = db.Column(db.String(20), unique=True, nullable=False)
    first_name = db.Column(db.String(50), nullable=False)
    last_name = db.Column(db.String(50), nullable=False)
    dob = db.Column(db.Date, nullable=False)
    gender = db.Column(db.String(10), nullable=False)
    address = db.Column(db.Text, nullable=True)
    phone = db.Column(db.String(20), nullable=True)
    email = db.Column(db.String(100), nullable=True)
    admission_date = db.Column(db.Date, nullable=False)
    class_id = db.Column(db.Integer, db.ForeignKey('class.id'), nullable=False)
    section_id = db.Column(db.Integer, db.ForeignKey('section.id'), nullable=False)
    parent_id = db.Column(db.Integer, db.ForeignKey('parent.id'), nullable=True)
    photo_url = db.Column(db.String(255), nullable=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    
    attendance = db.relationship('Attendance', backref='student', lazy=True)
    exam_results = db.relationship('ExamResult', backref='student', lazy=True)
    fee_payments = db.relationship('FeePayment', backref='student', lazy=True)

class Parent(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    first_name = db.Column(db.String(50), nullable=False)
    last_name = db.Column(db.String(50), nullable=False)
    relationship = db.Column(db.String(20), nullable=False)  # father, mother, guardian
    address = db.Column(db.Text, nullable=True)
    phone = db.Column(db.String(20), nullable=False)
    email = db.Column(db.String(100), nullable=True)
    occupation = db.Column(db.String(100), nullable=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    
    students = db.relationship('Student', backref='parent', lazy=True)

class Staff(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    employee_id = db.Column(db.String(20), unique=True, nullable=False)
    first_name = db.Column(db.String(50), nullable=False)
    last_name = db.Column(db.String(50), nullable=False)
    dob = db.Column(db.Date, nullable=False)
    gender = db.Column(db.String(10), nullable=False)
    address = db.Column(db.Text, nullable=True)
    phone = db.Column(db.String(20), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    joining_date = db.Column(db.Date, nullable=False)
    designation = db.Column(db.String(100), nullable=False)
    department = db.Column(db.String(100), nullable=True)
    qualification = db.Column(db.String(255), nullable=True)
    experience = db.Column(db.Float, nullable=True)  # in years
    salary = db.Column(db.Float, nullable=True)
    photo_url = db.Column(db.String(255), nullable=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    
    subjects = db.relationship('Subject', backref='teacher', lazy=True)
    schedules = db.relationship('Schedule', backref='staff', lazy=True)

class Class(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(20), nullable=False)  # 1, 2, 3, ... 12
    level = db.Column(db.String(50), nullable=True)  # primary, middle, secondary, higher_secondary
    
    sections = db.relationship('Section', backref='class', lazy=True)
    subjects = db.relationship('Subject', backref='class', lazy=True)
    students = db.relationship('Student', backref='class', lazy=True)

class Section(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(10), nullable=False)  # A, B, C, etc.
    class_id = db.Column(db.Integer, db.ForeignKey('class.id'), nullable=False)
    class_teacher_id = db.Column(db.Integer, db.ForeignKey('staff.id'), nullable=True)
    
    students = db.relationship('Student', backref='section', lazy=True)
    schedules = db.relationship('Schedule', backref='section', lazy=True)

class Subject(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    code = db.Column(db.String(20), unique=True, nullable=False)
    description = db.Column(db.Text, nullable=True)
    class_id = db.Column(db.Integer, db.ForeignKey('class.id'), nullable=False)
    teacher_id = db.Column(db.Integer, db.ForeignKey('staff.id'), nullable=True)
    
    schedules = db.relationship('Schedule', backref='subject', lazy=True)
    exam_results = db.relationship('ExamResult', backref='subject', lazy=True)

class Schedule(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    day = db.Column(db.String(10), nullable=False)  # Monday, Tuesday, etc.
    start_time = db.Column(db.String(8), nullable=False)  # HH:MM format
    end_time = db.Column(db.String(8), nullable=False)    # HH:MM format
    subject_id = db.Column(db.Integer, db.ForeignKey('subject.id'), nullable=False)
    staff_id = db.Column(db.Integer, db.ForeignKey('staff.id'), nullable=False)
    section_id = db.Column(db.Integer, db.ForeignKey('section.id'), nullable=False)
    room = db.Column(db.String(20), nullable=True)

class Attendance(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.Date, nullable=False)
    status = db.Column(db.String(20), nullable=False)  # present, absent, late, excused
    remarks = db.Column(db.Text, nullable=True)
    student_id = db.Column(db.Integer, db.ForeignKey('student.id'), nullable=False)
    marked_by = db.Column(db.Integer, db.ForeignKey('staff.id'), nullable=True)

class Exam(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    term = db.Column(db.String(50), nullable=True)  # e.g., Midterm, Final
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=False)
    description = db.Column(db.Text, nullable=True)
    
    results = db.relationship('ExamResult', backref='exam', lazy=True)

class ExamResult(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    exam_id = db.Column(db.Integer, db.ForeignKey('exam.id'), nullable=False)
    student_id = db.Column(db.Integer, db.ForeignKey('student.id'), nullable=False)
    subject_id = db.Column(db.Integer, db.ForeignKey('subject.id'), nullable=False)
    marks_obtained = db.Column(db.Float, nullable=False)
    max_marks = db.Column(db.Float, nullable=False)
    grade = db.Column(db.String(5), nullable=True)
    remarks = db.Column(db.Text, nullable=True)
    recorded_by = db.Column(db.Integer, db.ForeignKey('staff.id'), nullable=True)
    date_recorded = db.Column(db.DateTime, default=datetime.utcnow)

class FeeCategory(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=True)
    amount = db.Column(db.Float, nullable=False)
    frequency = db.Column(db.String(20), nullable=False)  # monthly, quarterly, annually, one-time
    
    payments = db.relationship('FeePayment', backref='category', lazy=True)

class FeePayment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    receipt_no = db.Column(db.String(20), unique=True, nullable=False)
    amount_paid = db.Column(db.Float, nullable=False)
    payment_date = db.Column(db.Date, nullable=False)
    payment_method = db.Column(db.String(50), nullable=False)  # cash, cheque, online
    transaction_id = db.Column(db.String(100), nullable=True)
    status = db.Column(db.String(20), nullable=False)  # paid, pending, failed
    remarks = db.Column(db.Text, nullable=True)
    student_id = db.Column(db.Integer, db.ForeignKey('student.id'), nullable=False)
    category_id = db.Column(db.Integer, db.ForeignKey('fee_category.id'), nullable=False)
    collected_by = db.Column(db.Integer, db.ForeignKey('staff.id'), nullable=True)

class Book(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    author = db.Column(db.String(255), nullable=False)
    isbn = db.Column(db.String(20), unique=True, nullable=True)
    publisher = db.Column(db.String(255), nullable=True)
    publication_year = db.Column(db.Integer, nullable=True)
    category = db.Column(db.String(100), nullable=True)
    copies_available = db.Column(db.Integer, default=1)
    location = db.Column(db.String(100), nullable=True)
    
    loans = db.relationship('BookLoan', backref='book', lazy=True)

class BookLoan(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    book_id = db.Column(db.Integer, db.ForeignKey('book.id'), nullable=False)
    borrower_type = db.Column(db.String(20), nullable=False)  # student, staff
    borrower_id = db.Column(db.Integer, nullable=False)
    issue_date = db.Column(db.Date, nullable=False)
    due_date = db.Column(db.Date, nullable=False)
    return_date = db.Column(db.Date, nullable=True)
    fine_amount = db.Column(db.Float, default=0.0)
    status = db.Column(db.String(20), nullable=False)  # borrowed, returned, overdue

class Event(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text, nullable=True)
    start_date = db.Column(db.DateTime, nullable=False)
    end_date = db.Column(db.DateTime, nullable=False)
    location = db.Column(db.String(255), nullable=True)
    event_type = db.Column(db.String(50), nullable=True)  # holiday, exam, meeting, activity
    created_by = db.Column(db.Integer, db.ForeignKey('staff.id'), nullable=True)

class Notification(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    target_role = db.Column(db.String(20), nullable=True)  # admin, teacher, student, parent, all
    is_read = db.Column(db.Boolean, default=False)
    sender_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)
    recipient_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=True)

# JWT Token Authentication
def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            if auth_header.startswith('Bearer '):
                token = auth_header.split(' ')[1]
        
        if not token:
            return jsonify({'message': 'Token is missing!'}), 401
        
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
            current_user = User.query.filter_by(id=data['user_id']).first()
        except:
            return jsonify({'message': 'Token is invalid!'}), 401
            
        return f(current_user, *args, **kwargs)
    
    return decorated

# Authentication Routes
@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('password'):
        return jsonify({'message': 'Missing username or password!'}), 400
        
    user = User.query.filter_by(username=data['username']).first()
    
    if not user:
        return jsonify({'message': 'User not found!'}), 404
        
    if check_password_hash(user.password, data['password']):
        # Generate JWT token
        token = jwt.encode({
            'user_id': user.id,
            'username': user.username,
            'role': user.role,
            'exp': datetime.utcnow() + timedelta(seconds=app.config['JWT_EXPIRATION_DELTA'])
        }, app.config['SECRET_KEY'], algorithm="HS256")
        
        # Update last login
        user.last_login = datetime.utcnow()
        db.session.commit()
        
        return jsonify({
            'token': token,
            'user': {
                'id': user.id,
                'username': user.username,
                'email': user.email,
                'role': user.role
            }
        })
    
    return jsonify({'message': 'Invalid password!'}), 401

@app.route('/api/auth/register', methods=['POST'])
def register():
    data = request.get_json()
    
    if not data or not all(k in data for k in ['username', 'password', 'email', 'role']):
        return jsonify({'message': 'Missing required fields!'}), 400
    
    # Check if username or email already exists
    if User.query.filter_by(username=data['username']).first():
        return jsonify({'message': 'Username already exists!'}), 409
    
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'message': 'Email already exists!'}), 409
    
    # Create new user
    hashed_password = generate_password_hash(data['password'], method='pbkdf2:sha256')
    new_user = User(
        username=data['username'],
        password=hashed_password,
        email=data['email'],
        role=data['role']
    )
    
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({'message': 'User created successfully!'}), 201

@app.route('/api/user/profile', methods=['GET'])
@token_required
def get_user_profile(current_user):
    user_data = {
        'id': current_user.id,
        'username': current_user.username,
        'email': current_user.email,
        'role': current_user.role,
        'created_at': current_user.created_at,
        'last_login': current_user.last_login
    }
    
    # Add role-specific data
    if current_user.role == 'student':
        student = Student.query.filter_by(user_id=current_user.id).first()
        if student:
            user_data['student'] = {
                'id': student.id,
                'admission_no': student.admission_no,
                'name': f"{student.first_name} {student.last_name}",
                'class': Class.query.get(student.class_id).name if student.class_id else None,
                'section': Section.query.get(student.section_id).name if student.section_id else None,
                'photo_url': student.photo_url
            }
    elif current_user.role == 'teacher':
        staff = Staff.query.filter_by(user_id=current_user.id).first()
        if staff:
            user_data['staff'] = {
                'id': staff.id,
                'employee_id': staff.employee_id,
                'name': f"{staff.first_name} {staff.last_name}",
                'designation': staff.designation,
                'department': staff.department,
                'photo_url': staff.photo_url
            }
    
    return jsonify(user_data)

# Sample route to create initial admin
@app.route('/api/setup', methods=['GET'])
def setup():
    # Check if admin user exists
    admin = User.query.filter_by(role='admin').first()
    
    if not admin:
        # Create admin user
        hashed_password = generate_password_hash('admin123', method='pbkdf2:sha256')
        admin_user = User(
            username='admin',
            password=hashed_password,
            email='admin@schoolmanagement.com',
            role='admin'
        )
        
        db.session.add(admin_user)
        db.session.commit()
        
        return jsonify({'message': 'Admin user created! Username: admin, Password: admin123'}), 201
    
    return jsonify({'message': 'Setup already completed'}), 200

# Student Routes
@app.route('/api/students', methods=['GET'])
@token_required
def get_students(current_user):
    if current_user.role not in ['admin', 'teacher']:
        return jsonify({'message': 'Unauthorized access!'}), 403
    
    students = Student.query.all()
    result = []
    
    for student in students:
        class_obj = Class.query.get(student.class_id)
        section_obj = Section.query.get(student.section_id)
        
        result.append({
            'id': student.id,
            'admission_no': student.admission_no,
            'name': f"{student.first_name} {student.last_name}",
            'gender': student.gender,
            'class': class_obj.name if class_obj else None,
            'section': section_obj.name if section_obj else None,
            'admission_date': student.admission_date.strftime('%Y-%m-%d') if student.admission_date else None,
            'photo_url': student.photo_url
        })
    
    return jsonify(result)

@app.route('/api/students', methods=['POST'])
@token_required
def create_student(current_user):
    if current_user.role != 'admin':
        return jsonify({'message': 'Unauthorized access!'}), 403
    
    data = request.get_json()
    
    # Validate required fields
    required_fields = ['first_name', 'last_name', 'dob', 'gender', 'admission_date', 'class_id', 'section_id']
    if not data or not all(k in data for k in required_fields):
        return jsonify({'message': 'Missing required fields!'}), 400
    
    # Generate admission number
    current_year = datetime.now().year
    last_student = Student.query.order_by(Student.id.desc()).first()
    last_id = last_student.id if last_student else 0
    admission_no = f"ADM{current_year}{last_id + 1:04d}"
    
    # Create student
    new_student = Student(
        admission_no=admission_no,
        first_name=data['first_name'],
        last_name=data['last_name'],
        dob=datetime.strptime(data['dob'], '%Y-%m-%d').date(),
        gender=data['gender'],
        address=data.get('address'),
        phone=data.get('phone'),
        email=data.get('email'),
        admission_date=datetime.strptime(data['admission_date'], '%Y-%m-%d').date(),
        class_id=data['class_id'],
        section_id=data['section_id'],
        parent_id=data.get('parent_id'),
        photo_url=data.get('photo_url')
    )
    
    # Create user account if requested
    if data.get('create_account', False):
        username = f"{data['first_name'].lower()}.{data['last_name'].lower()}"
        password = f"{data['first_name'].lower()}@{admission_no[-4:]}"
        
        # Check if username exists
        i = 1
        temp_username = username
        while User.query.filter_by(username=temp_username).first():
            temp_username = f"{username}{i}"
            i += 1
        
        username = temp_username
        hashed_password = generate_password_hash(password, method='pbkdf2:sha256')
        
        # Create user
        user = User(
            username=username,
            password=hashed_password,
            email=data.get('email') or f"{username}@school.com",
            role='student'
        )
        
        db.session.add(user)
        db.session.flush()  # Get ID without committing
        
        new_student.user_id = user.id
    
    db.session.add(new_student)
    db.session.commit()
    
    result = {
        'message': 'Student created successfully!',
        'student': {
            'id': new_student.id,
            'admission_no': new_student.admission_no,
            'name': f"{new_student.first_name} {new_student.last_name}"
        }
    }
    
    if data.get('create_account', False):
        result['account'] = {
            'username': username,
            'password': password,
            'role': 'student'
        }
    
    return jsonify(result), 201

# Run the application
if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000) 