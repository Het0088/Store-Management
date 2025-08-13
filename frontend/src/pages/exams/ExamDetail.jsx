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
  Tab,
  Tabs,
  List,
  ListItem,
  ListItemText,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DownloadIcon from '@mui/icons-material/Download';

// Mock data
const examData = {
  id: 1,
  name: 'Mid-Term Examination',
  startDate: '15-08-2023',
  endDate: '20-08-2023',
  classes: ['9A', '9B', '10A', '10B'],
  status: 'Upcoming',
  schedule: [
    { date: '15-08-2023', day: 'Monday', subject: 'Mathematics', time: '9:00 AM - 12:00 PM' },
    { date: '16-08-2023', day: 'Tuesday', subject: 'Science', time: '9:00 AM - 12:00 PM' },
    { date: '17-08-2023', day: 'Wednesday', subject: 'English', time: '9:00 AM - 12:00 PM' },
    { date: '18-08-2023', day: 'Thursday', subject: 'Hindi', time: '9:00 AM - 12:00 PM' },
    { date: '19-08-2023', day: 'Friday', subject: 'Social Studies', time: '9:00 AM - 12:00 PM' }
  ],
  results: [
    { class: '9A', totalStudents: 40, appeared: 38, passed: 35, highestMarks: 98, averageMarks: 72 },
    { class: '9B', totalStudents: 42, appeared: 40, passed: 37, highestMarks: 95, averageMarks: 70 },
    { class: '10A', totalStudents: 38, appeared: 38, passed: 36, highestMarks: 99, averageMarks: 75 },
    { class: '10B', totalStudents: 40, appeared: 39, passed: 35, highestMarks: 97, averageMarks: 73 }
  ]
};

const ExamDetail = () => {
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
          to="/exams"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2 }}
        >
          Back to Examinations
        </Button>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1">
            {examData.name}
          </Typography>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            component={RouterLink}
            to={`/exams/edit/${id}`}
          >
            Edit
          </Button>
        </Box>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Box>
              <Typography variant="subtitle2">Exam Duration</Typography>
              <Typography variant="body1" gutterBottom>
                {examData.startDate} to {examData.endDate}
              </Typography>
              <Typography variant="subtitle2">Status</Typography>
              <Chip 
                label={examData.status} 
                color={examData.status === 'Upcoming' ? 'primary' : examData.status === 'Ongoing' ? 'warning' : 'success'} 
                sx={{ my: 1 }}
              />
              <Typography variant="subtitle2">Classes</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.5 }}>
                {examData.classes.map((cls, index) => (
                  <Chip key={index} label={cls} />
                ))}
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center', p: 2, border: '1px dashed', borderColor: 'divider', borderRadius: 1 }}>
              <Typography variant="h6" gutterBottom>
                Exam Documents
              </Typography>
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                sx={{ m: 1 }}
              >
                Download Schedule
              </Button>
              <Button
                variant="outlined"
                startIcon={<DownloadIcon />}
                sx={{ m: 1 }}
              >
                Download Guidelines
              </Button>
              {examData.status === 'Completed' && (
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  sx={{ m: 1 }}
                >
                  Download Results
                </Button>
              )}
            </Box>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Schedule" />
          <Tab label="Results" disabled={examData.status !== 'Completed'} />
        </Tabs>
        
        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <TableContainer>
              <Table aria-label="exam schedule table">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Day</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Time</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {examData.schedule.map((item, index) => (
                    <TableRow key={index} hover>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>{item.day}</TableCell>
                      <TableCell>{item.subject}</TableCell>
                      <TableCell>{item.time}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          
          {tabValue === 1 && (
            <TableContainer>
              <Table aria-label="exam results table">
                <TableHead>
                  <TableRow>
                    <TableCell>Class</TableCell>
                    <TableCell>Total Students</TableCell>
                    <TableCell>Appeared</TableCell>
                    <TableCell>Passed</TableCell>
                    <TableCell>Pass %</TableCell>
                    <TableCell>Highest Marks</TableCell>
                    <TableCell>Average Marks</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {examData.results.map((result, index) => (
                    <TableRow key={index} hover>
                      <TableCell>{result.class}</TableCell>
                      <TableCell>{result.totalStudents}</TableCell>
                      <TableCell>{result.appeared}</TableCell>
                      <TableCell>{result.passed}</TableCell>
                      <TableCell>
                        {Math.round((result.passed / result.appeared) * 100)}%
                      </TableCell>
                      <TableCell>{result.highestMarks}</TableCell>
                      <TableCell>{result.averageMarks}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default ExamDetail; 