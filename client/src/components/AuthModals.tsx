import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Tabs,
  Tab,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

export const AuthModals: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalTab,
    setAuthModalTab,
    login,
    register,
  } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleTabChange = (event: React.SyntheticEvent, newValue: 'login' | 'register') => {
    setAuthModalTab(newValue);
    setErrorMsg(null);
    clearForm();
  };

  const clearForm = () => {
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setErrorMsg(null);
    setSubmitting(true);
    try {
      await login(email, password);
      clearForm();
    } catch (err: any) {
      setErrorMsg(err.message || 'Login failed. Please check credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match.');
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    try {
      await register(name, email, password);
      clearForm();
    } catch (err: any) {
      setErrorMsg(err.message || 'Registration failed. Try a different email.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={isAuthModalOpen}
      onClose={closeAuthModal}
      maxWidth="xs"
      fullWidth
      sx={{ zIndex: 1500 }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1.5, position: 'absolute', right: 8, top: 8, zIndex: 10 }}>
        <IconButton onClick={closeAuthModal} sx={{ color: '#F8F6F0' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={{ p: { xs: 4, sm: 6 }, backgroundColor: '#0A0A0F' }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              fontSize: '32px',
              letterSpacing: '0.15em',
              mb: 1,
              color: '#F8F6F0',
            }}
          >
            MAISON HOROLOGY
          </Typography>
          <Typography variant="body2" sx={{ color: '#A8B2C1', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            registry entrance
          </Typography>
        </Box>

        <Tabs
          value={authModalTab}
          onChange={handleTabChange}
          centered
          sx={{ mb: 4 }}
        >
          <Tab label="Login" value="login" />
          <Tab label="Register" value="register" />
        </Tabs>

        {errorMsg && (
          <Alert
            severity="error"
            variant="outlined"
            sx={{
              mb: 3,
              borderRadius: 0,
              color: '#f44336',
              borderColor: '#f44336',
              fontFamily: '"Inter", sans-serif',
              fontSize: '13px',
              '& .MuiAlert-icon': {
                color: '#f44336',
              },
            }}
          >
            {errorMsg}
          </Alert>
        )}

        {authModalTab === 'login' ? (
          <Box component="form" onSubmit={handleLoginSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            <TextField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              InputLabelProps={{ style: { color: 'rgba(248, 246, 240, 0.4)', fontSize: '14px' } }}
              inputProps={{ style: { color: '#F8F6F0' } }}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              InputLabelProps={{ style: { color: 'rgba(248, 246, 240, 0.4)', fontSize: '14px' } }}
              inputProps={{ style: { color: '#F8F6F0' } }}
            />
            
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              sx={{
                py: 1.8,
                mt: 1,
                fontSize: '12px',
                backgroundColor: '#C9A84C',
                color: '#0A0A0F',
              }}
            >
              {submitting ? <CircularProgress size={18} sx={{ color: '#0A0A0F' }} /> : 'sign in'}
            </Button>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleRegisterSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3.5 }}>
            <TextField
              label="Full Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              fullWidth
              InputLabelProps={{ style: { color: 'rgba(248, 246, 240, 0.4)', fontSize: '14px' } }}
              inputProps={{ style: { color: '#F8F6F0' } }}
            />
            <TextField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              fullWidth
              InputLabelProps={{ style: { color: 'rgba(248, 246, 240, 0.4)', fontSize: '14px' } }}
              inputProps={{ style: { color: '#F8F6F0' } }}
            />
            <TextField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              fullWidth
              InputLabelProps={{ style: { color: 'rgba(248, 246, 240, 0.4)', fontSize: '14px' } }}
              inputProps={{ style: { color: '#F8F6F0' } }}
            />
            <TextField
              label="Confirm Password"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              fullWidth
              InputLabelProps={{ style: { color: 'rgba(248, 246, 240, 0.4)', fontSize: '14px' } }}
              inputProps={{ style: { color: '#F8F6F0' } }}
            />
            
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              sx={{
                py: 1.8,
                mt: 1,
                fontSize: '12px',
                backgroundColor: '#C9A84C',
                color: '#0A0A0F',
              }}
            >
              {submitting ? <CircularProgress size={18} sx={{ color: '#0A0A0F' }} /> : 'create account'}
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};
export default AuthModals;
