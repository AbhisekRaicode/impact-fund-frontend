// src/layouts/AppLayout.js
import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container, useTheme } from '@mui/material';
import Navbar from '../components/Navbar';

const AppLayout = () => {
  const theme = useTheme();

  return (
    <>
      <Navbar />

      <Box
        component="main"
        sx={{
          pt: { xs: 10, md: 11 }, // padding-top to clear fixed navbar
          pb: 6,
          minHeight: '100vh',
          bgcolor: theme.palette.background.default, // soft cream #FAFBFD
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 } }}>
          <Outlet /> {/* renders child routes here */}
        </Container>
      </Box>
    </>
  );
};

export default AppLayout;