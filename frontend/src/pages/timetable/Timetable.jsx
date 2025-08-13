import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Container, 
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Divider
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import PrintIcon from '@mui/icons-material/Print';
import DownloadIcon from '@mui/icons-material/Download';

// Mock data
const classes = ['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B', '5A', '5B', '6A', '6B', '7A', '7B', '8A', '8B', '9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B'];

const timetableData = {
  '9A': {
    Monday: [
      { period: 1, subject: 'Mathematics', teacher: 'Mr. Rajesh Kumar', time: '8:00 AM - 8:45 AM' },
      { period: 2, subject: 'English', teacher: 'Mrs. Priya Sharma', time: '8:45 AM - 9:30 AM' },
      { period: 3, subject: 'Science', teacher: 'Mr. Sanjay Patel', time: '9:30 AM - 10:15 AM' },
      { period: 4, subject: 'Break', teacher: '-', time: '10:15 AM - 10:30 AM' },
      { period: 5, subject: 'Hindi', teacher: 'Mrs. Meera Desai', time: '10:30 AM - 11:15 AM' },
      { period: 6, subject: 'Social Studies', teacher: 'Mr. Anil Singh', time: '11:15 AM - 12:00 PM' },
      { period: 7, subject: 'Physical Education', teacher: 'Mr. Vikram Mehta', time: '12:00 PM - 12:45 PM' }
    ],
    Tuesday: [
      { period: 1, subject: 'Science', teacher: 'Mr. Sanjay Patel', time: '8:00 AM - 8:45 AM' },
      { period: 2, subject: 'Mathematics', teacher: 'Mr. Rajesh Kumar', time: '8:45 AM - 9:30 AM' },
      { period: 3, subject: 'English', teacher: 'Mrs. Priya Sharma', time: '9:30 AM - 10:15 AM' },
      { period: 4, subject: 'Break', teacher: '-', time: '10:15 AM - 10:30 AM' },
      { period: 5, subject: 'Social Studies', teacher: 'Mr. Anil Singh', time: '10:30 AM - 11:15 AM' },
      { period: 6, subject: 'Hindi', teacher: 'Mrs. Meera Desai', time: '11:15 AM - 12:00 PM' },
      { period: 7, subject: 'Arts', teacher: 'Mrs. Riya Gupta', time: '12:00 PM - 12:45 PM' }
    ],
    Wednesday: [
      { period: 1, subject: 'Hindi', teacher: 'Mrs. Meera Desai', time: '8:00 AM - 8:45 AM' },
      { period: 2, subject: 'Science', teacher: 'Mr. Sanjay Patel', time: '8:45 AM - 9:30 AM' },
      { period: 3, subject: 'Mathematics', teacher: 'Mr. Rajesh Kumar', time: '9:30 AM - 10:15 AM' },
      { period: 4, subject: 'Break', teacher: '-', time: '10:15 AM - 10:30 AM' },
      { period: 5, subject: 'English', teacher: 'Mrs. Priya Sharma', time: '10:30 AM - 11:15 AM' },
      { period: 6, subject: 'Computer', teacher: 'Mr. Amit Verma', time: '11:15 AM - 12:00 PM' },
      { period: 7, subject: 'Library', teacher: 'Mrs. Neha Sharma', time: '12:00 PM - 12:45 PM' }
    ],
    Thursday: [
      { period: 1, subject: 'English', teacher: 'Mrs. Priya Sharma', time: '8:00 AM - 8:45 AM' },
      { period: 2, subject: 'Social Studies', teacher: 'Mr. Anil Singh', time: '8:45 AM - 9:30 AM' },
      { period: 3, subject: 'Mathematics', teacher: 'Mr. Rajesh Kumar', time: '9:30 AM - 10:15 AM' },
      { period: 4, subject: 'Break', teacher: '-', time: '10:15 AM - 10:30 AM' },
      { period: 5, subject: 'Science', teacher: 'Mr. Sanjay Patel', time: '10:30 AM - 11:15 AM' },
      { period: 6, subject: 'Hindi', teacher: 'Mrs. Meera Desai', time: '11:15 AM - 12:00 PM' },
      { period: 7, subject: 'Value Education', teacher: 'Mr. Suresh Jain', time: '12:00 PM - 12:45 PM' }
    ],
    Friday: [
      { period: 1, subject: 'Mathematics', teacher: 'Mr. Rajesh Kumar', time: '8:00 AM - 8:45 AM' },
      { period: 2, subject: 'Hindi', teacher: 'Mrs. Meera Desai', time: '8:45 AM - 9:30 AM' },
      { period: 3, subject: 'Science', teacher: 'Mr. Sanjay Patel', time: '9:30 AM - 10:15 AM' },
      { period: 4, subject: 'Break', teacher: '-', time: '10:15 AM - 10:30 AM' },
      { period: 5, subject: 'English', teacher: 'Mrs. Priya Sharma', time: '10:30 AM - 11:15 AM' },
      { period: 6, subject: 'Social Studies', teacher: 'Mr. Anil Singh', time: '11:15 AM - 12:00 PM' },
      { period: 7, subject: 'GK & Current Affairs', teacher: 'Mrs. Sunita Rao', time: '12:00 PM - 12:45 PM' }
    ]
  }
};

const Timetable = () => {
  const [selectedClass, setSelectedClass] = useState('9A');
  
  const handleClassChange = (event) => {
    setSelectedClass(event.target.value);
  };

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const currentTimetable = timetableData[selectedClass] || timetableData['9A'];

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Class Timetable
        </Typography>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} sm={6} md={4}>
            <FormControl fullWidth>
              <InputLabel id="class-select-label">Class</InputLabel>
              <Select
                labelId="class-select-label"
                id="class-select"
                value={selectedClass}
                label="Class"
                onChange={handleClassChange}
              >
                {classes.map((cls) => (
                  <MenuItem key={cls} value={cls}>{cls}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6} md={8} sx={{ display: 'flex', justifyContent: { xs: 'flex-start', md: 'flex-end' }, gap: 1 }}>
            <Button
              variant="outlined"
              startIcon={<EditIcon />}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              startIcon={<PrintIcon />}
            >
              Print
            </Button>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
            >
              Download PDF
            </Button>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />
        
        <TableContainer>
          <Table aria-label="timetable">
            <TableHead>
              <TableRow>
                <TableCell width="15%">Time / Day</TableCell>
                {days.map((day) => (
                  <TableCell key={day} align="center" width="17%">{day}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {Array.from({ length: 7 }, (_, periodIndex) => (
                <TableRow key={periodIndex} hover>
                  <TableCell sx={{ fontWeight: 'medium' }}>
                    {periodIndex === 3 ? 'Break' : `Period ${periodIndex + 1}`}
                    <Typography variant="caption" display="block" color="text.secondary">
                      {currentTimetable['Monday'][periodIndex].time}
                    </Typography>
                  </TableCell>
                  {days.map((day) => {
                    const period = currentTimetable[day][periodIndex];
                    return (
                      <TableCell key={day} align="center">
                        {period.subject}
                        {period.subject !== 'Break' && (
                          <Typography variant="caption" display="block" color="text.secondary">
                            {period.teacher}
                          </Typography>
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default Timetable; 