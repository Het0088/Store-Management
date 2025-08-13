import os
import sys
from datetime import datetime, timedelta
from werkzeug.security import generate_password_hash
from app import db, app, User, Staff, Class, Section, Subject, Student, Parent, Exam, FeeCategory

def create_admin():
    print("Creating admin user...")
    # Check if admin already exists
    if User.query.filter_by(username="admin").first():
        print("Admin user already exists, skipping.")
        return
    
    admin = User(
        username="admin",
        password=generate_password_hash("admin123"),
        email="admin@school.com",
        role="admin"
    )
    db.session.add(admin)
    db.session.commit()
    print("Admin user created successfully.")

def create_classes_and_sections():
    print("Creating classes and sections...")
    # Primary Classes (1-5)
    primary_classes = ["1", "2", "3", "4", "5"]
    # Middle Classes (6-8)
    middle_classes = ["6", "7", "8"]
    # Secondary Classes (9-10)
    secondary_classes = ["9", "10"]
    # Higher Secondary Classes (11-12)
    higher_secondary_classes = ["11", "12"]
    
    # Sections for each class
    sections = ["A", "B", "C"]
    
    # Create Classes
    for class_name in primary_classes:
        if not Class.query.filter_by(name=class_name).first():
            new_class = Class(name=class_name, level="primary")
            db.session.add(new_class)
            db.session.flush()
            
            # Create Sections for this class
            for section_name in sections:
                new_section = Section(name=section_name, class_id=new_class.id)
                db.session.add(new_section)
    
    for class_name in middle_classes:
        if not Class.query.filter_by(name=class_name).first():
            new_class = Class(name=class_name, level="middle")
            db.session.add(new_class)
            db.session.flush()
            
            # Create Sections for this class
            for section_name in sections:
                new_section = Section(name=section_name, class_id=new_class.id)
                db.session.add(new_section)
    
    for class_name in secondary_classes:
        if not Class.query.filter_by(name=class_name).first():
            new_class = Class(name=class_name, level="secondary")
            db.session.add(new_class)
            db.session.flush()
            
            # Create Sections for this class
            for section_name in sections:
                new_section = Section(name=section_name, class_id=new_class.id)
                db.session.add(new_section)
    
    for class_name in higher_secondary_classes:
        if not Class.query.filter_by(name=class_name).first():
            new_class = Class(name=class_name, level="higher_secondary")
            db.session.add(new_class)
            db.session.flush()
            
            # Create Sections for this class
            for section_name in sections:
                new_section = Section(name=section_name, class_id=new_class.id)
                db.session.add(new_section)
    
    db.session.commit()
    print("Classes and sections created successfully.")

