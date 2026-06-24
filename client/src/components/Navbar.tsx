import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  ShoppingBagOutlined,
  PersonOutlineOutlined,
  Menu as MenuIcon,
  Close as CloseIcon,
  AdminPanelSettingsOutlined,
  ExitToAppOutlined,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const { setIsCartOpen, cartCount } = useCart();
  const { user, openAuthModal, logout } = useAuth();
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'Collection', path: '/catalog' },
    { title: 'Our Story', path: '#story' },
  ];

  const handleLinkClick = (path: string) => {
    if (path.startsWith('#')) {
      const element = document.getElementById(path.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate('/');
        // Wait for navigation before scrolling
        setTimeout(() => {
          const el = document.getElementById(path.substring(1));
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      navigate(path);
    }
    if (mobileOpen) setMobileOpen(false);
  };

  const activeLinkStyle = (path: string) => {
    const isCurrent = location.pathname === path;
    return {
      color: isCurrent ? '#C9A84C' : '#F8F6F0',
      borderBottom: isCurrent ? '1px solid #C9A84C' : '1px solid transparent',
    };
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          background: isScrolled
            ? 'rgba(10, 10, 15, 0.85)'
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(16px)' : 'none',
          boxShadow: isScrolled
            ? '0 4px 30px rgba(0, 0, 0, 0.4), 0 1px 0 rgba(201, 168, 76, 0.1)'
            : 'none',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          zIndex: theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar
          sx={{
            justifyContent: 'space-between',
            height: isScrolled ? '70px' : '90px',
            transition: 'height 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            px: { xs: 2, md: 6 },
          }}
        >
          {/* Menu Drawer Toggle on Mobile */}
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 1, color: '#F8F6F0' }}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Branding Logo */}
          <Typography
            variant="h5"
            component={Link}
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            sx={{
              textDecoration: 'none',
              fontFamily: '"Cormorant Garamond", serif',
              fontWeight: 300,
              fontSize: { xs: '20px', md: '28px' },
              letterSpacing: '0.25em',
              color: '#F8F6F0',
              display: 'flex',
              alignItems: 'center',
              '& span': {
                color: '#C9A84C',
              },
            }}
          >
            HOROLO<span>GY</span>
          </Typography>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box
              sx={{
                display: 'flex',
                gap: 5,
                alignItems: 'center',
              }}
            >
              {navLinks.map((link) => (
                <Typography
                  key={link.title}
                  variant="body2"
                  onClick={() => handleLinkClick(link.path)}
                  sx={{
                    cursor: 'pointer',
                    fontSize: '13px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    position: 'relative',
                    pb: '4px',
                    color: '#A8B2C1',
                    transition: 'color 0.3s ease',
                    ...activeLinkStyle(link.path),
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '0%',
                      height: '1px',
                      backgroundColor: '#C9A84C',
                      transition: 'width 0.3s ease',
                    },
                    '&:hover': {
                      color: '#C9A84C',
                      '&::after': {
                        width: '100%',
                      },
                    },
                  }}
                >
                  {link.title}
                </Typography>
              ))}
            </Box>
          )}

          {/* Action Icons */}
          <Box sx={{ display: 'flex', gap: { xs: 1, md: 2.5 }, alignItems: 'center' }}>
            {user?.role === 'admin' && (
              <IconButton
                onClick={() => navigate('/admin-dashboard')}
                sx={{
                  color: '#C9A84C',
                  border: '1px solid rgba(201, 168, 76, 0.2)',
                  borderRadius: 0,
                  p: 1,
                  display: { xs: 'none', sm: 'inline-flex' },
                }}
                title="Admin Dashboard"
              >
                <AdminPanelSettingsOutlined fontSize="small" />
              </IconButton>
            )}

            <IconButton
              onClick={() => (user ? logout() : openAuthModal('login'))}
              sx={{
                color: '#F8F6F0',
                transition: 'color 0.3s ease',
                '&:hover': { color: '#C9A84C' },
              }}
              title={user ? `Logout ${user.name}` : 'Login'}
            >
              {user ? (
                <ExitToAppOutlined fontSize="medium" />
              ) : (
                <PersonOutlineOutlined fontSize="medium" />
              )}
            </IconButton>

            <IconButton
              onClick={() => setIsCartOpen(true)}
              sx={{
                color: '#F8F6F0',
                transition: 'color 0.3s ease',
                '&:hover': { color: '#C9A84C' },
              }}
            >
              <Badge
                badgeContent={cartCount}
                color="primary"
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: '#C9A84C',
                    color: '#0A0A0F',
                    fontFamily: '"Space Mono", monospace',
                    fontSize: '11px',
                  },
                }}
              >
                <ShoppingBagOutlined fontSize="medium" />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer Navigation */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: '280px',
            backgroundColor: '#0A0A0F',
            p: 3,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
          <IconButton onClick={handleDrawerToggle} sx={{ color: '#F8F6F0' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {navLinks.map((link) => (
            <ListItem key={link.title} disablePadding>
              <ListItemButton
                onClick={() => handleLinkClick(link.path)}
                sx={{
                  py: 2,
                  borderBottom: '1px solid rgba(201, 168, 76, 0.05)',
                }}
              >
                <ListItemText
                  primary={link.title}
                  primaryTypographyProps={{
                    sx: {
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: '20px',
                      letterSpacing: '0.1em',
                      color: location.pathname === link.path ? '#C9A84C' : '#F8F6F0',
                      textTransform: 'uppercase',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          {user?.role === 'admin' && (
            <ListItem disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate('/admin-dashboard');
                  setMobileOpen(false);
                }}
                sx={{ py: 2 }}
              >
                <ListItemText
                  primary="Admin Portal"
                  primaryTypographyProps={{
                    sx: {
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: '20px',
                      letterSpacing: '0.1em',
                      color: '#C9A84C',
                      textTransform: 'uppercase',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
    </>
  );
};
export default Navbar;
