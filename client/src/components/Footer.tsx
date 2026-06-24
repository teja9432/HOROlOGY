import React, { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, Button, IconButton, Link } from '@mui/material';
import { Instagram, Twitter, Facebook, Pinterest } from '@mui/icons-material';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <Box
      id="story"
      sx={{
        backgroundColor: '#07070B',
        borderTop: '1px solid rgba(201, 168, 76, 0.1)',
        pt: 10,
        pb: 5,
        mt: 12,
        color: '#A8B2C1',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={8}>
          {/* Newsletter Column */}
          <Grid item xs={12} md={5}>
            <Typography
              variant="h4"
              sx={{
                color: '#F8F6F0',
                mb: 3,
                fontSize: { xs: '24px', md: '32px' },
              }}
            >
              Join the Circle
            </Typography>
            <Typography variant="body2" sx={{ mb: 4, maxWidth: '400px' }}>
              Subscribe to receive exclusive access to private collection releases, horological insights, and private invitations.
            </Typography>
            
            {subscribed ? (
              <Typography variant="body2" sx={{ color: '#C9A84C', fontStyle: 'italic' }}>
                Thank you. You have been added to the registry.
              </Typography>
            ) : (
              <Box component="form" onSubmit={handleSubscribe} sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  placeholder="Enter email address"
                  size="small"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  sx={{
                    flexGrow: 1,
                    '& .MuiInputBase-input': {
                      color: '#F8F6F0',
                      fontSize: '14px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    },
                  }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  sx={{
                    px: 3,
                    fontSize: '12px',
                    backgroundColor: '#C9A84C',
                    color: '#0A0A0F',
                  }}
                >
                  Register
                </Button>
              </Box>
            )}
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} md={3} offset={{ md: 1 }}>
            <Typography
              variant="overline"
              sx={{
                color: '#C9A84C',
                mb: 3,
                display: 'block',
                fontWeight: 600,
              }}
            >
              Collections
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="/catalog" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Grand Complications
              </Link>
              <Link href="/catalog" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Sports Chronographs
              </Link>
              <Link href="/catalog" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Heritage Dress Watches
              </Link>
              <Link href="/catalog" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Openworked Skeleton
              </Link>
            </Box>
          </Grid>

          {/* Maison Links */}
          <Grid item xs={6} md={3}>
            <Typography
              variant="overline"
              sx={{
                color: '#C9A84C',
                mb: 3,
                display: 'block',
                fontWeight: 600,
              }}
            >
              The Maison
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="#story" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Our Heritage
              </Link>
              <Link href="#story" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Artisanal Craft
              </Link>
              <Link href="#story" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Service & Care
              </Link>
              <Link href="#story" sx={{ color: '#A8B2C1', textDecoration: 'none', '&:hover': { color: '#C9A84C' } }}>
                Boutiques
              </Link>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom Bar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(201, 168, 76, 0.05)',
            mt: 8,
            pt: 4,
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ fontSize: '11px' }}>
            &copy; {new Date().getFullYear()} HOROLOGY SA. All Rights Reserved.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <IconButton href="#" sx={{ color: '#A8B2C1', '&:hover': { color: '#C9A84C' }, p: 0.5 }}>
              <Instagram fontSize="small" />
            </IconButton>
            <IconButton href="#" sx={{ color: '#A8B2C1', '&:hover': { color: '#C9A84C' }, p: 0.5 }}>
              <Twitter fontSize="small" />
            </IconButton>
            <IconButton href="#" sx={{ color: '#A8B2C1', '&:hover': { color: '#C9A84C' }, p: 0.5 }}>
              <Facebook fontSize="small" />
            </IconButton>
            <IconButton href="#" sx={{ color: '#A8B2C1', '&:hover': { color: '#C9A84C' }, p: 0.5 }}>
              <Pinterest fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
export default Footer;
