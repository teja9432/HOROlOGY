import React from 'react';
import { Box, Typography } from '@mui/material';

const brands = [
  'ROLEX',
  'PATEK PHILIPPE',
  'AUDEMARS PIGUET',
  'OMEGA',
  'IWC SCHAFFHAUSEN',
  'TAG HEUER',
  'BREITLING',
  'HUBLOT',
  'VACHERON CONSTANTIN',
];

export const BrandCarousel: React.FC = () => {
  // Render list twice to ensure seamless infinite looping scroll
  const marqueeItems = [...brands, ...brands];

  return (
    <Box
      sx={{
        width: '100%',
        backgroundColor: '#09090D',
        borderTop: '1px solid rgba(201, 168, 76, 0.1)',
        borderBottom: '1px solid rgba(201, 168, 76, 0.1)',
        py: 4,
        overflow: 'hidden',
        position: 'relative',
        '&::before, &::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          width: '100px',
          height: '100%',
          zIndex: 2,
          pointerEvents: 'none',
        },
        '&::before': {
          left: 0,
          background: 'linear-gradient(to right, #0A0A0F 0%, rgba(10, 10, 15, 0) 100%)',
        },
        '&::after': {
          right: 0,
          background: 'linear-gradient(to left, #0A0A0F 0%, rgba(10, 10, 15, 0) 100%)',
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          width: 'max-content',
          animation: 'scrollMarquee 25s linear infinite',
          '@keyframes scrollMarquee': {
            '0%': {
              transform: 'translateX(0)',
            },
            '100%': {
              transform: 'translateX(-50%)',
            },
          },
        }}
      >
        {marqueeItems.map((brand, index) => (
          <Typography
            key={index}
            variant="h4"
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              fontWeight: 300,
              fontSize: { xs: '20px', md: '28px' },
              letterSpacing: '0.3em',
              color: 'rgba(201, 168, 76, 0.35)',
              mx: { xs: 4, md: 8 },
              whiteSpace: 'nowrap',
              transition: 'all 0.3s ease',
              cursor: 'default',
              '&:hover': {
                color: '#C9A84C',
                textShadow: '0 0 10px rgba(201, 168, 76, 0.4)',
                transform: 'scale(1.05)',
              },
            }}
          >
            {brand}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};
export default BrandCarousel;