def create_staff():
    print("Creating staff members...")
    
    # Check if any staff already exists
    if Staff.query.first():
        print("Staff members already exist, skipping.")
        return
    
    # Add staff members with different roles
    staff_data = [
        {
            "employee_id": "EMP001",
            "first_name": "Rajesh",
            "last_name": "Sharma",
            "dob": datetime(1980, 5, 15).date(),
            "gender": "Male",
            "address": "123 School Street, Ahmedabad",
            "phone": "9876543210",
            "email": "rajesh.sharma@school.com",
            "joining_date": datetime(2010, 7, 1).date(),
            "designation": "Principal",
            "department": "Administration",
            "qualification": "Ph.D. in Education",
            "experience": 20.5,
            "salary": 120000
        },
        {
            "employee_id": "EMP002",
            "first_name": "Priya",
            "last_name": "Patel",
            "dob": datetime(1985, 8, 20).date(),
            "gender": "Female",
            "address": "456 College Road, Ahmedabad",
            "phone": "9876543211",
            "email": "priya.patel@school.com",
            "joining_date": datetime(2012, 6, 15).date(),
            "designation": "Senior Teacher",
            "department": "Mathematics",
            "qualification": "M.Sc. in Mathematics",
            "experience": 15.0,
            "salary": 85000
        },
        {
            "employee_id": "EMP003",
            "first_name": "Amit",
            "last_name": "Desai",
            "dob": datetime(1982, 3, 10).date(),
            "gender": "Male",
            "address": "789 Park Avenue, Ahmedabad",
            "phone": "9876543212",
            "email": "amit.desai@school.com",
            "joining_date": datetime(2015, 8, 10).date(),
            "designation": "Teacher",
            "department": "Science",
            "qualification": "M.Sc. in Physics",
            "experience": 12.0,
            "salary": 75000
        },
        {
            "employee_id": "EMP004",
            "first_name": "Neha",
            "last_name": "Verma",
            "dob": datetime(1988, 11, 25).date(),
            "gender": "Female",
            "address": "321 River Lane, Ahmedabad",
            "phone": "9876543213",
            "email": "neha.verma@school.com",
            "joining_date": datetime(2016, 7, 5).date(),
            "designation": "Teacher",
            "department": "English",
            "qualification": "M.A. in English Literature",
            "experience": 10.0,
            "salary": 70000
        },
        {
            "employee_id": "EMP005",
            "first_name": "Rakesh",
            "last_name": "Joshi",
            "dob": datetime(1979, 9, 5).date(),
            "gender": "Male",
            "address": "654 Lake View, Ahmedabad",
            "phone": "9876543214",
            "email": "rakesh.joshi@school.com",
            "joining_date": datetime(2011, 6, 20).date(),
            "designation": "Vice Principal",
            "department": "Administration",
            "qualification": "M.Ed.",
            "experience": 18.0,
            "salary": 95000
        },
        {
            "employee_id": "EMP006",
            "first_name": "Anita",
            "last_name": "Rao",
            "dob": datetime(1986, 7, 12).date(),
            "gender": "Female",
            "address": "987 Green Street, Ahmedabad",
            "phone": "9876543215",
            "email": "anita.rao@school.com",
            "joining_date": datetime(2014, 8, 1).date(),
            "designation": "Teacher",
            "department": "Hindi",
            "qualification": "M.A. in Hindi",
            "experience": 9.0,
            "salary": 65000
        },
        {
            "employee_id": "EMP007",
            "first_name": "Suresh",
            "last_name": "Mehta",
            "dob": datetime(1981, 4, 30).date(),
            "gender": "Male",
            "address": "234 City Center, Ahmedabad",
            "phone": "9876543216",
            "email": "suresh.mehta@school.com",
            "joining_date": datetime(2013, 7, 15).date(),
            "designation": "Teacher",
            "department": "Social Studies",
            "qualification": "M.A. in History",
            "experience": 12.5,
            "salary": 72000
        },
        {
            "employee_id": "EMP008",
            "first_name": "Meena",
            "last_name": "Shah",
            "dob": datetime(1987, 2, 28).date(),
            "gender": "Female",
            "address": "567 North Avenue, Ahmedabad",
            "phone": "9876543217",
            "email": "meena.shah@school.com",
            "joining_date": datetime(2017, 6, 10).date(),
            "designation": "Teacher",
            "department": "Art",
            "qualification": "B.F.A.",
            "experience": 7.0,
            "salary": 60000
        }
    ]
    
    for staff_member in staff_data:
        # Create user for this staff member
        username = staff_member["first_name"].lower() + "." + staff_member["last_name"].lower()
        password = "password123"  # Default password
        
        # Check if user already exists
        if not User.query.filter_by(username=username).first():
            user = User(
                username=username,
                password=generate_password_hash(password),
                email=staff_member["email"],
                role="teacher"
            )
            db.session.add(user)
            db.session.flush()  # Get user id without committing
            
            # Add staff with user id
            staff = Staff(**staff_member, user_id=user.id)
            db.session.add(staff)
    
    db.session.commit()
    print("Staff members created successfully.")

