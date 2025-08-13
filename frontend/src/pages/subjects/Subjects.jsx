import React from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Container, 
  Button, 
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Divider
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import PersonIcon from '@mui/icons-material/Person';
import ClassIcon from '@mui/icons-material/Class';

// Mock data for display
const subjectsData = [
  { id: 1, name: 'Mathematics', teachers: 3, classes: ['9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B'], code: 'MATH' },
  { id: 2, name: 'Science', teachers: 4, classes: ['9A', '9B', '10A', '10B'], code: 'SCI' },
  { id: 3, name: 'Physics', teachers: 2, classes: ['11A', '11B', '12A', '12B'], code: 'PHY' },
  { id: 4, name: 'Chemistry', teachers: 2, classes: ['11A', '11B', '12A', '12B'], code: 'CHEM' },
  { id: 5, name: 'Biology', teachers: 2, classes: ['11A', '11B', '12A', '12B'], code: 'BIO' },
  { id: 6, name: 'English', teachers: 5, classes: ['9A', '9B', '10A', '10B', '11A', '11B', '12A', '12B'], code: 'ENG' },
  { id: 7, name: 'Hindi', teachers: 3, classes: ['9A', '9B', '10A', '10B', '11A', '11B'], code: 'HIN' },
  { id: 8, name: 'Social Studies', teachers: 3, classes: ['9A', '9B', '10A', '10B'], code: 'SOC' },
  { id: 9, name: 'Computer Science', teachers: 2, classes: ['11A', '11B', '12A', '12B'], code: 'CS' }
];

const Subjects = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4" component="h1">
          Subjects
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />} 
          component={RouterLink} 
          to="/subjects/add"
        >
          Add Subject
        </Button>
      </Box>
      
      <Grid container spacing={3}>
        {subjectsData.map((subject) => (
          <Grid item xs={12} sm={6} md={4} key={subject.id}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                  <Typography variant="h6" component="h2">
                    {subject.name}
                  </Typography>
                  <Chip label={subject.code} size="small" color="primary" />
                </Box>
                
                <Divider sx={{ my: 1.5 }} />
                
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                  <PersonIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {subject.teachers} Teachers
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                  <ClassIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    {subject.classes.length} Classes
                  </Typography>
                </Box>
                
                <Typography variant="subtitle2" gutterBottom>
                  Classes:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {subject.classes.map((cls, index) => (
                    <Chip key={index} label={cls} size="small" variant="outlined" />
                  ))}
                </Box>
              </CardContent>
              <CardActions>
                <Button 
                  size="small" 
                  component={RouterLink} 
                  to={`/subjects/${subject.id}`}
                >
                  View Details
                </Button>
                <Button size="small" color="primary">
                  Edit
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Subjects; 