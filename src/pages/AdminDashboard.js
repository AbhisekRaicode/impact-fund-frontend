// src/pages/AdminDashboard.js - Updated with Full Theme Integration
import React, { useContext } from 'react';
import {
  Container,
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Card,
  CardContent,
  CardActionArea,
  Divider,
  useTheme,
} from '@mui/material';
import {
  ListAlt as ProjectsIcon,
  People as UsersIcon,
  QuestionAnswer as InquiryIcon,
  Assessment as AnalyticsIcon,
  CheckCircle as ApprovedIcon,
  AttachMoney as FundingIcon,
  Assessment as OverviewIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const AdminDashboard = () => {
  const theme = useTheme();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Quick action menu items
  const menuItems = [
    {
      title: 'Manage Projects',
      desc: 'Review, approve, reject, and curate projects',
      path: '/admin/projects',
      icon: <ProjectsIcon fontSize="large" />,
    },
    {
      title: 'User Management',
      desc: 'View and manage project creators and investors',
      path: '/admin/users',
      icon: <UsersIcon fontSize="large" />,
    },
    {
      title: 'Investment Inquiries',
      desc: 'Monitor and facilitate investor inquiries',
      path: '/admin/inquiries',
      icon: <InquiryIcon fontSize="large" />,
    },
    {
      title: 'Platform Analytics',
      desc: 'Overview of submissions, funding, and performance',
      path: '/admin/analytics',
      icon: <AnalyticsIcon fontSize="large" />,
    },
  ];

  // Platform stats (hardcoded for now – replace with API data later)
  const stats = [
    { title: 'Projects Submitted', value: '12', icon: <ProjectsIcon />, color: theme.palette.primary.main },
    { title: 'Approved & Live', value: '5', icon: <ApprovedIcon />, color: '#4caf50' },
    { title: 'Total Funding Raised', value: '$285K', icon: <FundingIcon />, color: '#f57c00' },
    { title: 'Active Investors', value: '48', icon: <UsersIcon />, color: '#1976d2' },
  ];

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 } }}>
      {/* Header Greeting */}
      <Box sx={{ mb: 6, textAlign: 'center' }}>
        <Typography
          variant="h4"
          fontWeight="700"
          color={theme.palette.primary.main}
          gutterBottom
        >
          Welcome, Platform Admin ({user?.name || 'Admin'})
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 700, mx: 'auto' }}
        >
          Manage the Impact Fund Platform: curate projects, facilitate investments, ensure quality.
        </Typography>
      </Box>

      {/* Stats Overview */}
      <Paper
        elevation={3}
        sx={{
          p: { xs: 3, md: 4 },
          mb: 6,
          borderRadius: 3,
          border: `1px solid ${theme.palette.grey[200]}`,
        }}
      >
        <Typography variant="h5" fontWeight="600" gutterBottom>
          Platform Overview
        </Typography>
        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid item xs={6} sm={3} key={index}>
              <Box sx={{ textAlign: 'center' }}>
                <Box sx={{ color: stat.color, mb: 1 }}>
                  {stat.icon}
                </Box>
                <Typography variant="h4" fontWeight="700" color="text.primary">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.title}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>

      {/* Quick Actions Grid */}
      <Typography variant="h5" fontWeight="600" color="text.primary" gutterBottom sx={{ mb: 4 }}>
        Quick Actions
      </Typography>

      <Grid container spacing={3}>
        {menuItems.map((item, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card
              elevation={2}
              sx={{
                height: '100%',
                borderRadius: 3,
                border: `1px solid ${theme.palette.grey[200]}`,
                transition: 'all 0.25s ease',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: `0 12px 32px rgba(13, 71, 161, 0.15)`,
                  borderColor: theme.palette.primary.light,
                },
              }}
            >
              <CardActionArea
                onClick={() => navigate(item.path)}
                sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 3 }}
              >
                <Box sx={{ color: theme.palette.primary.main, mb: 2 }}>
                  {item.icon}
                </Box>
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 0 }}>
                  <Typography variant="h6" fontWeight="600" gutterBottom>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.desc}
                  </Typography>
                </CardContent>
                <Button
                  variant="outlined"
                  size="small"
                  sx={{
                    mt: 2,
                    borderColor: theme.palette.primary.main,
                    color: theme.palette.primary.main,
                    '&:hover': {
                      bgcolor: theme.palette.primary.main,
                      color: 'white',
                    },
                  }}
                >
                  Go to {item.title}
                </Button>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Optional Call-to-Action */}
      <Box sx={{ textAlign: 'center', mt: 8 }}>
        <Button
          variant="contained"
          size="large"
          sx={{
            px: 6,
            py: 1.5,
            borderRadius: 2,
            bgcolor: theme.palette.primary.main,
            fontWeight: 600,
            '&:hover': {
              bgcolor: theme.palette.primary.dark,
            },
          }}
          onClick={() => navigate('/admin/projects')}
        >
          Review Pending Projects
        </Button>
      </Box>
    </Container>
  );
};

export default AdminDashboard;