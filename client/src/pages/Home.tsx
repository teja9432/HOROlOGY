import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Container, Grid, Typography, Button, CircularProgress } from '@mui/material';
import Hero from '../components/Hero';
import BrandCarousel from '../components/BrandCarousel';
import ProductCard from '../components/ProductCard';

export const Home: React.FC = () => {
  const [featuredWatches, setFeaturedWatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWatches = async () => {
      try {
        const response = await axios.get('/api/products');
        // Get the first 3 watches as featured items
        setFeaturedWatches(response.data.slice(0, 3));
      } catch (err) {
        console.warn('⚠️ Server offline, loading home page watches from local memory...');
        // Local fallback list
        const localFeatured = [
          {
            _id: 'prod_1',
            name: 'Celestial Grand Complications',
            brand: 'Patek Philippe',
            description: 'An astronomical masterpiece featuring a rotating sky chart of the Northern Hemisphere, tracking the orbit and phases of the moon.',
            price: 345000,
            imageUrl: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800',
            movement: 'Automatic',
            caseMaterial: 'Platinum',
            stock: 5,
            specs: { waterResistance: '30m', diameter: '44mm', powerReserve: '48 Hours' },
            sku: 'PP-CELESTIAL-99',
          },
          {
            _id: 'prod_2',
            name: 'Royal Oak Double Balance Wheel',
            brand: 'Audemars Piguet',
            description: 'The Royal Oak Double Balance Wheel Openworked tackles stabilizing issues by fixing a second balance wheel and balance-spring assembly on the same axis.',
            price: 135000,
            imageUrl: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=800',
            movement: 'Automatic',
            caseMaterial: 'Rose Gold',
            stock: 4,
            specs: { waterResistance: '50m', diameter: '41mm', powerReserve: '45 Hours' },
            sku: 'AP-RO-DBW-41',
          },
          {
            _id: 'prod_3',
            name: 'Cosmograph Daytona Eye of the Tiger',
            brand: 'Rolex',
            description: 'Crafted in 18ct yellow gold, featuring a dial paved with black lacquer and diamonds resembling the tiger stripe pattern, with a diamond-set bezel.',
            price: 189000,
            imageUrl: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800',
            movement: 'Automatic',
            caseMaterial: 'Gold',
            stock: 3,
            specs: { waterResistance: '100m', diameter: '40mm', powerReserve: '72 Hours' },
            sku: 'RLX-DAYTONA-虎',
          },
        ];
        setFeaturedWatches(localFeatured);
      } finally {
        setLoading(false);
      }
    };
    fetchWatches();
  }, []);

  return (
    <Box sx={{ width: '100%', overflowX: 'hidden' }}>
      {/* 1. Flagship Hero Section */}
      <Hero />

      {/* 2. Infinite Brand Marquee */}
      <BrandCarousel />

      {/* 3. Editorial Editorial Introduction */}
      <Container maxWidth="md" sx={{ my: { xs: 10, md: 16 }, textAlign: 'center' }}>
        <Typography
          variant="overline"
          sx={{
            color: '#C9A84C',
            letterSpacing: '0.3em',
            mb: 2.5,
            display: 'block',
          }}
        >
          the art of fine watchmaking
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: { xs: '32px', sm: '46px', md: '56px' },
            lineHeight: 1.25,
            color: '#F8F6F0',
            mb: 4,
          }}
        >
          Time is not measured, it is curated.
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: '#A8B2C1',
            fontSize: { xs: '15px', md: '17px' },
            lineHeight: 1.8,
            fontWeight: 300,
            maxWidth: '680px',
            mx: 'auto',
          }}
        >
          Maison HOROLOGY houses the worlds most sought-after horological marvels. Every timepiece in our inventory is hand-selected, verified by our master watchmakers, and delivered in a customized space-weight box designed to feel weightless.
        </Typography>
      </Container>

      {/* 4. Featured Grid (3-column) */}
      <Container maxWidth="lg" sx={{ mb: 14 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6 }}>
          <Box>
            <Typography
              variant="overline"
              sx={{ color: '#C9A84C', letterSpacing: '0.25em', display: 'block', mb: 1 }}
            >
              selected timepieces
            </Typography>
            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: { xs: '28px', md: '42px' },
                color: '#F8F6F0',
              }}
            >
              Featured Collection
            </Typography>
          </Box>
          <Button
            component="a"
            href="/catalog"
            variant="outlined"
            sx={{
              py: 1,
              px: 3,
              fontSize: '11px',
              borderColor: '#C9A84C',
              color: '#C9A84C',
              display: { xs: 'none', sm: 'inline-flex' },
            }}
          >
            view catalog
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 12 }}>
            <CircularProgress sx={{ color: '#C9A84C' }} />
          </Box>
        ) : (
          <Grid container spacing={4}>
            {featuredWatches.map((watch) => (
              <Grid item xs={12} sm={6} md={4} key={watch._id}>
                <ProductCard product={watch} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      {/* 5. Editorial Banner Box */}
      <Box
        sx={{
          width: '100%',
          height: '400px',
          backgroundImage: 'linear-gradient(rgba(10, 10, 15, 0.7), rgba(10, 10, 15, 0.75)), url("https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=1600")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed', // Parallax scroll background
          display: 'flex',
          alignItems: 'center',
          borderTop: '1px solid rgba(201, 168, 76, 0.1)',
          borderBottom: '1px solid rgba(201, 168, 76, 0.1)',
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography
            variant="h3"
            sx={{
              fontFamily: '"Cormorant Garamond", serif',
              color: '#F8F6F0',
              fontSize: { xs: '30px', md: '48px' },
              mb: 3,
            }}
          >
            The Pursuit of Perpetual Motion
          </Typography>
          <Typography variant="body1" sx={{ color: '#A8B2C1', mb: 4, maxWidth: '600px', mx: 'auto' }}>
            We invite you to experience the finest complications, handworked balance wheels, and legendary mechanics from Switzerland and Germany.
          </Typography>
          <Button
            href="/catalog"
            variant="contained"
            sx={{
              backgroundColor: '#C9A84C',
              color: '#0A0A0F',
              py: 1.5,
              px: 4.5,
              fontSize: '12px',
            }}
          >
            Request Private Consultation
          </Button>
        </Container>
      </Box>
    </Box>
  );
};
export default Home;
