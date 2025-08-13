# School Management System

A comprehensive school management system designed for Indian schools, with features to manage students, staff, classes, timetables, attendance, examinations, fees, and more.

## Features

- **User Management**: Secure login and role-based access control for administrators, teachers, students, and parents
- **Student Management**: Student profiles, admissions, academic records, attendance tracking
- **Staff Management**: Staff profiles, attendance, assignments, performance tracking
- **Class Management**: Configure classes, sections, subjects, and faculty assignments
- **Timetable Management**: Create and manage school timetables, detect faculty conflicts
- **Attendance System**: Record and track student and staff attendance
- **Examination System**: Schedule exams, record and analyze results
- **Fee Management**: Configure fee structures, record payments, generate receipts
- **Library Management**: Book inventory, issue and return tracking
- **Communication**: Notices, announcements, and parent communication
- **Analytics Dashboard**: Overview of key metrics and statistics

## Technology Stack

### Backend
- Python Flask
- SQLAlchemy ORM
- SQLite (for development)
- JWT Authentication

### Frontend
- React with TypeScript
- Material UI
- React Router
- Context API for state management
- Axios for API communication

## Installation and Setup

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn

### Quick Start

The application includes a convenient startup script that will set up both backend and frontend:

1. Clone the repository
2. Navigate to the project directory
3. Run the start script:

```bash
# On Windows
start.bat

# On Linux/Mac
python start.py
```

This will:
- Set up a virtual environment (if needed)
- Install backend dependencies
- Initialize the database with sample data
- Install frontend dependencies
- Start both the backend and frontend servers

### Manual Setup

#### Backend Setup

```bash
cd school-management/backend
pip install -r requirements.txt
python seed_data.py
python app.py
```

The backend server will run on http://localhost:5000.

#### Frontend Setup

```bash
cd school-management/frontend
npm install
npm start
```

The frontend development server will run on http://localhost:3000.

## Usage Guide

### Default Login Credentials

The system comes with predefined user accounts for testing:

- **Admin**: Username: `admin`, Password: `admin123`
- **Teacher**: Username: `priya.patel`, Password: `password123`
- **Student**: Username: `rahul.sharma0`, Password: `student123`

### Key Modules

1. **Dashboard**: Overview of school statistics and quick actions
2. **Students**: Manage student records, admissions, and details
3. **Staff**: Manage teaching and non-teaching staff
4. **Classes**: Configure classes, sections, and assign teachers
5. **Subjects**: Manage subjects and curriculum
6. **Attendance**: Record and monitor student attendance
7. **Exams**: Schedule exams and record results
8. **Timetable**: Create and view class and teacher timetables
9. **Fees**: Manage fee structures and payment records
10. **Library**: Manage library books and lending

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- Material-UI for the wonderful React components
- Flask team for the excellent web framework
- All contributors who have helped improve this system 