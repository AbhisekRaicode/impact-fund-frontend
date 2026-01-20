// src/pages/InvestorDashboard.js
import React, { useContext, useState } from 'react';
import { Container, Typography, Box, Tabs, Tab, Paper } from '@mui/material';
import { AuthContext } from '../contexts/AuthContext';
import ProjectGrid from '../components/ProjectGrid';

// Mock curated projects (only approved ones visible to investors)
const curatedProjects = [
  {
    id: 1,
    title: "Sustainable Solar Energy Project",
    description: "Building affordable solar solutions for rural communities in Nepal.",
    goal: 100000,
    raised: 65000,
    status: "Fundraising in Progress",
  },
  {
    id: 2,
    title: "Clean Water Initiative",
    description: "Providing filtration systems to remote villages across Asia.",
    goal: 50000,
    raised: 50000,
    status: "Successfully Funded",
  },
];

const InvestorDashboard = () => {
  const { user } = useContext(AuthContext);
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Welcome back, {user?.name || 'Investor'}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Discover curated impact investment opportunities
        </Typography>
      </Box>

      <Paper sx={{ mb: 4 }}>
        <Tabs value={tabValue} onChange={handleTabChange} centered>
          <Tab label="Available Projects" />
          <Tab label="My Inquiries" />
          <Tab label="Portfolio" />
        </Tabs>
      </Paper>

      {tabValue === 0 && (
        <>
          <Typography variant="h5" gutterBottom>
            Curated Impact Projects
          </Typography>
          <ProjectGrid projects={curatedProjects} />
        </>
      )}

      {tabValue === 1 && (
        <Typography variant="h6" color="text.secondary" align="center" sx={{ py: 8 }}>
          No inquiries submitted yet.
        </Typography>
      )}

      {tabValue === 2 && (
        <Typography variant="h6" color="text.secondary" align="center" sx={{ py: 8 }}>
          Your investment portfolio will appear here once investments are confirmed.
        </Typography>
      )}
    </Container>
  );
};

export default InvestorDashboard;