import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Container,
  Grid,
  TextField,
  Button,
  Avatar,
  Divider,
  Tab,
  Tabs,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  IconButton,
  InputAdornment,
  Alert,
} from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import SecurityIcon from '@mui/icons-material/Security';
import HistoryIcon from '@mui/icons-material/History';

const Profile = () => {
  const { user } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [editing, setEditing] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [changePasswordSuccessful, setChangePasswordSuccessful] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    fullName: 'Admin User',
    email: 'admin@school.com',
    phone: '9876543210',
    designation: 'Administrator',
    address: '123 Main Street, Bangalore, Karnataka',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEditToggle = () => {
    setEditing(!editing);
    if (!editing) {
      // Start editing - no need to do anything special
    } else {
      // Canceled editing - reset form data
      setFormData({
        fullName: 'Admin User',
        email: 'admin@school.com',
        phone: '9876543210',
        designation: 'Administrator',
        address: '123 Main Street, Bangalore, Karnataka',
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData({
      ...passwordData,
      [name]: value,
    });
  };

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleSaveProfile = () => {
    // Here you would typically validate and send to API
    console.log('Saving profile:', formData);
    // Simulate successful save
    setEditing(false);
  };

  const validatePasswordForm = () => {
    const newErrors = {};
    
    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required';
    }
    
    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required';
    } else if (passwordData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters';
    }
    
    if (!passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    
    if (validatePasswordForm()) {
      // Here you would send the password change request to the API
      console.log('Changing password:', passwordData);
      
      // Simulate successful password change
      setChangePasswordSuccessful(true);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setChangePasswordSuccessful(false);
      }, 3000);
    }
  };

  // Mock login history
  const loginHistory = [
    { id: 1, date: '10-06-2023', time: '09:15 AM', ip: '192.168.1.1', browser: 'Chrome', device: 'Desktop' },
    { id: 2, date: '08-06-2023', time: '02:30 PM', ip: '192.168.1.1', browser: 'Firefox', device: 'Desktop' },
    { id: 3, date: '05-06-2023', time: '10:45 AM', ip: '192.168.1.100', browser: 'Chrome', device: 'Mobile' },
    { id: 4, date: '01-06-2023', time: '08:20 AM', ip: '192.168.1.1', browser: 'Safari', device: 'Tablet' },
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          My Profile
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              sx={{ width: 120, height: 120, mx: 'auto', mb: 2 }}
              alt={formData.fullName}
              src="/static/images/avatar/1.jpg"
            />
            <Typography variant="h5" gutterBottom>
              {formData.fullName}
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              {formData.designation}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formData.email}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {formData.phone}
            </Typography>
            <Button
              variant="contained"
              sx={{ mt: 3 }}
              startIcon={editing ? <CancelIcon /> : <EditIcon />}
              color={editing ? 'error' : 'primary'}
              onClick={handleEditToggle}
            >
              {editing ? 'Cancel' : 'Edit Profile'}
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ width: '100%' }}>
            <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tab label="Personal Info" />
              <Tab label="Security" icon={<SecurityIcon />} iconPosition="start" />
              <Tab label="Login History" icon={<HistoryIcon />} iconPosition="start" />
            </Tabs>
            
            <Box sx={{ p: 3 }}>
              {tabValue === 0 && (
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      margin="normal"
                      disabled={!editing}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      margin="normal"
                      disabled={!editing}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      margin="normal"
                      disabled={!editing}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Designation"
                      name="designation"
                      value={formData.designation}
                      onChange={handleInputChange}
                      margin="normal"
                      disabled={!editing}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Address"
                      name="address"
                      multiline
                      rows={2}
                      value={formData.address}
                      onChange={handleInputChange}
                      margin="normal"
                      disabled={!editing}
                    />
                  </Grid>
                  
                  {editing && (
                    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                      <Button
                        variant="contained"
                        startIcon={<SaveIcon />}
                        onClick={handleSaveProfile}
                      >
                        Save Changes
                      </Button>
                    </Grid>
                  )}
                </Grid>
              )}
              
              {tabValue === 1 && (
                <Box component="form" onSubmit={handleChangePassword}>
                  {changePasswordSuccessful && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                      Password changed successfully!
                    </Alert>
                  )}
                  
                  <Typography variant="h6" gutterBottom>
                    Change Password
                  </Typography>
                  <Divider sx={{ mb: 3 }} />
                  
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Current Password"
                        name="currentPassword"
                        type={passwordVisible ? 'text' : 'password'}
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        margin="normal"
                        error={!!errors.currentPassword}
                        helperText={errors.currentPassword}
                        InputProps={{
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={togglePasswordVisibility} edge="end">
                                {passwordVisible ? <VisibilityOffIcon /> : <VisibilityIcon />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="New Password"
                        name="newPassword"
                        type={passwordVisible ? 'text' : 'password'}
                        value={passwordData.newPassword}
                        onChange={handlePasswordChange}
                        margin="normal"
                        error={!!errors.newPassword}
                        helperText={errors.newPassword}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Confirm New Password"
                        name="confirmPassword"
                        type={passwordVisible ? 'text' : 'password'}
                        value={passwordData.confirmPassword}
                        onChange={handlePasswordChange}
                        margin="normal"
                        error={!!errors.confirmPassword}
                        helperText={errors.confirmPassword}
                      />
                    </Grid>
                    
                    <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                      >
                        Change Password
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              )}
              
              {tabValue === 2 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    Recent Login Activity
                  </Typography>
                  <Divider sx={{ mb: 3 }} />
                  
                  <List disablePadding>
                    {loginHistory.map((login) => (
                      <Card key={login.id} sx={{ mb: 2 }}>
                        <CardContent>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <ListItemText 
                                primary={`${login.date} at ${login.time}`}
                                secondary={`From IP: ${login.ip}`}
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <ListItemText 
                                primary={`Device: ${login.device}`}
                                secondary={`Browser: ${login.browser}`}
                              />
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    ))}
                  </List>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Profile; 