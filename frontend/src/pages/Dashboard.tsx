import React from 'react';
import { Box, Typography, Grid, Paper, Container } from '@mui/material';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back, {user?.username || 'User'}!
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Summary cards */}
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'primary.light',
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Typography variant="h5" component="h2">
              Students
            </Typography>
            <Typography variant="h3" component="p" sx={{ mt: 2 }}>
              400
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'secondary.light',
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Typography variant="h5" component="h2">
              Staff
            </Typography>
            <Typography variant="h3" component="p" sx={{ mt: 2 }}>
              50
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'success.light',
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Typography variant="h5" component="h2">
              Classes
            </Typography>
            <Typography variant="h3" component="p" sx={{ mt: 2 }}>
              36
            </Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            sx={{
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              backgroundColor: 'warning.light',
              color: 'white',
              borderRadius: 2,
            }}
          >
            <Typography variant="h5" component="h2">
              Subjects
            </Typography>
            <Typography variant="h3" component="p" sx={{ mt: 2 }}>
              24
            </Typography>
          </Paper>
        </Grid>

        {/* Welcome message */}
        <Grid item xs={12}>
          <Paper sx={{ p: 4, mt: 3 }}>
            <Typography variant="h5" gutterBottom>
              School Management System
            </Typography>
            <Typography variant="body1" paragraph>
              This is a comprehensive school management system that helps administrators, teachers,
              students, and parents manage various aspects of school operations efficiently.
            </Typography>
            <Typography variant="body1">
              Use the navigation menu to access different modules of the system.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard; 