// src/components/FileUpload.js
import React from 'react';
import { Button, Typography, Box } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';

const FileUpload = ({ label, onFilesChange, accept = "*" }) => {
  const handleChange = (e) => {
    const files = Array.from(e.target.files);
    onFilesChange(files);
  };

  return (
    <Box sx={{ mt: 2, mb: 2 }}>
      <Typography variant="body1" gutterBottom>
        {label}
      </Typography>
      <Button
        variant="contained"
        component="label"
        startIcon={<CloudUpload />}
        sx={{ textTransform: 'none' }}
      >
        Upload Files
        <input
          type="file"
          hidden
          multiple
          accept={accept}
          onChange={handleChange}
        />
      </Button>
      <Typography variant="caption" display="block" sx={{ mt: 1, color: 'text.secondary' }}>
        Supported: PDF, DOCX, PPTX, images, etc.
      </Typography>
    </Box>
  );
};

export default FileUpload;