// src/theme.js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0D47A1',       // Deep Navy Blue (your brand color)
      light: '#5472D3',
      dark: '#082959',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FFFFFF',
    },
    background: {
      default: '#FAFBFD',     // Soft cream/off-white page background
      paper: '#FFFFFF',       // Cards, Paper components, menus
    },
    text: {
      primary: '#0D1117',     // Main body text (near-black)
      secondary: '#6C757D',   // Subtitles, hints, secondary text
    },
    grey: {
      50: '#FAFBFD',
      100: '#F5F7FA',
      200: '#E8ECEF',         // Light borders for cards/sections
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 800,
      letterSpacing: '0.04em',
    },
    button: {
      textTransform: 'none',  // Modern: no uppercase buttons
      fontWeight: 600,
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(13, 71, 161, 0.95)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 20px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
  },
});

export default theme;