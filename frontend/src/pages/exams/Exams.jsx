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
const examsData = [
  { id: 1, name: 'Mid-Term Examination', startDate: '15-08-2023', endDate: '20-08-2023', classes: ['9A', '9B', '10A', '10B'], status: 'Upcoming' },
  { id: 2, name: 'First Unit Test', startDate: '10-07-2023', endDate: '12-07-2023', classes: ['9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B'], status: 'Completed' },
  { id: 3, name: 'Half-Yearly Examination', startDate: '15-10-2023', endDate: '25-10-2023', classes: ['9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B'], status: 'Upcoming' },
  { id: 4, name: 'Second Unit Test', startDate: '05-12-2023', endDate: '07-12-2023', classes: ['9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B'], status: 'Upcoming' },
  { id: 5, name: 'Annual Examination', startDate: '01-03-2024', endDate: '15-03-2024', classes: ['9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B'], status: 'Upcoming' }
];

const Exams = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Examinations
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          component={RouterLink} 
          to="/exams/add"
        >
          Add Exam
        </Button>
      </Box>
      
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="exams table">
            <TableHead>
              <TableRow>
                <TableCell>Exam Name</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Classes</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {examsData.map((exam) => (
                <TableRow hover key={exam.id}>
                  <TableCell>
                    <Typography variant="body1" fontWeight="medium">
                      {exam.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    {exam.startDate} to {exam.endDate}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {exam.classes.length > 3 ? (
                        <>
                          <Chip label={exam.classes[0]} size="small" />
                          <Chip label={exam.classes[1]} size="small" />
                          <Chip label={`+${exam.classes.length - 2} more`} size="small" variant="outlined" />
                        </>
                      ) : (
                        exam.classes.map((cls, index) => (
                          <Chip key={index} label={cls} size="small" />
                        ))
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={exam.status} 
                      color={exam.status === 'Upcoming' ? 'primary' : exam.status === 'Ongoing' ? 'warning' : 'success'} 
                      size="small" 
                    />
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      component={RouterLink} 
                      to={`/exams/${exam.id}`}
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

export default Exams; 