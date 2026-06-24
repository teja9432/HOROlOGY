import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ShoppingBagOutlined, VisibilityOutlined } from '@mui/icons-material';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    brand: string;
    price: number;
    imageUrl: string;
    movement: string;
    caseMaterial: string;
    stock: number;
    specs: {
      waterResistance: string;
      diameter: string;
      powerReserve: string;
    };
    sku: string;
  };
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const formattedPrice = new Intl.NumberFormat('inr', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <Card
      sx={{
        position: 'relative',
        height: '460px',
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        '&:hover .hover-overlay': {
          opacity: 1,
          transform: 'translateY(0)',
        },
        '&:hover .product-media': {
          transform: 'scale(1.08)',
        },
      }}
    >
      {/* Product Image */}
      <CardMedia
        className="product-media"
        component="img"
        image={product.imageUrl}
        alt={product.name}
        sx={{
          height: '100%',
          width: '100%',
          objectFit: 'cover',
          transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Static Default Bottom Overlay (Always visible on mobile or fallback) */}
      <Box
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          p: 2.5,
          background: 'linear-gradient(to top, rgba(10, 10, 15, 0.95) 0%, rgba(10, 10, 15, 0) 100%)',
          zIndex: 1,
        }}
      >
        <Typography
          variant="caption"
          sx={{
            color: '#C9A84C',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            fontWeight: 500,
            display: 'block',
            mb: 0.5,
          }}
        >
          {product.brand}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '20px',
            color: '#F8F6F0',
            lineHeight: 1.2,
            mb: 0.5,
          }}
        >
          {product.name}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: '#F8F6F0',
            fontSize: '13px',
            fontFamily: '"Space Mono", monospace',
            display: 'block',
          }}
        >
          {formattedPrice}
        </Typography>
      </Box>

      {/* Hover Reveal Overlay (Fades/Slides up on desktop hover) */}
      <Box
        className="hover-overlay"
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(10, 10, 15, 0.92)',
          zIndex: 2,
          opacity: 0,
          transform: 'translateY(15px)',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          p: 4,
          textAlign: 'center',
        }}
      >
        {/* Decorative Gold Badge */}
        <Box
          sx={{
            width: '35px',
            height: '1px',
            backgroundColor: '#C9A84C',
            mb: 2,
          }}
        />

        <Typography
          variant="overline"
          sx={{
            color: '#C9A84C',
            letterSpacing: '0.2em',
            fontSize: '11px',
            mb: 1.5,
          }}
        >
          {product.brand}
        </Typography>

        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '26px',
            color: '#F8F6F0',
            mb: 1.5,
            lineHeight: 1.2,
          }}
        >
          {product.name}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: '#A8B2C1',
            fontSize: '12px',
            mb: 1,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {product.movement} &bull; {product.caseMaterial}
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontFamily: '"Space Mono", monospace',
            color: '#F8F6F0',
            fontSize: '16px',
            mb: 4,
          }}
        >
          {formattedPrice}
        </Typography>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, width: '100%', maxWidth: '200px' }}>
          <Button
            variant="contained"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            startIcon={<ShoppingBagOutlined />}
            sx={{
              py: 1.2,
              fontSize: '11px',
              backgroundColor: '#C9A84C',
              color: '#0A0A0F',
            }}
          >
            Add to Cart
          </Button>

          <Button
            component={Link}
            to={`/product/${product._id}`}
            variant="outlined"
            startIcon={<VisibilityOutlined />}
            sx={{
              py: 1.2,
              fontSize: '11px',
              borderColor: 'rgba(168, 178, 193, 0.4)',
              color: '#A8B2C1',
              '&:hover': {
                borderColor: '#F8F6F0',
                color: '#F8F6F0',
                backgroundColor: 'rgba(248, 246, 240, 0.05)',
              },
            }}
          >
            Details
          </Button>
        </Box>
      </Box>
    </Card>
  );
};
export default ProductCard;
