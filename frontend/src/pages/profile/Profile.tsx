import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

const Profile: React.FC = () => {
  const { user } = useAuth();

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Profile
        </Typography>
        <Typography variant="body1" paragraph>
          Username: {user?.username || 'N/A'}
        </Typography>
        <Typography variant="body1" paragraph>
          Email: {user?.email || 'N/A'}
        </Typography>
        <Typography variant="body1" paragraph>
          Role: {user?.role || 'N/A'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This page is under construction.
        </Typography>
      </Box>
    </Container>
  );
};

export default Profile; 