// src/pages/Login.js - Professional Login Form (Clean & Theme-Integrated)
import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Button,
  Container,
  Paper,
  Typography,
  Box,
  Link,
  IconButton,
  InputAdornment,
  OutlinedInput,
  InputLabel,
  FormControl,
  FormHelperText,
  useTheme,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const schema = yup.object({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().required('Password is required'),
}).required();

const Login = () => {
  const theme = useTheme();
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  useEffect(() => {
    if (user) {
      if (user.role === 'project-creator') navigate('/creator/dashboard', { replace: true });
      if (user.role === 'investor') navigate('/investor/dashboard', { replace: true });
      if (user.role === 'admin') navigate('/admin/dashboard', { replace: true });
    }
  }, [user, navigate]);

  return (
    <Container
      maxWidth="xs"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: theme.palette.background.default, // #FAFBFD - soft cream
        py: { xs: 4, sm: 6 },
      }}
    >
      <Paper
        elevation={4}
        sx={{
          p: { xs: 4, sm: 5 },
          borderRadius: 3,
          width: '100%',
          bgcolor: theme.palette.background.paper, // #FFFFFF
          border: `1px solid ${theme.palette.grey[200]}`, // #E8ECEF
          boxShadow: '0 8px 32px rgba(13, 71, 161, 0.12)',
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          fontWeight="700"
          color={theme.palette.primary.main} // #0D47A1 Deep Navy
          align="center"
          sx={{ mb: 5 }}
        >
          Welcome Back
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Email Field */}
          <FormControl fullWidth error={!!errors.email} sx={{ mb: 4 }}>
            <InputLabel>Email Address *</InputLabel>
            <OutlinedInput
              {...register('email')}
              label="Email Address *"
              type="email"
              autoFocus
              autoComplete="email"
              error={!!errors.email}
            />
            {errors.email && (
              <FormHelperText sx={{ color: 'error.main' }}>
                {errors.email.message}
              </FormHelperText>
            )}
          </FormControl>

          {/* Password Field */}
          <FormControl fullWidth error={!!errors.password} sx={{ mb: 3 }}>
            <InputLabel>Password *</InputLabel>
            <OutlinedInput
              {...register('password')}
              label="Password *"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              endAdornment={
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={() => setShowPassword((prev) => !prev)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              error={!!errors.password}
            />
            {errors.password && (
              <FormHelperText sx={{ color: 'error.main' }}>
                {errors.password.message}
              </FormHelperText>
            )}
          </FormControl>

          {/* Forgot Password */}
          <Box sx={{ textAlign: 'right', mb: 4 }}>
            <Link
              href="#"
              variant="body2"
              underline="hover"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 500,
                '&:hover': { color: theme.palette.primary.dark },
              }}
            >
              Forgot password?
            </Link>
          </Box>

          {/* Sign In Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={isSubmitting}
            sx={{
              py: 1.8,
              borderRadius: 2,
              bgcolor: theme.palette.primary.main,
              fontWeight: 600,
              fontSize: '1.1rem',
              textTransform: 'none',
              boxShadow: '0 4px 12px rgba(13, 71, 161, 0.2)',
              '&:hover': {
                bgcolor: theme.palette.primary.dark,
                boxShadow: '0 8px 24px rgba(13, 71, 161, 0.3)',
              },
              '&:disabled': {
                bgcolor: theme.palette.grey[400],
                color: 'white',
              },
            }}
          >
            {isSubmitting ? 'Signing in...' : 'SIGN IN'}
          </Button>
        </form>

        {/* Registration Options - Subtle & Clear */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            New to the platform?
          </Typography>

          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <Link
              href="/register/creator"
              underline="hover"
              sx={{
                fontWeight: 600,
                color: theme.palette.primary.main,
                '&:hover': { color: theme.palette.primary.dark },
              }}
            >
              Register as Creator
            </Link>

            <Typography variant="body2" color="text.secondary">
              or
            </Typography>

            <Link
              href="/register/investor"
              underline="hover"
              sx={{
                fontWeight: 600,
                color: theme.palette.primary.main,
                '&:hover': { color: theme.palette.primary.dark },
              }}
            >
              Register as Investor
            </Link>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;