import React from 'react';
import { useParams, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Container,
  Grid,
  Button,
  Divider,
  Avatar,
  Tab,
  Tabs
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';

// Mock data
const studentData = {
  id: 1,
  name: 'Rahul Sharma',
  rollNo: '1001',
  class: '10A',
  gender: 'Male',
  dob: '15-06-2005',
  phone: '9876543210',
  email: 'rahul.sharma@example.com',
  address: '123 Main Street, Bangalore, Karnataka',
  parentName: 'Vijay Sharma',
  parentPhone: '9876543211',
  admissionDate: '01-04-2022',
  bloodGroup: 'B+',
  attendance: '92%'
};

const StudentDetail = () => {
  const { id } = useParams();
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 2 }}>
        <Button
          component={RouterLink}
          to="/students"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2 }}
        >
          Back to Students
        </Button>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1">
            Student Details
          </Typography>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            component={RouterLink}
            to={`/students/edit/${id}`}
          >
            Edit
          </Button>
        </Box>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={3} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Avatar
              sx={{ width: 150, height: 150, mb: 2 }}
              alt={studentData.name}
              src="/static/images/avatar/1.jpg"
            />
            <Typography variant="h6">{studentData.name}</Typography>
            <Typography variant="body2" color="textSecondary">Roll No: {studentData.rollNo}</Typography>
            <Typography variant="body2" color="textSecondary">Class: {studentData.class}</Typography>
          </Grid>
          
          <Grid item xs={12} md={9}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Roll Number</Typography>
                <Typography variant="body1" gutterBottom>{studentData.rollNo}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Full Name</Typography>
                <Typography variant="body1" gutterBottom>{studentData.name}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Class</Typography>
                <Typography variant="body1" gutterBottom>{studentData.class}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Gender</Typography>
                <Typography variant="body1" gutterBottom>{studentData.gender}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Date of Birth</Typography>
                <Typography variant="body1" gutterBottom>{studentData.dob}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Blood Group</Typography>
                <Typography variant="body1" gutterBottom>{studentData.bloodGroup}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Phone Number</Typography>
                <Typography variant="body1" gutterBottom>{studentData.phone}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Email</Typography>
                <Typography variant="body1" gutterBottom>{studentData.email}</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Parents Info" />
          <Tab label="Attendance" />
          <Tab label="Exam Results" />
          <Tab label="Fee Details" />
        </Tabs>
        
        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Parent/Guardian Name</Typography>
                <Typography variant="body1" gutterBottom>{studentData.parentName}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Parent/Guardian Phone</Typography>
                <Typography variant="body1" gutterBottom>{studentData.parentPhone}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2">Address</Typography>
                <Typography variant="body1" gutterBottom>{studentData.address}</Typography>
              </Grid>
            </Grid>
          )}
          
          {tabValue === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom>Attendance Overview</Typography>
              <Typography>Overall Attendance: {studentData.attendance}</Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
                Detailed attendance records will be displayed here.
              </Typography>
            </Box>
          )}
          
          {tabValue === 2 && (
            <Typography>Exam results will be displayed here.</Typography>
          )}
          
          {tabValue === 3 && (
            <Typography>Fee details will be displayed here.</Typography>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default StudentDetail; 