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
  Chip,
  Tab,
  Tabs
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';

// Mock data
const staffData = {
  id: 1,
  name: 'Rajesh Kumar',
  role: 'Teacher',
  employeeId: 'EMP001',
  department: 'Mathematics',
  gender: 'Male',
  dob: '15-05-1985',
  phone: '9876543210',
  email: 'rajesh.kumar@school.com',
  address: '123 Main Street, Bangalore, Karnataka',
  joinDate: '12-06-2020',
  qualification: 'M.Sc. Mathematics, B.Ed',
  experience: '8 years',
  status: 'Active',
  classes: ['9A', '10B', '12A'],
  subjects: ['Mathematics', 'Statistics']
};

const StaffDetail = () => {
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
          to="/staff"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2 }}
        >
          Back to Staff
        </Button>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1">
            Staff Details
          </Typography>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            component={RouterLink}
            to={`/staff/edit/${id}`}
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
              alt={staffData.name}
              src="/static/images/avatar/1.jpg"
            />
            <Typography variant="h6">{staffData.name}</Typography>
            <Typography variant="body2" color="textSecondary">Employee ID: {staffData.employeeId}</Typography>
            <Chip 
              label={staffData.status} 
              color={staffData.status === 'Active' ? 'success' : 'warning'} 
              size="small"
              sx={{ mt: 1 }}
            />
          </Grid>
          
          <Grid item xs={12} md={9}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Employee ID</Typography>
                <Typography variant="body1" gutterBottom>{staffData.employeeId}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Full Name</Typography>
                <Typography variant="body1" gutterBottom>{staffData.name}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Role</Typography>
                <Typography variant="body1" gutterBottom>{staffData.role}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Department</Typography>
                <Typography variant="body1" gutterBottom>{staffData.department}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Join Date</Typography>
                <Typography variant="body1" gutterBottom>{staffData.joinDate}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Experience</Typography>
                <Typography variant="body1" gutterBottom>{staffData.experience}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Phone Number</Typography>
                <Typography variant="body1" gutterBottom>{staffData.phone}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Email</Typography>
                <Typography variant="body1" gutterBottom>{staffData.email}</Typography>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Personal Info" />
          <Tab label="Qualifications" />
          <Tab label="Classes" />
          <Tab label="Attendance" />
        </Tabs>
        
        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Date of Birth</Typography>
                <Typography variant="body1" gutterBottom>{staffData.dob}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2">Gender</Typography>
                <Typography variant="body1" gutterBottom>{staffData.gender}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="subtitle2">Address</Typography>
                <Typography variant="body1" gutterBottom>{staffData.address}</Typography>
              </Grid>
            </Grid>
          )}
          
          {tabValue === 1 && (
            <Box>
              <Typography variant="subtitle2" gutterBottom>Qualifications</Typography>
              <Typography variant="body1" paragraph>{staffData.qualification}</Typography>
              
              <Typography variant="subtitle2" gutterBottom>Experience</Typography>
              <Typography variant="body1">{staffData.experience}</Typography>
            </Box>
          )}
          
          {tabValue === 2 && (
            <Box>
              <Typography variant="subtitle2" gutterBottom>Classes Assigned</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 3 }}>
                {staffData.classes.map((cls, index) => (
                  <Chip key={index} label={cls} />
                ))}
              </Box>
              
              <Typography variant="subtitle2" gutterBottom>Subjects Taught</Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {staffData.subjects.map((subject, index) => (
                  <Chip key={index} label={subject} />
                ))}
              </Box>
            </Box>
          )}
          
          {tabValue === 3 && (
            <Typography>Attendance records will be displayed here.</Typography>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default StaffDetail; 