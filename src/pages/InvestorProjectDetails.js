// src/pages/InvestorProjectDetails.js
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  LinearProgress,
  Divider,
  Button,
  Chip,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
} from '@mui/lab';  // ← Correct import location
import StatusChip from '../components/StatusChip';

// Mock project data
const mockProject = {
  id: 1,
  title: "Sustainable Solar Energy Project",
  description: "Building affordable solar solutions for rural communities in Nepal. Our goal is to install 500 solar units in underserved areas, providing clean energy and reducing carbon emissions by 200 tons annually.",
  goal: 100000,
  raised: 65000,
  status: "Fundraising in Progress",
  startDate: "2026-03-01",
  endDate: "2027-03-01",
  equity: 15,
  milestones: [
    { name: "Site Survey Completed", completed: true },
    { name: "Prototype Installation", completed: true },
    { name: "First 100 Units Deployed", completed: false },
    { name: "Full Deployment (500 Units)", completed: false },
    { name: "Impact Assessment Report", completed: false },
  ],
};

const InvestorProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project] = useState(mockProject);

  const progress = project.goal > 0 ? (project.raised / project.goal) * 100 : 0;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Paper elevation={6} sx={{ p: 5 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 4 }}>
          <div>
            <Typography variant="h4" gutterBottom>
              {project.title}
            </Typography>
            <StatusChip status={project.status} />
          </div>

          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="h5" color="primary">
              ${project.raised.toLocaleString()} raised
            </Typography>
            <Typography variant="body2" color="text.secondary">
              of ${project.goal.toLocaleString()} goal
            </Typography>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{ mt: 1, height: 10, borderRadius: 5, width: 200 }}
            />
            <Typography variant="caption">{Math.round(progress)}% funded</Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Description */}
        <Typography variant="body1" paragraph>
          {project.description}
        </Typography>

        {/* Key Details */}
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 4, my: 4 }}>
          <div>
            <Typography variant="subtitle2" color="text.secondary">Funding Goal</Typography>
            <Typography variant="h6">${project.goal.toLocaleString()}</Typography>
          </div>
          <div>
            <Typography variant="subtitle2" color="text.secondary">Equity Offered</Typography>
            <Typography variant="h6">{project.equity}%</Typography>
          </div>
          <div>
            <Typography variant="subtitle2" color="text.secondary">Timeline</Typography>
            <Typography variant="body1">{project.startDate} → {project.endDate}</Typography>
          </div>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* Milestones */}
        <Typography variant="h5" gutterBottom>
          Milestones
        </Typography>
        <Timeline position="alternate">
          {project.milestones.map((milestone, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot color={milestone.completed ? 'success' : 'grey'} />
                {index < project.milestones.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                <Typography variant="subtitle1">
                  {milestone.name}
                </Typography>
                {milestone.completed && (
                  <Chip label="Completed" color="success" size="small" sx={{ mt: 1 }} />
                )}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>

        {/* Call to Action */}
        <Box sx={{ mt: 6, textAlign: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={() => navigate(`/investor/inquiry/${project.id}`)}
            sx={{ py: 1.5, px: 6, fontSize: '1.1rem' }}
          >
            Show Interest / Submit Inquiry
          </Button>
          <Typography variant="caption" display="block" sx={{ mt: 2, color: 'text.secondary' }}>
            All inquiries are handled by the platform team — no direct contact with project creators
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default InvestorProjectDetails;