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
  TableRow 
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';

// Mock data for display
const studentsData = [
  { id: 1, name: 'Rahul Sharma', class: '10A', rollNo: '1001', gender: 'Male', phone: '9876543210' },
  { id: 2, name: 'Priya Patel', class: '9B', rollNo: '902', gender: 'Female', phone: '8765432109' },
  { id: 3, name: 'Amit Kumar', class: '11C', rollNo: '1103', gender: 'Male', phone: '7654321098' },
  { id: 4, name: 'Sneha Singh', class: '12A', rollNo: '1204', gender: 'Female', phone: '6543210987' },
  { id: 5, name: 'Vikram Mehta', class: '8B', rollNo: '805', gender: 'Male', phone: '5432109876' },
];

const Students = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Students
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          component={RouterLink} 
          to="/students/add"
        >
          Add Student
        </Button>
      </Box>
      
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="students table">
            <TableHead>
              <TableRow>
                <TableCell>Roll No.</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Class</TableCell>
                <TableCell>Gender</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {studentsData.map((student) => (
                <TableRow hover key={student.id}>
                  <TableCell>{student.rollNo}</TableCell>
                  <TableCell>{student.name}</TableCell>
                  <TableCell>{student.class}</TableCell>
                  <TableCell>{student.gender}</TableCell>
                  <TableCell>{student.phone}</TableCell>
                  <TableCell>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      component={RouterLink} 
                      to={`/students/${student.id}`}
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

export default Students; 