// src/components/StatusChip.js
import React from 'react';
import { Chip } from '@mui/material';

const StatusChip = ({ status }) => {
  const statusConfig = {
    'Under Review': { color: 'warning', bg: '#fff3e0' },
    'Fundraising in Progress': { color: 'info', bg: '#e3f2fd' },
    'Successfully Funded': { color: 'success', bg: '#e8f5e9' },
    'Completed': { color: 'default', bg: '#f5f5f5' },
  };

  const config = statusConfig[status] || { color: 'default' };

  return (
    <Chip
      label={status}
      size="small"
      sx={{
        backgroundColor: config.bg,
        color: config.color === 'default' ? 'text.primary' : `${config.color}.main`,
        fontWeight: 'bold',
      }}
    />
  );
};

export default StatusChip;