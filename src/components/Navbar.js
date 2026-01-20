// src/components/Navbar.js - Icon-First Premium Version (Final Polish)
import React, { useContext, useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Tooltip,
  Avatar,
  Menu,
  MenuItem,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Dashboard,
  Upload,
  Search,
  Logout,
  Login,
  PersonAdd,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Navbar = () => {
  const theme = useTheme();
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);

  const handleMobileMenuOpen = (event) => setMobileMenuAnchor(event.currentTarget);
  const handleMobileMenuClose = () => setMobileMenuAnchor(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleMobileMenuClose();
  };

  const isActive = (path) => location.pathname === path;

  const getMenuItems = () => {
    if (!user) {
      return [
        { icon: <Login />, label: 'Login', path: '/login' },
        { icon: <PersonAdd />, label: 'Register Creator', path: '/register/creator' },
        { icon: <PersonAdd />, label: 'Register Investor', path: '/register/investor' },
      ];
    }

    const items = [
      { icon: <Dashboard />, label: 'Dashboard', path: `/${user.role}/dashboard` },
    ];

    if (user.role === 'project-creator') {
      items.push({ icon: <Upload />, label: 'Submit Project', path: '/creator/project/submit' });
    }

    if (user.role === 'investor') {
      items.push({ icon: <Search />, label: 'Browse Projects', path: '/investor/projects' });
    }

    items.push({ icon: <Logout />, label: 'Logout', action: handleLogout });

    return items;
  };

  const menuItems = getMenuItems();

  const userInitial = user
    ? (user.name?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U')
    : null;

  const iconColor = (active) => (active ? theme.palette.primary.contrastText : alpha(theme.palette.primary.contrastText, 0.88));

  return (
    <AppBar position="fixed" elevation={0} color="primary">
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 4, md: 6 } }}>
        {/* Logo */}
        <Typography
          variant="h5"
          fontWeight="800"
          sx={{
            letterSpacing: '0.12em',
            cursor: 'pointer',
            color: 'white',
            userSelect: 'none',
          }}
          onClick={() => navigate('/')}
        >
          IFP
        </Typography>

        {/* Desktop Icons + Avatar */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
          {menuItems.map((item) => {
            const active = item.path && isActive(item.path);

            return (
              <Tooltip key={item.label} title={item.label} arrow placement="bottom">
                <IconButton
                  onClick={item.action || (() => navigate(item.path))}
                  sx={{
                    color: iconColor(active),
                    bgcolor: active ? alpha(theme.palette.common.white, 0.14) : 'transparent',
                    borderRadius: '10px',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      bgcolor: alpha(theme.palette.common.white, 0.12),
                      transform: 'scale(1.08)',
                    },
                  }}
                >
                  {item.icon}
                </IconButton>
              </Tooltip>
            );
          })}

          {user && (
            <Tooltip title="View Profile" arrow placement="bottom">
              <Avatar
                sx={{
                  ml: 1.5,
                  bgcolor: alpha(theme.palette.common.white, 0.22),
                  width: 40,
                  height: 40,
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: alpha(theme.palette.common.white, 0.32),
                    transform: 'scale(1.08)',
                  },
                }}
                onClick={() => navigate(`/${user.role}/profile`)}
              >
                {userInitial}
              </Avatar>
            </Tooltip>
          )}
        </Box>

        {/* Mobile: Avatar + Hamburger */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1.5 }}>
          {user && (
            <Avatar
              sx={{
                bgcolor: alpha(theme.palette.common.white, 0.22),
                width: 36,
                height: 36,
                fontSize: '1rem',
                fontWeight: 700,
              }}
            >
              {userInitial}
            </Avatar>
          )}
          <IconButton
            size="large"
            edge="end"
            color="inherit"
            aria-label="open navigation menu"
            onClick={handleMobileMenuOpen}
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>

      {/* Mobile Dropdown */}
      <Menu
        anchorEl={mobileMenuAnchor}
        open={Boolean(mobileMenuAnchor)}
        onClose={handleMobileMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        PaperProps={{ elevation: 4, sx: { mt: 1, minWidth: 220, borderRadius: 2 } }}
      >
        {menuItems.map((item) => (
          <MenuItem
            key={item.label}
            onClick={() => {
              handleMobileMenuClose();
              item.action ? item.action() : navigate(item.path);
            }}
            selected={item.path && isActive(item.path)}
            sx={{
              py: 1.2,
              px: 2.5,
              gap: 2.5,
              '&.Mui-selected': {
                bgcolor: alpha(theme.palette.primary.dark, 0.13),
                '&:hover': { bgcolor: alpha(theme.palette.primary.dark, 0.20) },
              },
            }}
          >
            {React.cloneElement(item.icon, { fontSize: 'medium', sx: { color: 'inherit' } })}
            <Typography variant="body1" sx={{ fontWeight: item.path && isActive(item.path) ? 600 : 400 }}>
              {item.label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </AppBar>
  );
};

export default Navbar;