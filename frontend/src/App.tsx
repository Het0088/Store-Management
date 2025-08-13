import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress } from '@mui/material';
import { useAuth } from './context/AuthContext';

// Layout components
import MainLayout from './components/layout/MainLayout';
import PublicLayout from './components/layout/PublicLayout';

// Lazy load pages for better performance
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Login = lazy(() => import('./pages/auth/Login'));
const Students = lazy(() => import('./pages/students/Students'));
const StudentDetail = lazy(() => import('./pages/students/StudentDetail'));
const AddStudent = lazy(() => import('./pages/students/AddStudent'));
const Staff = lazy(() => import('./pages/staff/Staff'));
const StaffDetail = lazy(() => import('./pages/staff/StaffDetail'));
const AddStaff = lazy(() => import('./pages/staff/AddStaff'));
const Classes = lazy(() => import('./pages/classes/Classes'));
const ClassDetail = lazy(() => import('./pages/classes/ClassDetail'));
const Subjects = lazy(() => import('./pages/subjects/Subjects'));
const Attendance = lazy(() => import('./pages/attendance/Attendance'));
const Exams = lazy(() => import('./pages/exams/Exams'));
const ExamDetail = lazy(() => import('./pages/exams/ExamDetail'));
const Timetable = lazy(() => import('./pages/timetable/Timetable'));
const Fees = lazy(() => import('./pages/fees/Fees'));
const FeePayment = lazy(() => import('./pages/fees/FeePayment'));
const Library = lazy(() => import('./pages/library/Library'));
const Profile = lazy(() => import('./pages/profile/Profile'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Protected route component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          height: '100vh' 
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Suspense
      fallback={
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100vh' 
          }}
        >
          <CircularProgress />
        </Box>
      }
    >
      <Routes>
        {/* Public routes */}
        <Route element={<PublicLayout />}>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? <Navigate to="/dashboard" /> : <Login />
            } 
          />
        </Route>

        {/* Protected routes */}
        <Route 
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Student routes */}
          <Route path="/students" element={<Students />} />
          <Route path="/students/add" element={<AddStudent />} />
          <Route path="/students/:id" element={<StudentDetail />} />
          
          {/* Staff routes */}
          <Route path="/staff" element={<Staff />} />
          <Route path="/staff/add" element={<AddStaff />} />
          <Route path="/staff/:id" element={<StaffDetail />} />
          
          {/* Class routes */}
          <Route path="/classes" element={<Classes />} />
          <Route path="/classes/:id" element={<ClassDetail />} />
          
          {/* Subject routes */}
          <Route path="/subjects" element={<Subjects />} />
          
          {/* Attendance routes */}
          <Route path="/attendance" element={<Attendance />} />
          
          {/* Exam routes */}
          <Route path="/exams" element={<Exams />} />
          <Route path="/exams/:id" element={<ExamDetail />} />
          
          {/* Timetable routes */}
          <Route path="/timetable" element={<Timetable />} />
          
          {/* Fee routes */}
          <Route path="/fees" element={<Fees />} />
          <Route path="/fees/payment" element={<FeePayment />} />
          
          {/* Library routes */}
          <Route path="/library" element={<Library />} />
          
          {/* Profile route */}
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* 404 route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default App; 