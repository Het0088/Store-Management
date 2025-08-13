import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Container,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  RadioGroup,
  Radio,
  FormControlLabel,
  FormLabel,
  Divider,
  Alert,
  List,
  ListItem,
  ListItemText,
  Chip
} from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import ReceiptIcon from '@mui/icons-material/Receipt';

// Mock data
const students = [
  { id: 1, name: 'Rahul Sharma', class: '9A', admissionNo: '20210901' },
  { id: 2, name: 'Priya Patel', class: '10B', admissionNo: '20201002' },
  { id: 3, name: 'Amit Kumar', class: '8A', admissionNo: '20220803' },
  { id: 4, name: 'Sneha Singh', class: '11B', admissionNo: '20191104' },
  { id: 5, name: 'Vikram Mehta', class: '12A', admissionNo: '20181205' },
  { id: 6, name: 'Neha Sharma', class: '9A', admissionNo: '20210906' },
  { id: 7, name: 'Riya Gupta', class: '10B', admissionNo: '20201007' },
  { id: 8, name: 'Sanjay Verma', class: '8A', admissionNo: '20220808' }
];

const feeTypes = [
  { id: 1, name: 'Tuition Fee', amount: 35000 },
  { id: 2, name: 'Transportation Fee', amount: 16000 },
  { id: 3, name: 'Exam Fee', amount: 3000 },
  { id: 4, name: 'Computer Fee', amount: 4000 },
  { id: 5, name: 'Activity Fee', amount: 2500 }
];

const paymentMethods = ['Cash', 'Check', 'Online Transfer', 'Credit/Debit Card'];

