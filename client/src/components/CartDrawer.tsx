import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  List,
  ListItem,
  Avatar,
  Button,
  Divider,
} from '@mui/material';
import {
  Close as CloseIcon,
  DeleteOutline as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingBagOutlined,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    cartCount,
  } = useCart();

  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(cartTotal);

  return (
    <Drawer
      anchor="right"
      open={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      sx={{
        zIndex: 1400, // Make sure it sits above the fixed Navbar
      }}
      PaperProps={{
        sx: {
          width: { xs: '100%', sm: '420px' },
          backgroundColor: '#0A0A0F',
          p: 4,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        },
      }}
    >
      {/* Header */}
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <ShoppingBagOutlined sx={{ color: '#C9A84C' }} />
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: '24px',
                letterSpacing: '0.05em',
                color: '#F8F6F0',
              }}
            >
              Your Bag ({cartCount})
            </Typography>
          </Box>
          <IconButton onClick={() => setIsCartOpen(false)} sx={{ color: '#F8F6F0' }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2, borderColor: 'rgba(201, 168, 76, 0.1)' }} />

        {/* Cart List */}
        {cart.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 12,
              textAlign: 'center',
            }}
          >
            <ShoppingBagOutlined sx={{ fontSize: '48px', color: 'rgba(168, 178, 193, 0.2)', mb: 3 }} />
            <Typography variant="body1" sx={{ color: '#A8B2C1', mb: 4 }}>
              Your shopping bag is empty.
            </Typography>
            <Button
              variant="outlined"
              onClick={() => setIsCartOpen(false)}
              sx={{
                borderColor: '#C9A84C',
                color: '#C9A84C',
                fontSize: '11px',
              }}
            >
              Continue Exploring
            </Button>
          </Box>
        ) : (
          <List sx={{ overflowY: 'auto', maxHeight: 'calc(100vh - 350px)', pr: 1 }}>
            {cart.map((item) => (
              <ListItem
                key={item.product}
                disableGutters
                sx={{
                  display: 'grid',
                  gridTemplateColumns: '80px 1fr auto',
                  alignItems: 'center',
                  gap: 2,
                  py: 2.5,
                  borderBottom: '1px solid rgba(201, 168, 76, 0.05)',
                }}
              >
                {/* Watch Avatar */}
                <Avatar
                  src={item.imageUrl}
                  variant="square"
                  sx={{
                    width: '80px',
                    height: '80px',
                    border: '1px solid rgba(201, 168, 76, 0.1)',
                  }}
                />

                {/* Details */}
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: '"Cormorant Garamond", serif',
                      fontSize: '17px',
                      color: '#F8F6F0',
                      lineHeight: 1.2,
                      mb: 0.5,
                    }}
                  >
                    {item.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontFamily: '"Space Mono", monospace',
                      fontSize: '13px',
                      color: '#C9A84C',
                      mb: 1.5,
                    }}
                  >
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      maximumFractionDigits: 0,
                    }).format(item.price)}
                  </Typography>

                  {/* Quantity Controls */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => updateQuantity(item.product, item.quantity - 1)}
                      sx={{
                        color: '#A8B2C1',
                        border: '1px solid rgba(168, 178, 193, 0.2)',
                        borderRadius: 0,
                        p: 0.2,
                      }}
                    >
                      <RemoveIcon fontSize="inherit" />
                    </IconButton>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: '"Space Mono", monospace',
                        fontSize: '13px',
                        px: 1,
                        color: '#F8F6F0',
                      }}
                    >
                      {item.quantity}
                    </Typography>
                    <IconButton
                      size="small"
                      onClick={() => updateQuantity(item.product, item.quantity + 1)}
                      sx={{
                        color: '#A8B2C1',
                        border: '1px solid rgba(168, 178, 193, 0.2)',
                        borderRadius: 0,
                        p: 0.2,
                      }}
                    >
                      <AddIcon fontSize="inherit" />
                    </IconButton>
                  </Box>
                </Box>

                {/* Remove Icon */}
                <IconButton
                  onClick={() => removeFromCart(item.product)}
                  sx={{
                    color: 'rgba(168, 178, 193, 0.4)',
                    '&:hover': { color: '#ef5350' },
                    alignSelf: 'start',
                    pt: 1,
                  }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </ListItem>
            ))}
          </List>
        )}
      </Box>

      {/* Footer Section */}
      {cart.length > 0 && (
        <Box sx={{ mt: 'auto', pt: 3 }}>
          <Divider sx={{ mb: 3, borderColor: 'rgba(201, 168, 76, 0.1)' }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="body1" sx={{ color: '#A8B2C1', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Subtotal
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontFamily: '"Space Mono", monospace',
                color: '#F8F6F0',
                fontWeight: 500,
              }}
            >
              {formattedTotal}
            </Typography>
          </Box>

          <Typography variant="body2" sx={{ color: '#7c8a9e', fontSize: '12px', mb: 4, display: 'block' }}>
            Tax and shipping fees calculated at checkout.
          </Typography>

          <Button
            onClick={handleCheckoutClick}
            variant="contained"
            fullWidth
            sx={{
              py: 2,
              fontSize: '13px',
              backgroundColor: '#C9A84C',
              color: '#0A0A0F',
            }}
          >
            Proceed to Registry
          </Button>
        </Box>
      )}
    </Drawer>
  );
};
export default CartDrawer;
