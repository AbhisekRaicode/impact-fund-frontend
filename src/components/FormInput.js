// src/components/FormInput.js
import React from 'react';
import { TextField } from '@mui/material';
import { Controller } from 'react-hook-form';

const FormInput = ({
  control,
  name,
  label,
  type = 'text',
  multiline = false,
  rows = 1,
  required = true,
  ...props
}) => (
  <Controller
    name={name}
    control={control}
    rules={{ required: required ? `${label} is required` : false }}
    render={({ field, fieldState: { error } }) => (
      <TextField
        {...field}
        label={label}
        type={type}
        multiline={multiline}
        rows={rows}
        error={!!error}
        helperText={error?.message}
        fullWidth
        margin="normal"
        variant="outlined"
        required={required}
        {...props}
      />
    )}
  />
);

export default FormInput;