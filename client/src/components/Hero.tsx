import React, { useState, useEffect, useRef } from 'react';
import { Box, Button, Typography, Container, useMediaQuery, useTheme } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export const Hero: React.FC = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate normalized position from -0.5 to 0.5
      const x = (clientX / innerWidth) - 0.5;
      const y = (clientY / innerHeight) - 0.5;
      
      setCoords({ x, y });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isMobile]);

  // Interpolate rotation values based on mouse position or scroll fallback
  const rotateX = isMobile ? scrollY * -0.05 : coords.y * -30; // Max 30 degrees tilt
  const rotateY = isMobile ? scrollY * 0.05 : coords.x * 30;
  const glareX = isMobile ? 50 + scrollY * 0.1 : 50 + coords.x * 60; // Shift glare percentage
  const glareY = isMobile ? 50 + scrollY * 0.1 : 50 + coords.y * 60;

  // Generate 25 gold dust particles with random values
  const dustParticles = Array.from({ length: 25 }).map((_, i) => {
    const size = Math.random() * 3 + 1; // 1px to 4px
    const left = Math.random() * 100;    // 0% to 100%
    const top = Math.random() * 100;
    const delay = Math.random() * 8;     // 0s to 8s
    const duration = Math.random() * 12 + 8; // 8s to 20s
    return (
      <Box
        key={i}
        sx={{
          position: 'absolute',
          width: `${size}px`,
          height: `${size}px`,
          backgroundColor: '#C9A84C',
          borderRadius: '50%',
          left: `${left}%`,
          top: `${top}%`,
          opacity: 0,
          filter: 'blur(0.5px)',
          animation: `floatingDust ${duration}s infinite ease-in-out`,
          animationDelay: `${delay}s`,
          pointerEvents: 'none',
          '@keyframes floatingDust': {
            '0%': {
              transform: 'translateY(0) translateX(0) scale(1)',
              opacity: 0,
            },
            '30%': {
              opacity: Math.random() * 0.5 + 0.2,
            },
            '80%': {
              opacity: Math.random() * 0.5 + 0.2,
            },
            '100%': {
              transform: `translateY(-180px) translateX(${Math.random() * 80 - 40}px) scale(0.2)`,
              opacity: 0,
            },
          },
        }}
      />
    );
  });

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        background: 'radial-gradient(circle at 50% 50%, #10101A 0%, #0A0A0F 100%)',
        pt: '80px',
      }}
    >
      {/* Background Starry Dust Layer */}
      <Box sx={{ position: 'absolute', inset: 0, zIndex: 1 }}>{dustParticles}</Box>

      {/* Hero Layout Container */}
      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          alignItems: 'center',
          gap: 6,
          height: '100%',
        }}
      >
        {/* Left Side: Editorial Typography */}
        <Box sx={{ order: { xs: 2, md: 1 }, textAlign: { xs: 'center', md: 'left' } }}>
          {/* Thin Gold Horizontal Rule */}
          <Box
            sx={{
              width: '80px',
              height: '1px',
              backgroundColor: '#C9A84C',
              mb: 4,
              mx: { xs: 'auto', md: '0' },
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '54px', sm: '76px', md: '96px', lg: '110px' },
              lineHeight: 1.05,
              mb: 3,
              fontFamily: '"Cormorant Garamond", serif',
            }}
          >
            Time,<br />Elevated.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: '15px', md: '18px' },
              mb: 5,
              maxWidth: '460px',
              mx: { xs: 'auto', md: '0' },
              color: '#A8B2C1',
              fontWeight: 300,
            }}
          >
            A celestial curation of horological masterpieces, meticulously crafted to transcend generations. Floating beyond the bounds of gravity.
          </Typography>

          <Box
            sx={{
              display: 'flex',
              gap: 3,
              alignItems: 'center',
              justifyContent: { xs: 'center', md: 'flex-start' },
            }}
          >
            <Button
              variant="outlined"
              onClick={() => navigate('/catalog')}
              sx={{
                py: 1.8,
                px: 4.5,
                borderColor: '#C9A84C',
                color: '#C9A84C',
                fontSize: '13px',
              }}
            >
              Explore Collection
            </Button>
            <Typography
              component="a"
              href="#story"
              sx={{
                color: '#A8B2C1',
                textDecoration: 'none',
                fontSize: '13px',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                position: 'relative',
                py: 1,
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
              Our Story
            </Typography>
          </Box>
        </Box>

        {/* Right Side: 3D Parallax Floating Watch Face */}
        <Box
          sx={{
            order: { xs: 1, md: 2 },
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            perspective: '1200px', // Establishes 3D space
            height: { xs: '320px', md: '500px' },
          }}
        >
          {/* Parallax Container */}
          <Box
            sx={{
              position: 'relative',
              width: { xs: '260px', sm: '320px', md: '400px' },
              height: { xs: '260px', sm: '320px', md: '400px' },
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
              transition: isMobile ? 'none' : 'transform 0.1s ease-out',
              animation: isMobile ? 'floatingBreathing 6s infinite ease-in-out' : 'floatingBreathing 8s infinite ease-in-out',
              '@keyframes floatingBreathing': {
                '0%, 100%': {
                  translate: '0 0px',
                },
                '50%': {
                  translate: '0 -15px',
                },
              },
            }}
          >
            {/* Ambient Radial Glare Ring (Champagne Aura) */}
            <Box
              sx={{
                position: 'absolute',
                inset: '-20px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(201, 168, 76, 0.08) 0%, rgba(0,0,0,0) 70%)',
                transform: 'translateZ(-30px)',
                pointerEvents: 'none',
              }}
            />

            {/* Watch Face Frame */}
            <Box
              sx={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                backgroundImage: 'url("https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 30px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(201, 168, 76, 0.15)',
                transform: 'translateZ(20px)',
                position: 'relative',
                overflow: 'hidden',
                border: '1px solid rgba(201, 168, 76, 0.25)',
                '&::after': {
                  // Glare Overlay that shifts dynamically
                  content: '""',
                  position: 'absolute',
                  inset: 0,
                  background: `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 50%, rgba(0, 0, 0, 0.4) 100%)`,
                  mixBlendMode: 'overlay',
                  pointerEvents: 'none',
                  transition: isMobile ? 'none' : 'background 0.1s ease-out',
                },
              }}
            />

            {/* Overlay Ring detailing */}
            <Box
              sx={{
                position: 'absolute',
                inset: '10px',
                borderRadius: '50%',
                border: '1.5px solid rgba(201, 168, 76, 0.15)',
                transform: 'translateZ(40px)',
                pointerEvents: 'none',
              }}
            />
          </Box>
        </Box>
      </Container>

      {/* Decorative Gold Side Gradients */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '150px',
          background: 'linear-gradient(to top, #0A0A0F 0%, rgba(10, 10, 15, 0) 100%)',
          zIndex: 3,
        }}
      />
    </Box>
  );
};
export default Hero;
