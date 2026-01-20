// src/pages/ProjectSubmission.js
import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  TextField,
  Button,
  MenuItem,
  IconButton,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Divider,
  Alert,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../components/FileUpload';
import FormInput from '../components/FormInput';
import { useForm, Controller } from 'react-hook-form';

const ProjectSubmission = () => {
  const navigate = useNavigate();
  const [documents, setDocuments] = useState([]);
  const [milestones, setMilestones] = useState(['']);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { control, handleSubmit, register, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log('Submitted Project Data:', {
      ...data,
      milestones: milestones.filter(m => m.trim() !== ''),
      documents,
    });

    // Mock submission success
    setSubmitSuccess(true);
    setTimeout(() => {
      navigate('/creator/dashboard');
    }, 3000);
  };

  const addMilestone = () => setMilestones([...milestones, '']);
  const removeMilestone = (index) => setMilestones(milestones.filter((_, i) => i !== index));
  const updateMilestone = (index, value) => {
    const updated = [...milestones];
    updated[index] = value;
    setMilestones(updated);
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      <Paper elevation={6} sx={{ p: 5 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Submit New Project for Funding
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center" paragraph>
          Provide detailed information about your project. All fields are required for review.
        </Typography>

        {submitSuccess && (
          <Alert severity="success" sx={{ mb: 4 }}>
            Project submitted successfully! It is now under review by our team. You will be notified upon approval.
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
          {/* Basic Info */}
          <TextField
            label="Project Title"
            fullWidth
            margin="normal"
            required
            {...register('title', { required: 'Project title is required' })}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <TextField
            label="Project Description"
            fullWidth
            multiline
            rows={6}
            margin="normal"
            required
            {...register('description', { required: 'Description is required' })}
            error={!!errors.description}
            helperText={errors.description?.message || 'Explain your project, impact, and vision in detail'}
          />

          <Divider sx={{ my: 4 }} />

          {/* Financial Requirements */}
          <Typography variant="h6" gutterBottom>
            Financial Requirements
          </Typography>

          <TextField
            label="Funding Amount Needed (USD)"
            fullWidth
            type="number"
            margin="normal"
            required
            InputProps={{ startAdornment: '$' }}
            {...register('fundingAmount', { required: 'Amount is required', min: 1000 })}
            error={!!errors.fundingAmount}
            helperText={errors.fundingAmount?.message}
          />

          <TextField
            label="Equity Offered (%)"
            fullWidth
            type="number"
            margin="normal"
            InputProps={{ endAdornment: '%' }}
            {...register('equity', { min: 0, max: 100 })}
          />

          <Divider sx={{ my: 4 }} />

          {/* Timeline */}
          <Typography variant="h6" gutterBottom>
            Project Timeline
          </Typography>

          <TextField
            label="Expected Start Date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            {...register('startDate', { required: 'Start date is required' })}
            error={!!errors.startDate}
            helperText={errors.startDate?.message}
          />

          <TextField
            label="Expected Completion Date"
            type="date"
            fullWidth
            margin="normal"
            InputLabelProps={{ shrink: true }}
            {...register('endDate', { required: 'End date is required' })}
            error={!!errors.endDate}
            helperText={errors.endDate?.message}
          />

          <Divider sx={{ my: 4 }} />

          {/* Risk Assessment */}
          <TextField
            label="Risk Assessment"
            fullWidth
            multiline
            rows={4}
            margin="normal"
            required
            {...register('risks', { required: 'Please describe potential risks and mitigation plans' })}
            helperText="Describe key challenges, risks, and how you plan to address them"
          />

          <Divider sx={{ my: 4 }} />

          {/* Milestones */}
          <Typography variant="h6" gutterBottom>
            Project Milestones
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Define clear, achievable milestones tied to funding disbursement.
          </Typography>

          <List>
            {milestones.map((milestone, index) => (
              <ListItem key={index}>
                <TextField
                  fullWidth
                  value={milestone}
                  onChange={(e) => updateMilestone(index, e.target.value)}
                  placeholder={`Milestone ${index + 1} (e.g., Prototype completion)`}
                  variant="outlined"
                />
                {milestones.length > 1 && (
                  <ListItemSecondaryAction>
                    <IconButton onClick={() => removeMilestone(index)}>
                      <DeleteIcon />
                    </IconButton>
                  </ListItemSecondaryAction>
                )}
              </ListItem>
            ))}
          </List>

          <Button
            startIcon={<AddIcon />}
            onClick={addMilestone}
            variant="outlined"
            sx={{ mb: 3 }}
          >
            Add Milestone
          </Button>

          <Divider sx={{ my: 4 }} />

          {/* Document Uploads */}
          <FileUpload
            label="Upload Supporting Documents"
            onFilesChange={setDocuments}
            accept=".pdf,.docx,.xlsx,.pptx,.jpg,.png"
          />
          <Typography variant="caption" display="block" sx={{ mt: 1, mb: 3, color: 'text.secondary' }}>
            Required: Business Plan, Pitch Deck, Financial Projections. Additional: Team resumes, prototypes, etc.
          </Typography>

          {/* Submit */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 4, py: 2, fontSize: '1.1rem' }}
          >
            Submit Project for Review
          </Button>

          <Typography variant="body2" align="center" sx={{ mt: 3, color: 'text.secondary' }}>
            Your project will be reviewed by our curation team. You will receive feedback within 7-14 days.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default ProjectSubmission;