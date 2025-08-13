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
  Chip,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import SchoolIcon from '@mui/icons-material/School';
import ReceiptIcon from '@mui/icons-material/Receipt';
import AssessmentIcon from '@mui/icons-material/Assessment';

// Mock data
const classes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

const feesStructure = {
  '1': {
    tuitionFee: 25000,
    admissionFee: 5000,
    examFee: 2000,
    libraryFee: 1000,
    transportFee: 15000,
    computerFee: 3000,
    activityFee: 2000,
    totalFees: 53000
  },
  '9': {
    tuitionFee: 35000,
    admissionFee: 5000,
    examFee: 3000,
    libraryFee: 1500,
    transportFee: 16000,
    computerFee: 4000,
    activityFee: 2500,
    totalFees: 67000
  }
};

const recentPayments = [
  { id: 1, student: 'Rahul Sharma', class: '9A', amount: 35000, date: '05-06-2023', status: 'Paid' },
  { id: 2, student: 'Priya Patel', class: '10B', amount: 40000, date: '04-06-2023', status: 'Paid' },
  { id: 3, student: 'Amit Kumar', class: '8A', amount: 30000, date: '03-06-2023', status: 'Paid' },
  { id: 4, student: 'Sneha Singh', class: '11B', amount: 45000, date: '02-06-2023', status: 'Paid' },
  { id: 5, student: 'Vikram Mehta', class: '12A', amount: 45000, date: '01-06-2023', status: 'Paid' }
];

const pendingFees = [
  { id: 6, student: 'Neha Sharma', class: '9A', amount: 35000, dueDate: '15-06-2023' },
  { id: 7, student: 'Riya Gupta', class: '10B', amount: 40000, dueDate: '15-06-2023' },
  { id: 8, student: 'Sanjay Verma', class: '8A', amount: 30000, dueDate: '15-06-2023' }
];

const Fees = () => {
  const [selectedClass, setSelectedClass] = useState('9');
  
  const handleClassChange = (event) => {
    setSelectedClass(event.target.value);
  };

  const currentFeeStructure = feesStructure[selectedClass] || feesStructure['9'];

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Fee Management
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h5" component="h2">
                Fee Structure
              </Typography>
              <FormControl sx={{ minWidth: 120 }}>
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
            </Box>
            
            <TableContainer>
              <Table aria-label="fee structure table">
                <TableHead>
                  <TableRow>
                    <TableCell>Fee Type</TableCell>
                    <TableCell align="right">Amount (₹)</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>Tuition Fee</TableCell>
                    <TableCell align="right">{currentFeeStructure.tuitionFee.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Admission Fee</TableCell>
                    <TableCell align="right">{currentFeeStructure.admissionFee.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Examination Fee</TableCell>
                    <TableCell align="right">{currentFeeStructure.examFee.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Library Fee</TableCell>
                    <TableCell align="right">{currentFeeStructure.libraryFee.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Transport Fee</TableCell>
                    <TableCell align="right">{currentFeeStructure.transportFee.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Computer Lab Fee</TableCell>
                    <TableCell align="right">{currentFeeStructure.computerFee.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Activity Fee</TableCell>
                    <TableCell align="right">{currentFeeStructure.activityFee.toLocaleString()}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 'bold' }}>Total</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                      {currentFeeStructure.totalFees.toLocaleString()}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
            
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              <Button variant="outlined" sx={{ mr: 1 }}>
                Download Structure
              </Button>
              <Button variant="contained">
                Edit Structure
              </Button>
            </Box>
          </Paper>

          <Paper sx={{ p: 3, mb: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Recent Fee Payments
            </Typography>
            
            <TableContainer>
              <Table aria-label="recent payments table">
                <TableHead>
                  <TableRow>
                    <TableCell>Student</TableCell>
                    <TableCell>Class</TableCell>
                    <TableCell align="right">Amount (₹)</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Receipt</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentPayments.map((payment) => (
                    <TableRow key={payment.id} hover>
                      <TableCell>{payment.student}</TableCell>
                      <TableCell>{payment.class}</TableCell>
                      <TableCell align="right">{payment.amount.toLocaleString()}</TableCell>
                      <TableCell>{payment.date}</TableCell>
                      <TableCell>
                        <Chip 
                          label={payment.status} 
                          color="success" 
                          size="small" 
                        />
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="outlined" 
                          size="small"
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
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AssessmentIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6">Fee Summary</Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              <List disablePadding>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Total Students" />
                  <Typography variant="body1" fontWeight="medium">
                    450
                  </Typography>
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Fees Collected (This Month)" />
                  <Typography variant="body1" fontWeight="medium">
                    ₹15,75,000
                  </Typography>
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Pending Fees" />
                  <Typography variant="body1" fontWeight="medium" color="error.main">
                    ₹3,50,000
                  </Typography>
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Collection Rate" />
                  <Typography variant="body1" fontWeight="medium" color="success.main">
                    82%
                  </Typography>
                </ListItem>
              </List>
            </CardContent>
          </Card>

          <Paper sx={{ p: 3, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6">
                Pending Fees
              </Typography>
              <Button
                variant="contained"
                component={RouterLink}
                to="/fees/payment"
                startIcon={<AttachMoneyIcon />}
              >
                Collect Fees
              </Button>
            </Box>
            <Divider sx={{ mb: 2 }} />
            
            <List disablePadding>
              {pendingFees.map((fee) => (
                <ListItem key={fee.id} sx={{ py: 1, px: 0 }}>
                  <ListItemText 
                    primary={fee.student} 
                    secondary={`Class: ${fee.class} | Due: ${fee.dueDate}`}
                  />
                  <Typography variant="body1" fontWeight="medium" color="error.main">
                    ₹{fee.amount.toLocaleString()}
                  </Typography>
                </ListItem>
              ))}
            </List>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <SchoolIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Quick Actions</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            
            <Button
              variant="outlined"
              fullWidth
              component={RouterLink}
              to="/fees/payment"
              sx={{ mb: 2 }}
            >
              Record New Payment
            </Button>
            <Button
              variant="outlined"
              fullWidth
              sx={{ mb: 2 }}
            >
              Send Fee Reminders
            </Button>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<ReceiptIcon />}
            >
              Generate Fee Reports
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Fees; 