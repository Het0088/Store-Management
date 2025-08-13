import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Container, 
  Button, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow,
  Avatar,
  Chip
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';

// Mock data for display
const staffData = [
  { id: 1, name: 'Rajesh Kumar', role: 'Teacher', department: 'Mathematics', joinDate: '12-06-2020', phone: '9876543210', status: 'Active' },
  { id: 2, name: 'Priya Sharma', role: 'Teacher', department: 'Science', joinDate: '05-08-2019', phone: '8765432109', status: 'Active' },
  { id: 3, name: 'Sanjay Patel', role: 'Administrative', department: 'Office', joinDate: '15-03-2018', phone: '7654321098', status: 'Active' },
  { id: 4, name: 'Meera Desai', role: 'Teacher', department: 'Languages', joinDate: '22-07-2021', phone: '6543210987', status: 'On Leave' },
  { id: 5, name: 'Anil Singh', role: 'Support Staff', department: 'Maintenance', joinDate: '10-01-2022', phone: '5432109876', status: 'Active' },
];

const Staff = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Staff
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          component={RouterLink} 
          to="/staff/add"
        >
          Add Staff Member
        </Button>
      </Box>
      
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="staff table">
            <TableHead>
              <TableRow>
                <TableCell>Staff Member</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Join Date</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {staffData.map((staff) => (
                <TableRow hover key={staff.id}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ mr: 2 }}>{staff.name.charAt(0)}</Avatar>
                      {staff.name}
                    </Box>
                  </TableCell>
                  <TableCell>{staff.role}</TableCell>
                  <TableCell>{staff.department}</TableCell>
                  <TableCell>{staff.joinDate}</TableCell>
                  <TableCell>{staff.phone}</TableCell>
                  <TableCell>
                    <Chip 
                      label={staff.status} 
                      color={staff.status === 'Active' ? 'success' : 'warning'} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      component={RouterLink} 
                      to={`/staff/${staff.id}`}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default Staff; 