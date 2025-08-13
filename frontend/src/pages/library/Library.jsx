import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  Paper, 
  Container, 
  TextField,
  InputAdornment,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tab,
  Tabs
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import AddIcon from '@mui/icons-material/Add';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';
import PersonIcon from '@mui/icons-material/Person';
import BookmarkIcon from '@mui/icons-material/Bookmark';

// Mock data
const books = [
  { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Fiction', publisher: 'J. B. Lippincott & Co.', copies: 5, available: 3, isbn: '9780446310789' },
  { id: 2, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', publisher: 'Charles Scribner\'s Sons', copies: 3, available: 2, isbn: '9780743273565' },
  { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Fiction', publisher: 'T. Egerton', copies: 4, available: 4, isbn: '9780141439518' },
  { id: 4, title: 'The Hobbit', author: 'J.R.R. Tolkien', category: 'Fantasy', publisher: 'George Allen & Unwin', copies: 6, available: 5, isbn: '9780547928227' },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Fiction', publisher: 'Little, Brown and Company', copies: 3, available: 0, isbn: '9780316769488' },
  { id: 6, title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', publisher: 'Bantam Books', copies: 2, available: 1, isbn: '9780553380163' }
];

const issuedBooks = [
  { id: 1, bookId: 1, title: 'To Kill a Mockingbird', student: 'Rahul Sharma', class: '9A', issueDate: '01-06-2023', dueDate: '15-06-2023', status: 'Issued' },
  { id: 2, bookId: 2, title: 'The Great Gatsby', student: 'Priya Patel', class: '10B', issueDate: '03-06-2023', dueDate: '17-06-2023', status: 'Issued' },
  { id: 3, bookId: 5, title: 'The Catcher in the Rye', student: 'Amit Kumar', class: '8A', issueDate: '25-05-2023', dueDate: '08-06-2023', status: 'Overdue' },
  { id: 4, bookId: 5, title: 'The Catcher in the Rye', student: 'Sneha Singh', class: '11B', issueDate: '25-05-2023', dueDate: '08-06-2023', status: 'Overdue' },
  { id: 5, bookId: 5, title: 'The Catcher in the Rye', student: 'Vikram Mehta', class: '12A', issueDate: '24-05-2023', dueDate: '07-06-2023', status: 'Overdue' }
];

const Library = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tabValue, setTabValue] = useState(0);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Filter books based on search query
  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.isbn.includes(searchQuery)
  );

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Library
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <TextField
            placeholder="Search by title, author, category or ISBN"
            variant="outlined"
            fullWidth
            sx={{ maxWidth: 500 }}
            value={searchQuery}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <Button
            variant="contained"
            startIcon={<AddIcon />}
          >
            Add Book
          </Button>
        </Box>
      </Box>

      <Paper sx={{ width: '100%', mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tab label="Books Catalog" icon={<MenuBookIcon />} iconPosition="start" />
          <Tab label="Issued Books" icon={<LocalLibraryIcon />} iconPosition="start" />
        </Tabs>
        
        <Box sx={{ p: 3 }}>
          {tabValue === 0 && (
            <>
              <Grid container spacing={3}>
                {filteredBooks.map(book => (
                  <Grid item xs={12} sm={6} md={4} key={book.id}>
                    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                          <Typography variant="h6" component="h2" gutterBottom>
                            {book.title}
                          </Typography>
                          <Chip 
                            label={book.category} 
                            size="small" 
                            color="primary" 
                            variant="outlined" 
                          />
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                          <PersonIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />
                          <Typography variant="body2" color="text.secondary">
                            {book.author}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Publisher: {book.publisher}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          ISBN: {book.isbn}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                          <Typography variant="body1">
                            Copies: {book.copies}
                          </Typography>
                          <Chip 
                            label={book.available > 0 ? `${book.available} Available` : 'Not Available'} 
                            color={book.available > 0 ? 'success' : 'error'} 
                            size="small" 
                          />
                        </Box>
                      </CardContent>
                      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                        <Button 
                          size="small"
                          startIcon={<BookmarkIcon />}
                          disabled={book.available === 0}
                        >
                          Issue Book
                        </Button>
                        <Button size="small" color="primary">
                          View Details
                        </Button>
                      </CardActions>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {filteredBooks.length === 0 && (
                <Box sx={{ textAlign: 'center', py: 3 }}>
                  <Typography variant="body1" color="text.secondary">
                    No books found matching your search.
                  </Typography>
                </Box>
              )}
            </>
          )}
          
          {tabValue === 1 && (
            <TableContainer>
              <Table aria-label="issued books table">
                <TableHead>
                  <TableRow>
                    <TableCell>Book Title</TableCell>
                    <TableCell>Issued To</TableCell>
                    <TableCell>Class</TableCell>
                    <TableCell>Issue Date</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {issuedBooks.map((issue) => (
                    <TableRow key={issue.id} hover>
                      <TableCell>{issue.title}</TableCell>
                      <TableCell>{issue.student}</TableCell>
                      <TableCell>{issue.class}</TableCell>
                      <TableCell>{issue.issueDate}</TableCell>
                      <TableCell>{issue.dueDate}</TableCell>
                      <TableCell>
                        <Chip 
                          label={issue.status} 
                          color={issue.status === 'Issued' ? 'primary' : 'error'} 
                          size="small" 
                        />
                      </TableCell>
                      <TableCell>
                        <Button 
                          variant="outlined" 
                          size="small"
                        >
                          Return
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Library Statistics
        </Typography>
        <Divider sx={{ mb: 3 }} />
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="primary.main">
                {books.length}
              </Typography>
              <Typography variant="body1">
                Total Books
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="primary.main">
                {books.reduce((sum, book) => sum + book.copies, 0)}
              </Typography>
              <Typography variant="body1">
                Total Copies
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="success.main">
                {books.reduce((sum, book) => sum + book.available, 0)}
              </Typography>
              <Typography variant="body1">
                Available Copies
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="error.main">
                {issuedBooks.filter(issue => issue.status === 'Overdue').length}
              </Typography>
              <Typography variant="body1">
                Overdue Books
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default Library; 