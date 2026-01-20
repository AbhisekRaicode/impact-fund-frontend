// src/pages/InvestmentInquiry.js
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  Alert,
} from '@mui/material';

const InvestmentInquiry = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Investment Inquiry:', { projectId: id, amount, message });
    setSubmitted(true);
    setTimeout(() => navigate('/investor/dashboard'), 3000);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Paper elevation={6} sx={{ p: 5 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Investment Inquiry
        </Typography>
        <Typography variant="body1" align="center" color="text.secondary" paragraph>
          Express your interest in this project. The platform team will review and facilitate next steps.
        </Typography>

        {submitted ? (
          <Alert severity="success" sx={{ mt: 4 }}>
            Your inquiry has been submitted successfully! The platform team will contact you soon.
          </Alert>
        ) : (
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 4 }}>
            <TextField
              label="Amount Interested (USD)"
              fullWidth
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              margin="normal"
              InputProps={{ startAdornment: '$' }}
              placeholder="e.g. 25000"
            />

            <TextField
              label="Message to Platform Team"
              fullWidth
              multiline
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              margin="normal"
              placeholder="Any questions, preferences, or additional information..."
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={!amount || !message.trim()}
              sx={{ mt: 4, py: 1.8 }}
            >
              Submit Formal Inquiry
            </Button>

            <Typography variant="caption" display="block" align="center" sx={{ mt: 3, color: 'text.secondary' }}>
              This is a formal expression of interest only. No funds are transferred at this stage.
            </Typography>
          </Box>
        )}
      </Paper>
    </Container>
  );
};

export default InvestmentInquiry;