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
  Checkbox,
  Chip,
  Divider,
  Stack,
  Card,
  CardContent
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import SaveIcon from '@mui/icons-material/Save';
import DateRangeIcon from '@mui/icons-material/DateRange';
import PieChartIcon from '@mui/icons-material/PieChart';

// Mock data
const classes = ['1A', '1B', '2A', '2B', '3A', '3B', '4A', '4B', '5A', '5B'];
const students = [
  { id: 1, name: 'Rahul Sharma', rollNo: '101', present: true },
  { id: 2, name: 'Priya Patel', rollNo: '102', present: true },
  { id: 3, name: 'Amit Kumar', rollNo: '103', present: false },
  { id: 4, name: 'Sneha Singh', rollNo: '104', present: true },
  { id: 5, name: 'Vikram Mehta', rollNo: '105', present: true },
  { id: 6, name: 'Riya Gupta', rollNo: '106', present: true },
  { id: 7, name: 'Sanjay Verma', rollNo: '107', present: false },
  { id: 8, name: 'Neha Sharma', rollNo: '108', present: true },
];

const attendanceSummary = {
  totalStudents: 28,
  presentToday: 24,
  absentToday: 4,
  monthlyAvg: '92%',
  recentAbsences: [
    { id: 3, name: 'Amit Kumar', days: 3 },
    { id: 7, name: 'Sanjay Verma', days: 2 },
  ]
};

const Attendance = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [studentsData, setStudentsData] = useState(students);

  const handleClassChange = (event) => {
    setSelectedClass(event.target.value);
  };

  const handleDateChange = (newDate) => {
    setSelectedDate(newDate);
  };

  const handleAttendanceChange = (studentId) => {
    setStudentsData(
      studentsData.map((student) =>
        student.id === studentId ? { ...student, present: !student.present } : student
      )
    );
  };

  const handleSave = () => {
    // Here you would normally send the data to your API
    console.log('Saving attendance for class', selectedClass, 'on date', selectedDate);
    console.log('Attendance data:', studentsData);
    alert('Attendance saved successfully!');
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Attendance Management
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h6" gutterBottom>
              Mark Attendance
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id="class-select-label">Class</InputLabel>
                  <Select
                    labelId="class-select-label"
                    id="class-select"
                    value={selectedClass}
                    label="Class"
                    onChange={handleClassChange}
                  >
                    <MenuItem value=""><em>Select Class</em></MenuItem>
                    {classes.map((cls) => (
                      <MenuItem key={cls} value={cls}>{cls}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Date"
                    value={selectedDate}
                    onChange={handleDateChange}
                    renderInput={(params) => <FormControl fullWidth>{params.input}</FormControl>}
                  />
                </LocalizationProvider>
              </Grid>
            </Grid>
            
            {selectedClass && (
              <>
                <TableContainer>
                  <Table sx={{ minWidth: 650 }} aria-label="attendance table">
                    <TableHead>
                      <TableRow>
                        <TableCell>Roll No.</TableCell>
                        <TableCell>Name</TableCell>
                        <TableCell align="center">Present</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {studentsData.map((student) => (
                        <TableRow key={student.id} hover>
                          <TableCell>{student.rollNo}</TableCell>
                          <TableCell>{student.name}</TableCell>
                          <TableCell align="center">
                            <Checkbox
                              checked={student.present}
                              onChange={() => handleAttendanceChange(student.id)}
                              inputProps={{ 'aria-label': 'controlled' }}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
                
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSave}
                  >
                    Save Attendance
                  </Button>
                </Box>
              </>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <DateRangeIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Today's Summary</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Total Students:</Typography>
                  <Typography variant="body1" fontWeight="medium">
                    {attendanceSummary.totalStudents}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Present:</Typography>
                  <Chip 
                    label={attendanceSummary.presentToday} 
                    color="success" 
                    size="small" 
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Absent:</Typography>
                  <Chip 
                    label={attendanceSummary.absentToday} 
                    color="error" 
                    size="small" 
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2">Attendance Rate:</Typography>
                  <Typography variant="body1" fontWeight="medium" color="primary">
                    {attendanceSummary.monthlyAvg}
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <PieChartIcon sx={{ mr: 1, color: 'warning.main' }} />
                <Typography variant="h6">Recent Absences</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              {attendanceSummary.recentAbsences.length > 0 ? (
                <Stack spacing={1.5}>
                  {attendanceSummary.recentAbsences.map((student) => (
                    <Box key={student.id} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Typography variant="body2">{student.name}</Typography>
                      <Chip 
                        label={`${student.days} days`} 
                        color="warning" 
                        size="small" 
                      />
                    </Box>
                  ))}
                </Stack>
              ) : (
                <Typography variant="body2" color="text.secondary">
                  No recent absences.
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Attendance; 