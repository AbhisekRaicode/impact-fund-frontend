// src/pages/RegisterChoice.js
import React from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  useTheme,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const RegisterChoice = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Typography
        variant="h4"
        align="center"
        fontWeight="700"
        color={theme.palette.primary.main}
        gutterBottom
      >
        How would you like to join?
      </Typography>

      <Typography
        variant="body1"
        align="center"
        color="text.secondary"
        sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}
      >
        Choose your role to get started on the Impact Fund Platform and unlock the right features for you.
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {/* Creator Card */}
        <Grid item xs={12} md={6}>
          <Card
            elevation={3}
            sx={{
              height: '100%',
              borderRadius: 3,
              border: `1px solid ${theme.palette.grey[200]}`,
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: `0 16px 40px rgba(13, 71, 161, 0.15)`,
                borderColor: theme.palette.primary.light,
              },
            }}
          >
            <CardContent sx={{ p: 5, textAlign: 'center' }}>
              <Typography variant="h5" fontWeight="700" gutterBottom>
                Creator
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
                Submit your projects, raise funding, build your community, and turn ideas into reality.
              </Typography>
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={() => navigate('/register/creator')}
                sx={{ py: 1.8, fontWeight: 600 }}
              >
                Register as Creator
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Investor Card */}
        <Grid item xs={12} md={6}>
          <Card
            elevation={3}
            sx={{
              height: '100%',
              borderRadius: 3,
              border: `1px solid ${theme.palette.grey[200]}`,
              transition: 'all 0.25s ease',
              '&:hover': {
                transform: 'translateY(-8px)',
                boxShadow: `0 16px 40px rgba(13, 71, 161, 0.15)`,
                borderColor: theme.palette.primary.light,
              },
            }}
          >
            <CardContent sx={{ p: 5, textAlign: 'center' }}>
              <Typography variant="h5" fontWeight="700" gutterBottom>
                Investor
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
                Discover impactful projects, invest with confidence, and support creators changing the world.
              </Typography>
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={() => navigate('/register/investor')}
                sx={{ py: 1.8, fontWeight: 600 }}
              >
                Register as Investor
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default RegisterChoice;