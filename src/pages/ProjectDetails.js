// src/pages/ProjectDetails.js
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  LinearProgress,
  List,
  ListItem,
  ListItemText,
  Divider,
  TextField,
  Button,
  Avatar,
  Chip,
} from '@mui/material';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot } from '@mui/lab';
import StatusChip from '../components/StatusChip';
import FileUpload from '../components/FileUpload';

// Mock project data - in real app, fetch by ID from API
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
  risks: "Supply chain delays due to remote locations; mitigated by local partnerships and buffer stock.",
  milestones: [
    { name: "Site Survey Completed", completed: true },
    { name: "Prototype Installation", completed: true },
    { name: "First 100 Units Deployed", completed: false },
    { name: "Full Deployment (500 Units)", completed: false },
    { name: "Impact Assessment Report", completed: false },
  ],
  updates: [
    { date: "2025-12-20", author: "You", text: "Successfully completed site surveys in 10 villages!" },
    { date: "2026-01-05", author: "Platform Team", text: "Great progress! Your project has been approved for fundraising. We've curated it for our investor network." },
  ],
};

const ProjectDetails = () => {
  const { id } = useParams();
  const [project] = useState(mockProject); // In real app: fetch by id
  const [newUpdate, setNewUpdate] = useState('');
  const [updateFiles, setUpdateFiles] = useState([]);
  const [updates, setUpdates] = useState(mockProject.updates);

  const progress = (project.raised / project.goal) * 100;

  const handlePostUpdate = () => {
    if (!newUpdate.trim()) return;

    const update = {
      date: new Date().toISOString().split('T')[0],
      author: "You",
      text: newUpdate,
      files: updateFiles.map(f => f.name),
    };

    setUpdates([update, ...updates]);
    setNewUpdate('');
    setUpdateFiles([]);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Paper elevation={6} sx={{ p: 5 }}>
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
            <Typography variant="caption">{Math.round(progress)}%</Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Typography variant="body1" paragraph>
          {project.description}
        </Typography>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, my: 4 }}>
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
          <div>
            <Typography variant="subtitle2" color="text.secondary">Risk Assessment</Typography>
            <Typography variant="body1">{project.risks}</Typography>
          </div>
        </Box>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h5" gutterBottom>
          Milestones
        </Typography>
        <Timeline>
          {project.milestones.map((milestone, index) => (
            <TimelineItem key={index}>
              <TimelineSeparator>
                <TimelineDot color={milestone.completed ? 'success' : 'grey'} />
                {index < project.milestones.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                <Typography variant="body1" fontWeight={milestone.completed ? 'bold' : 'normal'}>
                  {milestone.name}
                </Typography>
                {milestone.completed && <Chip label="Completed" color="success" size="small" sx={{ mt: 1 }} />}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>

        <Divider sx={{ my: 4 }} />

        <Typography variant="h5" gutterBottom>
          Project Updates & Communication
        </Typography>

        {/* Post New Update */}
        <Paper variant="outlined" sx={{ p: 3, mb: 4 }}>
          <TextField
            label="Post an update for investors and the platform team"
            multiline
            rows={4}
            fullWidth
            value={newUpdate}
            onChange={(e) => setNewUpdate(e.target.value)}
            sx={{ mb: 2 }}
          />
          <FileUpload
            label="Attach images, reports, or evidence (optional)"
            onFilesChange={setUpdateFiles}
          />
          <Button
            variant="contained"
            onClick={handlePostUpdate}
            disabled={!newUpdate.trim()}
            sx={{ mt: 2 }}
          >
            Post Update
          </Button>
        </Paper>

        {/* Update Feed */}
        <List>
          {updates.map((update, index) => (
            <React.Fragment key={index}>
              <ListItem alignItems="flex-start">
                <Avatar sx={{ bgcolor: update.author === 'You' ? 'primary.main' : 'secondary.main', mr: 2 }}>
                  {update.author[0]}
                </Avatar>
                <ListItemText
                  primary={
                    <Typography variant="subtitle2">
                      {update.author} • {update.date}
                    </Typography>
                  }
                  secondary={
                    <>
                      <Typography variant="body1" paragraph>
                        {update.text}
                      </Typography>
                      {update.files?.length > 0 && (
                        <Typography variant="caption" color="text.secondary">
                          Attachments: {update.files.join(', ')}
                        </Typography>
                      )}
                    </>
                  }
                />
              </ListItem>
              {index < updates.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Container>
  );
};

export default ProjectDetails;