def create_subjects():
    print("Creating subjects...")
    
    # Check if any subjects already exist
    if Subject.query.first():
        print("Subjects already exist, skipping.")
        return
    
    # Get classes
    primary_classes = Class.query.filter_by(level="primary").all()
    middle_classes = Class.query.filter_by(level="middle").all()
    secondary_classes = Class.query.filter_by(level="secondary").all()
    higher_secondary_classes = Class.query.filter_by(level="higher_secondary").all()
    
    # Get staff by department
    math_teacher = Staff.query.filter_by(department="Mathematics").first()
    science_teacher = Staff.query.filter_by(department="Science").first()
    english_teacher = Staff.query.filter_by(department="English").first()
    hindi_teacher = Staff.query.filter_by(department="Hindi").first()
    social_teacher = Staff.query.filter_by(department="Social Studies").first()
    art_teacher = Staff.query.filter_by(department="Art").first()
    
    # Primary Class Subjects
    primary_subjects = [
        {"name": "Mathematics", "code": "MTH", "teacher_id": math_teacher.id if math_teacher else None},
        {"name": "English", "code": "ENG", "teacher_id": english_teacher.id if english_teacher else None},
        {"name": "Hindi", "code": "HIN", "teacher_id": hindi_teacher.id if hindi_teacher else None},
        {"name": "EVS", "code": "EVS", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "Art", "code": "ART", "teacher_id": art_teacher.id if art_teacher else None}
    ]
    
    # Middle Class Subjects
    middle_subjects = [
        {"name": "Mathematics", "code": "MTH", "teacher_id": math_teacher.id if math_teacher else None},
        {"name": "English", "code": "ENG", "teacher_id": english_teacher.id if english_teacher else None},
        {"name": "Hindi", "code": "HIN", "teacher_id": hindi_teacher.id if hindi_teacher else None},
        {"name": "Science", "code": "SCI", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "Social Studies", "code": "SST", "teacher_id": social_teacher.id if social_teacher else None},
        {"name": "Art", "code": "ART", "teacher_id": art_teacher.id if art_teacher else None}
    ]
    
    # Secondary Class Subjects
    secondary_subjects = [
        {"name": "Mathematics", "code": "MTH", "teacher_id": math_teacher.id if math_teacher else None},
        {"name": "English", "code": "ENG", "teacher_id": english_teacher.id if english_teacher else None},
        {"name": "Hindi", "code": "HIN", "teacher_id": hindi_teacher.id if hindi_teacher else None},
        {"name": "Physics", "code": "PHY", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "Chemistry", "code": "CHE", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "Biology", "code": "BIO", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "History", "code": "HIS", "teacher_id": social_teacher.id if social_teacher else None},
        {"name": "Geography", "code": "GEO", "teacher_id": social_teacher.id if social_teacher else None}
    ]
    
    # Higher Secondary Class Subjects (Science Stream)
    higher_secondary_subjects = [
        {"name": "English", "code": "ENG", "teacher_id": english_teacher.id if english_teacher else None},
        {"name": "Physics", "code": "PHY", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "Chemistry", "code": "CHE", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "Mathematics", "code": "MTH", "teacher_id": math_teacher.id if math_teacher else None},
        {"name": "Biology", "code": "BIO", "teacher_id": science_teacher.id if science_teacher else None},
        {"name": "Computer Science", "code": "CSC", "teacher_id": math_teacher.id if math_teacher else None}
    ]
    
    # Add subjects for each class
    for class_obj in primary_classes:
        for subject in primary_subjects:
            new_subject = Subject(
                name=subject["name"],
                code=f"{subject['code']}{class_obj.name}",  # e.g., MTH1, MTH2
                description=f"{subject['name']} for Class {class_obj.name}",
                class_id=class_obj.id,
                teacher_id=subject["teacher_id"]
            )
            db.session.add(new_subject)
    
    for class_obj in middle_classes:
        for subject in middle_subjects:
            new_subject = Subject(
                name=subject["name"],
                code=f"{subject['code']}{class_obj.name}",  # e.g., MTH6, MTH7
                description=f"{subject['name']} for Class {class_obj.name}",
                class_id=class_obj.id,
                teacher_id=subject["teacher_id"]
            )
            db.session.add(new_subject)
    
    for class_obj in secondary_classes:
        for subject in secondary_subjects:
            new_subject = Subject(
                name=subject["name"],
                code=f"{subject['code']}{class_obj.name}",  # e.g., MTH9, MTH10
                description=f"{subject['name']} for Class {class_obj.name}",
                class_id=class_obj.id,
                teacher_id=subject["teacher_id"]
            )
            db.session.add(new_subject)
    
    for class_obj in higher_secondary_classes:
        for subject in higher_secondary_subjects:
            new_subject = Subject(
                name=subject["name"],
                code=f"{subject['code']}{class_obj.name}",  # e.g., MTH11, MTH12
                description=f"{subject['name']} for Class {class_obj.name}",
                class_id=class_obj.id,
                teacher_id=subject["teacher_id"]
            )
            db.session.add(new_subject)
    
    db.session.commit()
    print("Subjects created successfully.")