const FeePayment = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentId: '',
    feeTypeId: 1,
    amount: '',
    paymentDate: new Date(),
    paymentMethod: 'Cash',
    referenceNo: '',
    remarks: ''
  });

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear the error for this field when the user makes a change
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }

    // If student is selected, update the selectedStudent
    if (name === 'studentId') {
      const student = students.find(s => s.id === parseInt(value));
      setSelectedStudent(student || null);
    }
  };

  const handleDateChange = (date) => {
    setFormData({
      ...formData,
      paymentDate: date,
    });
    if (errors.paymentDate) {
      setErrors({
        ...errors,
        paymentDate: '',
      });
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.studentId) newErrors.studentId = 'Student is required';
    if (!formData.feeTypeId) newErrors.feeTypeId = 'Fee type is required';
    if (!formData.amount || formData.amount <= 0) newErrors.amount = 'Valid amount is required';
    if (!formData.paymentDate) newErrors.paymentDate = 'Payment date is required';
    if (!formData.paymentMethod) newErrors.paymentMethod = 'Payment method is required';
    
    if (formData.paymentMethod !== 'Cash' && !formData.referenceNo) {
      newErrors.referenceNo = 'Reference number is required for non-cash payments';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitSuccess(false);
    
    if (validate()) {
      // Here you would normally send the data to your API
      console.log('Form data submitted:', formData);
      
      // Simulate successful submission
      setSubmitSuccess(true);
      
      // Redirect to the fees page after a short delay
      setTimeout(() => {
        navigate('/fees');
      }, 2000);
    }
  };

  // Get selected fee type
  const selectedFeeType = feeTypes.find(fee => fee.id === parseInt(formData.feeTypeId)) || null;

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Button
          component={RouterLink}
          to="/fees"
          startIcon={<ArrowBackIcon />}
          sx={{ mb: 2 }}
        >
          Back to Fee Management
        </Button>
        
        <Typography variant="h4" component="h1" gutterBottom>
          Record Fee Payment
        </Typography>
      </Box>

      {submitError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {submitError}
        </Alert>
      )}

      {submitSuccess && (
        <Alert severity="success" sx={{ mb: 2 }}>
          Payment recorded successfully! Redirecting...
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Payment Details
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <FormControl fullWidth required error={!!errors.studentId}>
                  <InputLabel id="student-select-label">Select Student</InputLabel>
                  <Select
                    labelId="student-select-label"
                    id="student-select"
                    name="studentId"
                    value={formData.studentId}
                    onChange={handleChange}
                    label="Select Student"
                  >
                    <MenuItem value=""><em>Select a student</em></MenuItem>
                    {students.map((student) => (
                      <MenuItem key={student.id} value={student.id}>
                        {student.name} - {student.class} (Adm. No: {student.admissionNo})
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.studentId && <FormHelperText>{errors.studentId}</FormHelperText>}
                </FormControl>
              </Grid>

              {selectedStudent && (
                <Grid item xs={12}>
                  <Paper variant="outlined" sx={{ p: 2, bgcolor: 'background.default' }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Student Information
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={4}>
                        <Typography variant="body2" color="text.secondary">Name</Typography>
                        <Typography variant="body1">{selectedStudent.name}</Typography>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Typography variant="body2" color="text.secondary">Class</Typography>
                        <Typography variant="body1">{selectedStudent.class}</Typography>
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <Typography variant="body2" color="text.secondary">Admission No.</Typography>
                        <Typography variant="body1">{selectedStudent.admissionNo}</Typography>
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              )}

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required error={!!errors.feeTypeId}>
                  <InputLabel id="fee-type-select-label">Fee Type</InputLabel>
                  <Select
                    labelId="fee-type-select-label"
                    id="fee-type-select"
                    name="feeTypeId"
                    value={formData.feeTypeId}
                    onChange={handleChange}
                    label="Fee Type"
                  >
                    {feeTypes.map((fee) => (
                      <MenuItem key={fee.id} value={fee.id}>
                        {fee.name} (₹{fee.amount.toLocaleString()})
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.feeTypeId && <FormHelperText>{errors.feeTypeId}</FormHelperText>}
                </FormControl>
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  required
                  label="Amount (₹)"
                  name="amount"
                  type="number"
                  value={formData.amount || (selectedFeeType ? selectedFeeType.amount : '')}
                  onChange={handleChange}
                  error={!!errors.amount}
                  helperText={errors.amount}
                  InputProps={{
                    startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>,
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DatePicker
                    label="Payment Date *"
                    value={formData.paymentDate}
                    onChange={handleDateChange}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        fullWidth
                        required
                        error={!!errors.paymentDate}
                        helperText={errors.paymentDate}
                      />
                    )}
                  />
                </LocalizationProvider>
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl component="fieldset" required error={!!errors.paymentMethod}>
                  <FormLabel component="legend">Payment Method</FormLabel>
                  <RadioGroup
                    row
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                  >
                    {paymentMethods.map((method) => (
                      <FormControlLabel
                        key={method}
                        value={method}
                        control={<Radio />}
                        label={method}
                      />
                    ))}
                  </RadioGroup>
                  {errors.paymentMethod && <FormHelperText>{errors.paymentMethod}</FormHelperText>}
                </FormControl>
              </Grid>

              {formData.paymentMethod !== 'Cash' && (
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    required
                    label="Reference Number"
                    name="referenceNo"
                    value={formData.referenceNo}
                    onChange={handleChange}
                    error={!!errors.referenceNo}
                    helperText={errors.referenceNo || 'Check number / Transaction ID / Card authorization code'}
                  />
                </Grid>
              )}

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Remarks"
                  name="remarks"
                  multiline
                  rows={2}
                  value={formData.remarks}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
              <Button
                type="button"
                variant="outlined"
                sx={{ mr: 1 }}
                component={RouterLink}
                to="/fees"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
              >
                Save Payment
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <ReceiptIcon sx={{ mr: 1, color: 'primary.main' }} />
              <Typography variant="h6">Payment Summary</Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />

            {selectedStudent ? (
              <List disablePadding>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Student" />
                  <Typography variant="body1">
                    {selectedStudent.name}
                  </Typography>
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Class" />
                  <Typography variant="body1">
                    {selectedStudent.class}
                  </Typography>
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Fee Type" />
                  <Typography variant="body1">
                    {selectedFeeType ? selectedFeeType.name : '-'}
                  </Typography>
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Amount" />
                  <Typography variant="body1" fontWeight="bold">
                    ₹{formData.amount ? parseInt(formData.amount).toLocaleString() : (selectedFeeType ? selectedFeeType.amount.toLocaleString() : '0')}
                  </Typography>
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Payment Method" />
                  <Chip label={formData.paymentMethod} size="small" color="primary" />
                </ListItem>
                <ListItem sx={{ py: 1, px: 0 }}>
                  <ListItemText primary="Payment Date" />
                  <Typography variant="body1">
                    {formData.paymentDate ? formData.paymentDate.toLocaleDateString() : new Date().toLocaleDateString()}
                  </Typography>
                </ListItem>
              </List>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                Select a student to see payment summary
              </Typography>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default FeePayment; 