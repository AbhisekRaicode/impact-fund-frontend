// src/components/ProjectGrid.js
import React from 'react';
import { Grid, Typography, Box } from '@mui/material';
import ProjectCard from './ProjectCard';

const ProjectGrid = ({ projects, emptyMessage = "No projects available at this time." }) => {
  if (projects.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h6" color="text.secondary">
          {emptyMessage}
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={4}>
      {projects.map((project) => (
        <Grid item xs={12} sm={6} md={4} key={project.id}>
          <ProjectCard project={project} isInvestorView />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProjectGrid;