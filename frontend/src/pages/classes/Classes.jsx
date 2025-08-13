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
  Chip
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';

// Mock data for display
const classesData = [
  { id: 1, name: '1A', section: 'A', students: 28, classTeacher: 'Mr. Rajesh Kumar', roomNo: '101' },
  { id: 2, name: '1B', section: 'B', students: 30, classTeacher: 'Mrs. Priya Sharma', roomNo: '102' },
  { id: 3, name: '2A', section: 'A', students: 25, classTeacher: 'Mr. Sanjay Patel', roomNo: '103' },
  { id: 4, name: '2B', section: 'B', students: 27, classTeacher: 'Mrs. Meera Desai', roomNo: '104' },
  { id: 5, name: '3A', section: 'A', students: 32, classTeacher: 'Mr. Anil Singh', roomNo: '105' },
];

const Classes = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Classes
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          component={RouterLink} 
          to="/classes/add"
        >
          Add Class
        </Button>
      </Box>
      
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="classes table">
            <TableHead>
              <TableRow>
                <TableCell>Class</TableCell>
                <TableCell>Students</TableCell>
                <TableCell>Class Teacher</TableCell>
                <TableCell>Room No.</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {classesData.map((cls) => (
                <TableRow hover key={cls.id}>
                  <TableCell>
                    <Typography variant="body1" fontWeight="medium">
                      {cls.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={`${cls.students} students`} size="small" />
                  </TableCell>
                  <TableCell>{cls.classTeacher}</TableCell>
                  <TableCell>{cls.roomNo}</TableCell>
                  <TableCell>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      component={RouterLink} 
                      to={`/classes/${cls.id}`}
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

export default Classes; 