def create_students():
    print("Creating sample students...")
    
    # Check if any students already exist
    if Student.query.first():
        print("Students already exist, skipping.")
        return
    
    # Sample student data for demonstration
    first_names = ["Rahul", "Anjali", "Vikram", "Pooja", "Amar", "Sonia", "Deepak", "Kavita", "Rajiv", "Ananya"]
    last_names = ["Sharma", "Patel", "Singh", "Desai", "Kumar", "Shah", "Joshi", "Mehta", "Verma", "Rao"]
    
    # Create parent accounts
    parent_data = [
        {
            "first_name": "Sunil",
            "last_name": "Sharma",
            "relationship": "father",
            "address": "123 Main St, Ahmedabad",
            "phone": "9876543220",
            "email": "sunil.sharma@example.com",
            "occupation": "Engineer"
        },
        {
            "first_name": "Meera",
            "last_name": "Patel",
            "relationship": "mother",
            "address": "456 Oak St, Ahmedabad",
            "phone": "9876543221",
            "email": "meera.patel@example.com",
            "occupation": "Doctor"
        },
        {
            "first_name": "Rajesh",
            "last_name": "Singh",
            "relationship": "father",
            "address": "789 Park Ave, Ahmedabad",
            "phone": "9876543222",
            "email": "rajesh.singh@example.com",
            "occupation": "Business Owner"
        }
    ]
    
    parents = []
    for p_data in parent_data:
        username = p_data["first_name"].lower() + "." + p_data["last_name"].lower()
        password = "parent123"
        
        user = User(
            username=username,
            password=generate_password_hash(password),
            email=p_data["email"],
            role="parent"
        )
        db.session.add(user)
        db.session.flush()
        
        parent = Parent(**p_data, user_id=user.id)
        db.session.add(parent)
        db.session.flush()
        parents.append(parent)
    
    # Get classes and sections
    classes = Class.query.all()
    
    # Add students to each class
    for class_obj in classes:
        sections = Section.query.filter_by(class_id=class_obj.id).all()
        
        for section in sections:
            # Add 5 students to each section
            for i in range(5):
                first_name = first_names[i % len(first_names)]
                last_name = last_names[i % len(last_names)]
                
                # Generate admission number
                current_year = datetime.now().year
                last_student = Student.query.order_by(Student.id.desc()).first()
                last_id = last_student.id if last_student else 0
                admission_no = f"ADM{current_year}{last_id + 1:04d}"
                
                parent = parents[i % len(parents)]
                
                # Create student user
                username = f"{first_name.lower()}.{last_name.lower()}{i}"
                password = "student123"
                
                user = User(
                    username=username,
                    password=generate_password_hash(password),
                    email=f"{username}@school.com",
                    role="student"
                )
                db.session.add(user)
                db.session.flush()
                
                # Calculate DOB based on typical age for class
                age = 5 + int(class_obj.name)  # Assuming class 1 students are 6 years old
                dob = datetime.now() - timedelta(days=age * 365)
                
                # Create student with unique email by adding class and section info to email
                student = Student(
                    admission_no=admission_no,
                    first_name=first_name,
                    last_name=last_name,
                    dob=dob.date(),
                    gender="Male" if i % 2 == 0 else "Female",
                    address=parent.address,
                    phone=f"987654{i}300",
                    email=f"{username}.c{class_obj.name}s{section.name}@school.com",
                    admission_date=datetime(current_year, 6, 1).date(),
                    class_id=class_obj.id,
                    section_id=section.id,
                    parent_id=parent.id,
                    user_id=user.id
                )
                db.session.add(student)
    
    db.session.commit()
    print("Students created successfully.")

