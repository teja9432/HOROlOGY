import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Tabs,
  Tab,
  IconButton,
  Divider,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingBagOutlined,
  FavoriteBorderOutlined,
  ArrowBackIosOutlined,
} from '@mui/icons-material';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const LOCAL_PRODUCTS = [
  {
    _id: 'prod_1',
    name: 'Neo Classic Quartz',
    brand: 'Titan',
    description: 'Elegant dress watch featuring a deep blue dial, silver-tone hands, and a premium brown leather strap.',
    price: 2495,
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Brass',
    stock: 15,
    specs: { waterResistance: '50m', diameter: '41mm', powerReserve: 'Battery Powered' },
    sku: 'TTN-NEO-CLS-41'
  },
  {
    _id: 'prod_2',
    name: 'Regalia Chronograph',
    brand: 'Titan',
    description: 'Sophisticated multi-function watch with a jet black dial, stainless steel bracelet, and subtle gold accents.',
    price: 2995,
    imageUrl: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Stainless Steel',
    stock: 8,
    specs: { waterResistance: '50m', diameter: '43mm', powerReserve: 'Battery Powered' },
    sku: 'TTN-REG-CHRN-43'
  },
  {
    _id: 'prod_3',
    name: 'Karishma Gold',
    brand: 'Titan',
    description: 'A timeless classic featuring a champagne dial with a day-date indicator, housed in a polished gold-plated case.',
    price: 1995,
    imageUrl: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Metal',
    stock: 12,
    specs: { waterResistance: '30m', diameter: '38mm', powerReserve: 'Battery Powered' },
    sku: 'TTN-KRS-GLD-38'
  },
  {
    _id: 'prod_4',
    name: 'Stunner Sport',
    brand: 'Fastrack',
    description: 'Bold and rugged analog-digital watch featuring a matte black resin strap, neon green hands, and a sporty dial layout.',
    price: 1845,
    imageUrl: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Plastic',
    stock: 25,
    specs: { waterResistance: '100m', diameter: '45mm', powerReserve: 'Battery Powered' },
    sku: 'FTR-STN-SPT-45'
  },
  {
    _id: 'prod_5',
    name: 'Casual Vibe',
    brand: 'Fastrack',
    description: 'Trendy and lightweight watch with a unique asymmetric gray dial, mineral glass, and a comfortable silicone strap.',
    price: 1595,
    imageUrl: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Plastic',
    stock: 20,
    specs: { waterResistance: '30m', diameter: '42mm', powerReserve: 'Battery Powered' },
    sku: 'FTR-CSL-VIB-42'
  },
  {
    _id: 'prod_6',
    name: 'Volt Chrono Style',
    brand: 'Fastrack',
    description: 'An edgy design showcasing a textured silver-toned dial, integrated blue leather strap, and distinct numeric indices.',
    price: 2250,
    imageUrl: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Metal',
    stock: 14,
    specs: { waterResistance: '50m', diameter: '44mm', powerReserve: 'Battery Powered' },
    sku: 'FTR-VLT-CHRN-44'
  },
  {
    _id: 'prod_7',
    name: 'Volt Analog-Digital',
    brand: 'Sonata',
    description: 'A tough, military-inspired watch with double-time formats, alarm functionalities, and an olive green heavy-duty strap.',
    price: 1699,
    imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Resin',
    stock: 18,
    specs: { waterResistance: '30m', diameter: '46mm', powerReserve: 'Battery Powered' },
    sku: 'SNT-VLT-ADG-46'
  },
  {
    _id: 'prod_8',
    name: 'Formal Elegance',
    brand: 'Sonata',
    description: 'Sleek and professional daily wear piece equipped with a polished steel metal chain and a crisp white minimal dial.',
    price: 1550,
    imageUrl: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800',
    movement: 'Quartz',
    caseMaterial: 'Metal',
    stock: 30,
    specs: { waterResistance: '30m', diameter: '39mm', powerReserve: 'Battery Powered' },
    sku: 'SNT-FRM-ELG-39'
  },
  {
    _id: 'prod_9',
    name: 'Kohinoor Mechanical',
    brand: 'HMT',
    description: 'The iconic vintage hand-wound timepiece from India, showcasing a stunning sunburst saffron dial and retro steel indices.',
    price: 2500,
    imageUrl: 'https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&q=80&w=800',
    movement: 'Mechanical Hand-Wound',
    caseMaterial: 'Stainless Steel',
    stock: 5,
    specs: { waterResistance: 'Dust Proof', diameter: '36mm', powerReserve: '38 Hours' },
    sku: 'HMT-KHN-SAF-36'
  },
  {
    _id: 'prod_10',
    name: 'Janata Classic',
    brand: 'HMT',
    description: 'A heritage collector\'s choice featuring elegant Devanagari script layout on a clean white face with fine blue hands.',
    price: 2750,
    imageUrl: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&q=80&w=800',
    movement: 'Mechanical Hand-Wound',
    caseMaterial: 'Stainless Steel',
    stock: 3,
    specs: { waterResistance: 'Dust Proof', diameter: '35mm', powerReserve: '38 Hours' },
    sku: 'HMT-JNT-DVG-35'
  },
  {
    _id: 'prod_11',
    name: 'Pilot Mechanical',
    brand: 'HMT',
    description: 'Vintage aviation aesthetic featuring a stealth matte black dial, high-contrast luminous numbering, and a paratrooper design.',
    price: 2900,
    imageUrl: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800',
    movement: 'Mechanical Hand-Wound',
    caseMaterial: 'Stainless Steel',
    stock: 4,
    specs: { waterResistance: 'Dust Proof', diameter: '35.5mm', powerReserve: '38 Hours' },
    sku: 'HMT-PLT-BLK-35'
  }
];

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<any | null>(null);
  const [related, setRelated] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const loadProductData = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/products/${id}`);
        setProduct(response.data);

        // Fetch related products (same brand, filter out current one)
        const relResponse = await axios.get('/api/products', {
          params: { brand: response.data.brand },
        });
        setRelated(relResponse.data.filter((p: any) => p._id !== id).slice(0, 3));
      } catch (err) {
        console.warn('⚠️ Server offline, parsing product from local memory...');
        const selected = LOCAL_PRODUCTS.find((p) => p._id === id);
        if (selected) {
          setProduct(selected);
          // Find matching brand related watches in local memory
          const brandRelated = LOCAL_PRODUCTS.filter(
            (p) => p.brand === selected.brand && p._id !== id
          ).slice(0, 3);
          setRelated(brandRelated);
        }
      } finally {
        setLoading(false);
      }
    };
    if (id) loadProductData();
  }, [id]);

  const handleQuantityIncrease = () => {
    setQuantity((q) => Math.min(product?.stock || 99, q + 1));
  };

  const handleQuantityDecrease = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress sx={{ color: '#C9A84C' }} />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ textAlign: 'center', py: 20 }}>
        <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', mb: 3 }}>
          Timepiece Not Found
        </Typography>
        <Button variant="outlined" component={Link} to="/catalog" sx={{ color: '#C9A84C', borderColor: '#C9A84C' }}>
          Back to Catalog
        </Button>
      </Box>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <Box sx={{ pt: '130px', pb: 12 }}>
      <Container maxWidth="lg">
        {/* Back Link */}
        <Box sx={{ mb: 6 }}>
          <Button
            component={Link}
            to="/catalog"
            startIcon={<ArrowBackIosOutlined sx={{ fontSize: '12px !important' }} />}
            sx={{
              color: '#A8B2C1',
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              p: 0,
              minWidth: 0,
              '&:hover': { color: '#C9A84C', backgroundColor: 'transparent' },
            }}
          >
            back to catalog
          </Button>
        </Box>

        {/* Main Grid Product Details */}
        <Grid container spacing={{ xs: 6, md: 10 }} sx={{ mb: 10 }}>
          {/* Left Watch Image */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                width: '100%',
                height: { xs: '350px', sm: '500px' },
                border: '1px solid rgba(201, 168, 76, 0.15)',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#111118',
                overflow: 'hidden',
              }}
            >
              <Box
                component="img"
                src={product.imageUrl}
                alt={product.name}
                sx={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                  },
                }}
              />
              {/* Gold Glare Aura */}
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.2) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </Box>
          </Grid>

          {/* Right Text Details & Purchase Controls */}
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Typography
              variant="overline"
              sx={{
                color: '#C9A84C',
                letterSpacing: '0.25em',
                fontSize: '13px',
                mb: 1.5,
                fontWeight: 500,
                display: 'block',
              }}
            >
              {product.brand}
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: { xs: '36px', sm: '48px' },
                mb: 2.5,
                color: '#F8F6F0',
                lineHeight: 1.15,
              }}
            >
              {product.name}
            </Typography>

            <Typography
              variant="caption"
              sx={{
                fontFamily: '"Space Mono", monospace',
                fontSize: '13px',
                color: 'rgba(168, 178, 193, 0.6)',
                display: 'block',
                mb: 4,
              }}
            >
              SKU: {product.sku}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                fontFamily: '"Space Mono", monospace',
                color: '#F8F6F0',
                fontSize: { xs: '26px', sm: '32px' },
                mb: 4,
                fontWeight: 400,
              }}
            >
              {formattedPrice}
            </Typography>

            <Typography variant="body1" sx={{ color: '#A8B2C1', mb: 5, fontSize: '15px', lineHeight: 1.8 }}>
              {product.description}
            </Typography>

            {/* Quantity Selector & Action CTA Row */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3.5, mb: 4, flexWrap: 'wrap' }}>
              {/* Quantity */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  border: '1px solid rgba(201, 168, 76, 0.25)',
                  px: 1,
                  py: 0.5,
                }}
              >
                <IconButton size="small" onClick={handleQuantityDecrease} sx={{ color: '#A8B2C1' }}>
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: '"Space Mono", monospace',
                    fontSize: '14px',
                    px: 3,
                    color: '#F8F6F0',
                  }}
                >
                  {quantity}
                </Typography>
                <IconButton size="small" onClick={handleQuantityIncrease} sx={{ color: '#A8B2C1' }}>
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>

              {/* Add to Cart */}
              <Button
                variant="contained"
                onClick={() => addToCart(product, quantity)}
                startIcon={<ShoppingBagOutlined />}
                disabled={product.stock <= 0}
                sx={{
                  py: 1.8,
                  px: 4.5,
                  fontSize: '12px',
                  backgroundColor: '#C9A84C',
                  color: '#0A0A0F',
                  flexGrow: { xs: 1, sm: 0 },
                }}
              >
                {product.stock > 0 ? 'request registration' : 'Out of Stock'}
              </Button>

              {/* Wishlist */}
              <IconButton
                sx={{
                  color: '#A8B2C1',
                  border: '1px solid rgba(168, 178, 193, 0.2)',
                  borderRadius: 0,
                  p: 1.6,
                  '&:hover': { borderColor: '#C9A84C', color: '#C9A84C' },
                }}
              >
                <FavoriteBorderOutlined fontSize="small" />
              </IconButton>
            </Box>

            {/* Availability */}
            <Typography variant="caption" sx={{ color: product.stock > 0 ? '#81c784' : '#e57373', fontSize: '12px' }}>
              &bull; {product.stock > 0 ? `Sealed Vault Stock Available: ${product.stock} units` : 'Reservations locked: Currently Out of Stock'}
            </Typography>
          </Grid>
        </Grid>

        {/* Tabbed Info Details (Specification, Warranty, Description) */}
        <Box sx={{ width: '100%', mb: 12 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{
              borderBottom: '1px solid rgba(201, 168, 76, 0.1)',
              mb: 4,
            }}
          >
            <Tab label="TECHNICAL SPECIFICATIONS" value={0} />
            <Tab label="WARRANTY & SERVICING" value={1} />
          </Tabs>

          {/* Technical Specifications Tab */}
          {activeTab === 0 && (
            <TableContainer sx={{ maxWidth: '650px', backgroundColor: 'transparent' }}>
              <Table size="small">
                <TableBody>
                  <TableRow sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.03)', py: 2 } }}>
                    <TableCell sx={{ color: '#C9A84C', fontWeight: 500, pl: 0, fontSize: '13px' }}>BRAND</TableCell>
                    <TableCell sx={{ color: '#F8F6F0', fontSize: '13px' }}>{product.brand}</TableCell>
                  </TableRow>
                  <TableRow sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.03)', py: 2 } }}>
                    <TableCell sx={{ color: '#C9A84C', fontWeight: 500, pl: 0, fontSize: '13px' }}>MODEL</TableCell>
                    <TableCell sx={{ color: '#F8F6F0', fontSize: '13px' }}>{product.name}</TableCell>
                  </TableRow>
                  <TableRow sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.03)', py: 2 } }}>
                    <TableCell sx={{ color: '#C9A84C', fontWeight: 500, pl: 0, fontSize: '13px' }}>CALIBER MOVEMENT</TableCell>
                    <TableCell sx={{ color: '#F8F6F0', fontSize: '13px' }}>{product.movement}</TableCell>
                  </TableRow>
                  <TableRow sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.03)', py: 2 } }}>
                    <TableCell sx={{ color: '#C9A84C', fontWeight: 500, pl: 0, fontSize: '13px' }}>CASE MATERIAL</TableCell>
                    <TableCell sx={{ color: '#F8F6F0', fontSize: '13px' }}>{product.caseMaterial}</TableCell>
                  </TableRow>
                  <TableRow sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.03)', py: 2 } }}>
                    <TableCell sx={{ color: '#C9A84C', fontWeight: 500, pl: 0, fontSize: '13px' }}>DIAMETER</TableCell>
                    <TableCell sx={{ color: '#F8F6F0', fontSize: '13px' }}>{product.specs?.diameter}</TableCell>
                  </TableRow>
                  <TableRow sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.03)', py: 2 } }}>
                    <TableCell sx={{ color: '#C9A84C', fontWeight: 500, pl: 0, fontSize: '13px' }}>POWER RESERVE</TableCell>
                    <TableCell sx={{ color: '#F8F6F0', fontSize: '13px' }}>{product.specs?.powerReserve}</TableCell>
                  </TableRow>
                  <TableRow sx={{ '& td': { borderBottom: 'none', py: 2 } }}>
                    <TableCell sx={{ color: '#C9A84C', fontWeight: 500, pl: 0, fontSize: '13px' }}>WATER RESISTANCE</TableCell>
                    <TableCell sx={{ color: '#F8F6F0', fontSize: '13px' }}>{product.specs?.waterResistance}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/* Warranty & Servicing Tab */}
          {activeTab === 1 && (
            <Box sx={{ maxWidth: '700px' }}>
              <Typography variant="h6" sx={{ fontFamily: '"Cormorant Garamond", serif', color: '#F8F6F0', mb: 2, fontSize: '20px' }}>
                Five-Year International Registry Warranty
              </Typography>
              <Typography variant="body2" sx={{ color: '#A8B2C1', mb: 3, lineHeight: 1.7 }}>
                Your timepiece is certified with a 5-Year international warranty, registered directly under the HOROLOGY Maison Archives. This guarantees coverage for material defects, mechanical errors, and internal tolerances.
              </Typography>
              <Typography variant="body2" sx={{ color: '#A8B2C1', lineHeight: 1.7 }}>
                We recommend scheduling diagnostic tests and lubricating checks every 4 years. Complimentarily processed by our authorized workshop. Contact our registry desk to coordinate safe transit of your watch.
              </Typography>
            </Box>
          )}
        </Box>

        {/* Related Watches Row */}
        {related.length > 0 && (
          <Box sx={{ mt: 10 }}>
            <Typography
              variant="h4"
              sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: '28px',
                mb: 5,
                color: '#F8F6F0',
                borderBottom: '1px solid rgba(201, 168, 76, 0.05)',
                pb: 2,
              }}
            >
              Other Editions from {product.brand}
            </Typography>

            <Grid container spacing={4}>
              {related.map((watch) => (
                <Grid item xs={12} sm={6} md={4} key={watch._id}>
                  <ProductCard product={watch} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
};
export default ProductDetail;
