// src/pages/CreatorDashboard.js
import React, { useContext, useState } from 'react';
import { Container, Typography, Button, Grid, Paper, Box } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import ProjectCard from '../components/ProjectCard';

// Mock data - replace with API fetch later
const mockProjects = [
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
    description: "Providing filtration systems to remote villages.",
    goal: 50000,
    raised: 50000,
    status: "Successfully Funded",
  },
  {
    id: 3,
    title: "Eco-Friendly Packaging Startup",
    description: "Biodegradable packaging from agricultural waste.",
    goal: 75000,
    raised: 15000,
    status: "Under Review",
  },
];

const CreatorDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [projects] = useState(mockProjects);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <div>
          <Typography variant="h4" gutterBottom>
            Welcome back, {user?.name || 'Creator'}!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your projects and track funding progress
          </Typography>
        </div>
        <Button
          variant="contained"
          size="large"
          startIcon={<AddIcon />}
          onClick={() => navigate('/creator/project/submit')}
        >
          Submit New Project
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Your Projects ({projects.length})
        </Typography>
        {projects.length === 0 ? (
          <Typography color="text.secondary">
            No projects yet. Click "Submit New Project" to get started!
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {projects.map((project) => (
              <Grid item xs={12} sm={6} md={4} key={project.id}>
                <ProjectCard project={project} />
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Container>
  );
};

export default CreatorDashboard;