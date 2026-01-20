// src/components/ProjectCard.js
import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import StatusChip from './StatusChip';

const ProjectCard = ({ project, isInvestorView = false }) => {
  const navigate = useNavigate();

  // Calculate funding progress percentage safely
  const progress = project.goal > 0 ? (project.raised / project.goal) * 100 : 0;

  // Truncate long description
  const truncatedDescription =
    project.description.length > 120
      ? `${project.description.substring(0, 120)}...`
      : project.description;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 3,
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom component="div">
          {project.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" paragraph>
          {truncatedDescription}
        </Typography>

        <Box sx={{ my: 2 }}>
          <StatusChip status={project.status} />
        </Box>

        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" gutterBottom>
            <strong>Funding Goal:</strong> ${project.goal?.toLocaleString() || 'N/A'}
          </Typography>
          <Typography variant="body2" gutterBottom>
            <strong>Raised:</strong> ${project.raised?.toLocaleString() || 0}
          </Typography>

          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 10,
              borderRadius: 5,
              backgroundColor: '#e0e0e0',
              '& .MuiLinearProgress-bar': {
                backgroundColor: progress >= 100 ? '#4caf50' : '#1976d2', // Green when fully funded
              },
            }}
          />
          <Typography
            variant="caption"
            align="right"
            display="block"
            sx={{ mt: 0.5, fontWeight: 'medium' }}
          >
            {Math.round(progress)}% funded
          </Typography>
        </Box>
      </CardContent>

      {/* Conditional Button based on viewer role */}
      <Box sx={{ p: 2, pt: 0 }}>
        {isInvestorView ? (
          <Button
            fullWidth
            variant="contained"
            color="secondary"
            size="medium"
            onClick={() => navigate(`/investor/project/${project.id}`)}
            sx={{ textTransform: 'none', py: 1.4, fontSize: '1rem' }}
          >
            View Project Details
          </Button>
        ) : (
          <Button
            fullWidth
            variant="contained"
            color="primary"
            size="medium"
            onClick={() => navigate(`/creator/project/${project.id}`)}
            sx={{ textTransform: 'none', py: 1.4, fontSize: '1rem' }}
          >
            View Details & Update
          </Button>
        )}
      </Box>
    </Card>
  );
};

export default ProjectCard;