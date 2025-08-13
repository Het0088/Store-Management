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
  ListItemAvatar,
  Avatar,
  Card,
  CardContent
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ClassIcon from '@mui/icons-material/Class';
import MenuBookIcon from '@mui/icons-material/MenuBook';

// Mock data
const classData = {
  id: 1,
  name: '1A',
  section: 'A',
  students: 28,
  classTeacher: 'Mr. Rajesh Kumar',
  roomNo: '101',
  subjects: [
    { name: 'Mathematics', teacher: 'Mr. Rajesh Kumar' },
    { name: 'Science', teacher: 'Mrs. Priya Sharma' },
    { name: 'English', teacher: 'Mr. Sanjay Patel' },
    { name: 'Hindi', teacher: 'Mrs. Meera Desai' },
    { name: 'Social Studies', teacher: 'Mr. Anil Singh' }
  ],
  timetable: {
    Monday: ['Mathematics', 'English', 'Science', 'Hindi', 'Physical Education'],
    Tuesday: ['Science', 'Mathematics', 'English', 'Social Studies', 'Arts'],
    Wednesday: ['Hindi', 'Science', 'Mathematics', 'English', 'Computer'],
    Thursday: ['English', 'Social Studies', 'Mathematics', 'Science', 'Hindi'],
    Friday: ['Mathematics', 'Hindi', 'Science', 'English', 'Social Studies']
  },
  students: [
    { id: 1, name: 'Rahul Sharma', rollNo: '101' },
    { id: 2, name: 'Priya Patel', rollNo: '102' },
    { id: 3, name: 'Amit Kumar', rollNo: '103' },
    { id: 4, name: 'Sneha Singh', rollNo: '104' },
    { id: 5, name: 'Vikram Mehta', rollNo: '105' }
  ],
  upcoming: [
    { type: 'Exam', title: 'Mathematics Mid-Term', date: '15-06-2023' },
    { type: 'Assignment', title: 'Science Project Submission', date: '20-06-2023' },
    { type: 'Event', title: 'Class Picnic', date: '25-06-2023' }
  ]
};

const ClassDetail = () => {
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
          to="/classes"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2 }}
        >
          Back to Classes
        </Button>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1">
            Class {classData.name}
          </Typography>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            component={RouterLink}
            to={`/classes/edit/${id}`}
          >
            Edit
          </Button>
        </Box>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <ClassIcon sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
              <Box>
                <Typography variant="h5">Class {classData.name}</Typography>
                <Typography variant="body2" color="textSecondary">Section {classData.section}</Typography>
              </Box>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2">Class Teacher</Typography>
            <Typography variant="body1" gutterBottom>{classData.classTeacher}</Typography>
            <Typography variant="subtitle2">Room Number</Typography>
            <Typography variant="body1" gutterBottom>{classData.roomNo}</Typography>
            <Typography variant="subtitle2">Number of Students</Typography>
            <Typography variant="body1" gutterBottom>{classData.students.length}</Typography>
          </Grid>
          
          <Grid item xs={12} md={8}>
            <Typography variant="h6" gutterBottom>Upcoming Activities</Typography>
            <List>
              {classData.upcoming.map((item, index) => (
                <ListItem key={index} sx={{ backgroundColor: '#f5f5f5', mb: 1, borderRadius: 1 }}>
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: item.type === 'Exam' ? 'error.light' : item.type === 'Assignment' ? 'warning.light' : 'success.light' }}>
                      {item.type === 'Exam' ? <AssignmentIcon /> : item.type === 'Assignment' ? <MenuBookIcon /> : <EventIcon />}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary={item.title}
                    secondary={`${item.type} | ${item.date}`}
                  />
                </ListItem>
              ))}
            </List>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Students" />
          <Tab label="Subjects" />
          <Tab label="Timetable" />
        </Tabs>
        
        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <List>
              {classData.students.map((student) => (
                <ListItem 
                  key={student.id}
                  button
                  component={RouterLink}
                  to={`/students/${student.id}`}
                >
                  <ListItemAvatar>
                    <Avatar>
                      <PersonIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary={student.name}
                    secondary={`Roll No: ${student.rollNo}`}
                  />
                </ListItem>
              ))}
            </List>
          )}
          
          {tabValue === 1 && (
            <List>
              {classData.subjects.map((subject, index) => (
                <ListItem key={index}>
                  <ListItemAvatar>
                    <Avatar>
                      <MenuBookIcon />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText 
                    primary={subject.name}
                    secondary={`Teacher: ${subject.teacher}`}
                  />
                </ListItem>
              ))}
            </List>
          )}
          
          {tabValue === 2 && (
            <Grid container spacing={2}>
              {Object.entries(classData.timetable).map(([day, periods]) => (
                <Grid item xs={12} sm={6} md={4} key={day}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" gutterBottom>{day}</Typography>
                      <List dense>
                        {periods.map((subject, index) => (
                          <ListItem key={index} disablePadding>
                            <ListItemText 
                              primary={subject}
                              secondary={`Period ${index + 1}`}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default ClassDetail;