def create_exams():
    print("Creating exam schedules...")
    
    # Check if any exams already exist
    if Exam.query.first():
        print("Exams already exist, skipping.")
        return
    
    current_year = datetime.now().year
    
    # Create different exam types
    exams = [
        {
            "name": "First Unit Test",
            "term": "Unit Test",
            "start_date": datetime(current_year, 7, 15).date(),
            "end_date": datetime(current_year, 7, 20).date(),
            "description": "First unit test of the academic year"
        },
        {
            "name": "Mid-Term Examination",
            "term": "Mid-Term",
            "start_date": datetime(current_year, 10, 1).date(),
            "end_date": datetime(current_year, 10, 10).date(),
            "description": "Mid-term examination covering syllabus taught till September"
        },
        {
            "name": "Second Unit Test",
            "term": "Unit Test",
            "start_date": datetime(current_year, 12, 5).date(),
            "end_date": datetime(current_year, 12, 10).date(),
            "description": "Second unit test of the academic year"
        },
        {
            "name": "Annual Examination",
            "term": "Final",
            "start_date": datetime(current_year + 1, 3, 1).date(),
            "end_date": datetime(current_year + 1, 3, 15).date(),
            "description": "Final examination covering the entire syllabus"
        }
    ]
    
    for exam_data in exams:
        exam = Exam(**exam_data)
        db.session.add(exam)
    
    db.session.commit()
    print("Exam schedules created successfully.")

def create_fee_categories():
    print("Creating fee categories...")
    
    # Check if any fee categories already exist
    if FeeCategory.query.first():
        print("Fee categories already exist, skipping.")
        return
    
    # Create different fee types
    fee_categories = [
        {
            "name": "Tuition Fee",
            "description": "Monthly tuition fee",
            "amount": 5000,
            "frequency": "monthly"
        },
        {
            "name": "Admission Fee",
            "description": "One-time admission fee for new students",
            "amount": 25000,
            "frequency": "one-time"
        },
        {
            "name": "Laboratory Fee",
            "description": "Fee for science laboratory usage",
            "amount": 2000,
            "frequency": "quarterly"
        },
        {
            "name": "Computer Lab Fee",
            "description": "Fee for computer laboratory usage",
            "amount": 1500,
            "frequency": "quarterly"
        },
        {
            "name": "Sports Fee",
            "description": "Fee for sports activities and equipment",
            "amount": 1000,
            "frequency": "annually"
        },
        {
            "name": "Library Fee",
            "description": "Fee for library usage",
            "amount": 1000,
            "frequency": "annually"
        },
        {
            "name": "Examination Fee",
            "description": "Fee for conducting examinations",
            "amount": 1500,
            "frequency": "quarterly"
        },
        {
            "name": "Transportation Fee",
            "description": "Fee for school bus service (optional)",
            "amount": 1500,
            "frequency": "monthly"
        }
    ]
    
    for fee_data in fee_categories:
        fee = FeeCategory(**fee_data)
        db.session.add(fee)
    
    db.session.commit()
    print("Fee categories created successfully.")

if __name__ == "__main__":
    with app.app_context():
        # Create all tables
        db.create_all()
        
        # Seed data
        create_admin()
        create_classes_and_sections()
        create_staff()
        create_subjects()
        create_students()
        create_exams()
        create_fee_categories()
        
        print("All seed data created successfully!") 