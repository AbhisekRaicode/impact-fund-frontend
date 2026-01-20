// src/pages/Register.js - FIXED version
import React, { useContext, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Button,
  Container,
  Paper,
  Typography,
  Box,
  MenuItem,
} from '@mui/material';
import FormInput from '../components/FormInput';
import FileUpload from '../components/FileUpload';
import { AuthContext } from '../contexts/AuthContext';

const creatorSchema = yup.object({
  name: yup.string().required(),
  email: yup.string().email().required(),
  password: yup.string().min(8).required(),
  contact: yup.string().required(),
  projectOverview: yup.string().required(),
  fundingNeeds: yup.string().required(),
});

const investorSchema = yup.object({
  name: yup.string().required(),
  email: yup.string().email().required(),
  password: yup.string().min(8).required(),
  contact: yup.string().required(),
  investmentSize: yup.string().required(),
  sectorInterests: yup.string().required(),
  geographicalPreferences: yup.string().required(),
});

const Register = () => {
  const { role } = useParams();
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [documents, setDocuments] = useState([]);

  const isCreator = role === 'creator';
  const schema = isCreator ? creatorSchema : investorSchema;

  // IMPORTANT FIX: destructure 'register' too!
  const { control, handleSubmit, register } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    console.log('Registration Data:', { ...data, documents });
    alert(`Registered as ${isCreator ? 'Project Creator' : 'Investor'}! Logging in...`);
    await login(data.email, data.password);
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={6} sx={{ p: 4, mt: 6 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Register as {isCreator ? 'Project Creator' : 'Investor'}
        </Typography>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 3 }}>
          {/* Pass BOTH control and register */}
          <FormInput control={control} register={register} name="name" label="Full Name" />
          <FormInput control={control} register={register} name="email" label="Email" />
          <FormInput control={control} register={register} name="password" label="Password" type="password" />
          <FormInput control={control} register={register} name="contact" label="Contact Number" />

          {isCreator ? (
            <>
              <FormInput control={control} register={register} name="projectOverview" label="Project Overview" multiline rows={4} />
              <FormInput control={control} register={register} name="fundingNeeds" label="Funding Amount Needed (e.g., $50,000)" />
              <FileUpload
                label="Upload Documents (Business Plan, Pitch Deck, etc.)"
                onFilesChange={setDocuments}
                accept=".pdf,.docx,.pptx,.jpg,.png"
              />
            </>
          ) : (
            <>
              <FormInput control={control} register={register} name="investmentSize" label="Typical Investment Size" select>
                <MenuItem value="small">Small (&lt;$50K)</MenuItem>
                <MenuItem value="medium">Medium ($50K - $500K)</MenuItem>
                <MenuItem value="large">Large (&gt;$500K)</MenuItem>
              </FormInput>
              <FormInput control={control} register={register} name="sectorInterests" label="Preferred Sectors" multiline rows={3} />
              <FormInput control={control} register={register} name="geographicalPreferences" label="Geographical Preferences" />
            </>
          )}

          <Button type="submit" fullWidth variant="contained" size="large" sx={{ mt: 4, py: 1.5 }}>
            Register
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Register;