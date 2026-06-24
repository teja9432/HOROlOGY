import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Container,
  Grid,
  Typography,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Slider,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Button,
  Drawer,
  IconButton,
  CircularProgress,
  Divider,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { FilterList as FilterIcon, Close as CloseIcon } from '@mui/icons-material';
import ProductCard from '../components/ProductCard';

const BRANDS = ['Tudor', 'Longines', 'Nomos Glashütte', 'Oris', 'Junghans', 'Sinn', 'TAG Heuer', 'Hamilton', 'Bell & Ross', 'Seiko', 'Frederique Constant', 'Baume & Mercier'];
const MOVEMENTS = ['Automatic', 'Manual Wind'];
const MATERIALS = ['Platinum', 'Gold', 'Rose Gold', 'Oystersteel', 'Titanium'];

const LOCAL_PRODUCTS_SEED = [
  { _id: 'prod_1', name: 'Black Bay Fifty-Eight', brand: 'Tudor', description: 'Tribute to the brand\'s first divers\' watches, 39mm case.', price: 2450, imageUrl: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 5, specs: { waterResistance: '200m', diameter: '39mm', powerReserve: '70 Hours' }, sku: 'TDR-BB58-39' },
  { _id: 'prod_2', name: 'Master Collection Calendar', brand: 'Longines', description: 'Classic elegance featuring textured silver dial.', price: 1850, imageUrl: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 4, specs: { waterResistance: '30m', diameter: '40mm', powerReserve: '64 Hours' }, sku: 'LNG-MST-CAL-40' },
  { _id: 'prod_3', name: 'Tangente Neomatik', brand: 'Nomos Glashütte', description: 'Bauhaus design classic with ultra-thin movement.', price: 2150, imageUrl: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 3, specs: { waterResistance: '50m', diameter: '38.5mm', powerReserve: '43 Hours' }, sku: 'NMS-TANG-NEO-38' },
  { _id: 'prod_4', name: 'Aquis Date Caliber 400', brand: 'Oris', description: 'High-performance diver featuring a sunray blue dial.', price: 1950, imageUrl: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 8, specs: { waterResistance: '300m', diameter: '41.5mm', powerReserve: '120 Hours' }, sku: 'ORS-AQD-C400-41' },
  { _id: 'prod_5', name: 'Max Bill Chronoscope', brand: 'Junghans', description: 'Pure minimalist chronograph designed by Max Bill.', price: 1750, imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 6, specs: { waterResistance: '30m', diameter: '40mm', powerReserve: '48 Hours' }, sku: 'JGH-MXB-CHR-40' },
  { _id: 'prod_6', name: '104 St Sa I', brand: 'Sinn', description: 'Premium pilot\'s watch with high-polished case.', price: 1650, imageUrl: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 12, specs: { waterResistance: '200m', diameter: '41mm', powerReserve: '38 Hours' }, sku: 'SNN-104-ST-41' },
  { _id: 'prod_7', name: 'Formula 1 Chronograph', brand: 'TAG Heuer', description: 'Racing-inspired sports watch with anthracite dial.', price: 2200, imageUrl: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 15, specs: { waterResistance: '200m', diameter: '43mm', powerReserve: '42 Hours' }, sku: 'TAG-F1-CHRONO-43' },
  { _id: 'prod_8', name: 'Jazzmaster Face 2 Face', brand: 'Hamilton', description: 'Avant-garde design featuring rotating dual dial.', price: 2350, imageUrl: 'https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 4, specs: { waterResistance: '50m', diameter: '44mm', powerReserve: '60 Hours' }, sku: 'HML-JZM-F2F-44' },
  { _id: 'prod_9', name: 'BR V2-92 Military Green', brand: 'Bell & Ross', description: 'Vintage aviation timepiece with olive green dial.', price: 2400, imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 7, specs: { waterResistance: '100m', diameter: '41mm', powerReserve: '38 Hours' }, sku: 'BR-V292-MIL-41' },
  { _id: 'prod_10', name: 'Prospex Marinemaster', brand: 'Seiko', description: 'Professional saturation diver with monobloc case.', price: 2100, imageUrl: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Titanium', stock: 9, specs: { waterResistance: '300m', diameter: '44.3mm', powerReserve: '50 Hours' }, sku: 'SIK-PRX-MM300' },
  { _id: 'prod_11', name: 'Classics Index', brand: 'Frederique Constant', description: 'Luxury dress watch featuring roman numerals.', price: 1550, imageUrl: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 3, specs: { waterResistance: '50m', diameter: '40mm', powerReserve: '38 Hours' }, sku: 'FC-CLS-IND-40' },
  { _id: 'prod_12', name: 'Clifton Baumatic', brand: 'Baume & Mercier', description: 'Refined chronometer watch with warm gradient dial.', price: 2250, imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=800', movement: 'Automatic', caseMaterial: 'Oystersteel', stock: 6, specs: { waterResistance: '50m', diameter: '40mm', powerReserve: '120 Hours' }, sku: 'BM-CLF-BAU-40' }
];

export const Catalog: React.FC = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter States
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedMovements, setSelectedMovements] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number[]>([1500, 2500]);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');

  // Mobile Filters Drawer
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setLoading(true);
      try {
        const params: any = {};
        if (selectedBrands.length > 0) params.brand = selectedBrands.join(',');
        if (selectedMovements.length > 0) params.movement = selectedMovements.join(',');
        if (selectedMaterials.length > 0) params.caseMaterial = selectedMaterials.join(',');
        params.minPrice = priceRange[0];
        params.maxPrice = priceRange[1];
        if (search) params.search = search;
        if (sort !== 'featured') params.sort = sort;

        const response = await axios.get('/api/products', { params });
        setProducts(response.data);
      } catch (err) {
        console.warn('⚠️ Server offline, executing client-side watch filtering...');
        
        // Execute client fallback query
        let filtered = [...LOCAL_PRODUCTS_SEED];
        
        if (selectedBrands.length > 0) {
          filtered = filtered.filter(p => selectedBrands.includes(p.brand));
        }
        if (selectedMovements.length > 0) {
          filtered = filtered.filter(p => selectedMovements.includes(p.movement));
        }
        if (selectedMaterials.length > 0) {
          filtered = filtered.filter(p => selectedMaterials.includes(p.caseMaterial));
        }
        
        filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
        
        if (search) {
          const query = search.toLowerCase();
          filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
          );
        }

        if (sort === 'price_asc') {
          filtered.sort((a, b) => a.price - b.price);
        } else if (sort === 'price_desc') {
          filtered.sort((a, b) => b.price - a.price);
        } else if (sort === 'newest') {
          // Mock seed index order
          filtered.reverse();
        }

        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    };

    // Debounce slider updates slightly to avoid triggering 20 API requests on dragging
    const delayDebounce = setTimeout(() => {
      fetchFilteredProducts();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [selectedBrands, selectedMovements, selectedMaterials, priceRange, search, sort]);

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const handleMovementChange = (movement: string) => {
    setSelectedMovements(prev =>
      prev.includes(movement) ? prev.filter(m => m !== movement) : [...prev, movement]
    );
  };

  const handleMaterialChange = (material: string) => {
    setSelectedMaterials(prev =>
      prev.includes(material) ? prev.filter(m => m !== material) : [...prev, material]
    );
  };

  const handleResetFilters = () => {
    setSelectedBrands([]);
    setSelectedMovements([]);
    setSelectedMaterials([]);
    setPriceRange([1500, 2500]);
    setSearch('');
    setSort('featured');
  };

  const SidebarContent = () => (
    <Box sx={{ p: { xs: 3, md: 0 } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontFamily: '"Cormorant Garamond", serif', letterSpacing: '0.1em' }}>
          Filters
        </Typography>
        <Button onClick={handleResetFilters} sx={{ fontSize: '11px', color: '#C9A84C', minWidth: 0, p: 0 }}>
          Reset All
        </Button>
      </Box>
      <Divider sx={{ mb: 4, borderColor: 'rgba(201, 168, 76, 0.1)' }} />

      {/* Brands */}
      <Typography variant="overline" sx={{ color: '#C9A84C', letterSpacing: '0.15em', mb: 2, display: 'block' }}>
        Brand
      </Typography>
      <FormGroup sx={{ mb: 4 }}>
        {BRANDS.map(brand => (
          <FormControlLabel
            key={brand}
            control={
              <Checkbox
                checked={selectedBrands.includes(brand)}
                onChange={() => handleBrandChange(brand)}
                sx={{
                  color: 'rgba(201, 168, 76, 0.2)',
                  '&.Mui-checked': { color: '#C9A84C' },
                }}
              />
            }
            label={<Typography sx={{ fontSize: '14px', color: '#A8B2C1' }}>{brand}</Typography>}
          />
        ))}
      </FormGroup>

      {/* Price Range */}
      <Typography variant="overline" sx={{ color: '#C9A84C', letterSpacing: '0.15em', mb: 2, display: 'block' }}>
        Price Range
      </Typography>
      <Box sx={{ px: 1.5, mb: 5 }}>
        <Slider
          value={priceRange}
          onChange={(e, val) => setPriceRange(val as number[])}
          valueLabelDisplay="auto"
          min={1500}
          max={2500}
          step={50}
          valueLabelFormat={v => `$${v.toLocaleString()}`}
          sx={{
            color: '#C9A84C',
            height: 3,
            '& .MuiSlider-thumb': {
              borderRadius: 0,
              width: 12,
              height: 12,
              backgroundColor: '#C9A84C',
            },
          }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
          <Typography variant="caption" sx={{ fontFamily: '"Space Mono", monospace', color: '#A8B2C1' }}>
            ${priceRange[0].toLocaleString()}
          </Typography>
          <Typography variant="caption" sx={{ fontFamily: '"Space Mono", monospace', color: '#A8B2C1' }}>
            ${priceRange[1].toLocaleString()}
          </Typography>
        </Box>
      </Box>

      {/* Movements */}
      <Typography variant="overline" sx={{ color: '#C9A84C', letterSpacing: '0.15em', mb: 2, display: 'block' }}>
        Caliber Movement
      </Typography>
      <FormGroup sx={{ mb: 4 }}>
        {MOVEMENTS.map(m => (
          <FormControlLabel
            key={m}
            control={
              <Checkbox
                checked={selectedMovements.includes(m)}
                onChange={() => handleMovementChange(m)}
                sx={{
                  color: 'rgba(201, 168, 76, 0.2)',
                  '&.Mui-checked': { color: '#C9A84C' },
                }}
              />
            }
            label={<Typography sx={{ fontSize: '14px', color: '#A8B2C1' }}>{m}</Typography>}
          />
        ))}
      </FormGroup>

      {/* Materials */}
      <Typography variant="overline" sx={{ color: '#C9A84C', letterSpacing: '0.15em', mb: 2, display: 'block' }}>
        Case Material
      </Typography>
      <FormGroup sx={{ mb: 4 }}>
        {MATERIALS.map(mat => (
          <FormControlLabel
            key={mat}
            control={
              <Checkbox
                checked={selectedMaterials.includes(mat)}
                onChange={() => handleMaterialChange(mat)}
                sx={{
                  color: 'rgba(201, 168, 76, 0.2)',
                  '&.Mui-checked': { color: '#C9A84C' },
                }}
              />
            }
            label={<Typography sx={{ fontSize: '14px', color: '#A8B2C1' }}>{mat}</Typography>}
          />
        ))}
      </FormGroup>
    </Box>
  );

  return (
    <Box sx={{ pt: '130px', pb: 12 }}>
      <Container maxWidth="lg">
        {/* Title Header */}
        <Box sx={{ mb: 6, borderBottom: '1px solid rgba(201, 168, 76, 0.1)', pb: 4 }}>
          <Typography variant="overline" sx={{ color: '#C9A84C', letterSpacing: '0.3em', display: 'block', mb: 1 }}>
            maison registry
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '38px', md: '56px' } }}>
            The Horology Catalog
          </Typography>
        </Box>

        {/* Toolbar: Search, Sort and Filter Trigger */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: 2.5,
            mb: 6,
          }}
        >
          {/* Search Box */}
          <TextField
            placeholder="Search timepiece name, brand, caliber..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            size="small"
            sx={{
              flexGrow: 1,
              maxWidth: { xs: '100%', sm: '400px' },
              '& .MuiInputBase-input': { color: '#F8F6F0', fontSize: '14px' },
            }}
          />

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'space-between', alignItems: 'center' }}>
            {/* Mobile Filter Toggle */}
            {isMobile && (
              <Button
                variant="outlined"
                onClick={() => setMobileFilterOpen(true)}
                startIcon={<FilterIcon />}
                sx={{ borderColor: 'rgba(201, 168, 76, 0.4)', color: '#C9A84C', fontSize: '11px', px: 2.5 }}
              >
                Filters
              </Button>
            )}

            {/* Sort Select */}
            <FormControl size="small" sx={{ minWidth: '160px' }}>
              <InputLabel id="sort-select-label" sx={{ color: 'rgba(248, 246, 240, 0.4)', fontSize: '13px' }}>
                Sort By
              </InputLabel>
              <Select
                labelId="sort-select-label"
                value={sort}
                label="Sort By"
                onChange={e => setSort(e.target.value)}
                sx={{
                  color: '#F8F6F0',
                  fontSize: '13px',
                  '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(201, 168, 76, 0.2)' },
                  '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(201, 168, 76, 0.4)' },
                }}
              >
                <MenuItem value="featured" sx={{ fontSize: '13px' }}>Featured</MenuItem>
                <MenuItem value="price_asc" sx={{ fontSize: '13px' }}>Price: Low to High</MenuItem>
                <MenuItem value="price_desc" sx={{ fontSize: '13px' }}>Price: High to Low</MenuItem>
                <MenuItem value="newest" sx={{ fontSize: '13px' }}>New Additions</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* Main Grid: Sidebar + Product Grid */}
        <Grid container spacing={5}>
          {/* Left Sidebar Filter (Desktop) */}
          {!isMobile && (
            <Grid item md={3}>
              <SidebarContent />
            </Grid>
          )}

          {/* Right Product Grid */}
          <Grid item xs={12} md={9}>
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 15 }}>
                <CircularProgress sx={{ color: '#C9A84C' }} />
              </Box>
            ) : products.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 15 }}>
                <Typography variant="h5" sx={{ fontFamily: '"Cormorant Garamond", serif', color: '#A8B2C1', mb: 2 }}>
                  No Timepieces Match Your Request
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(168, 178, 193, 0.6)', mb: 4 }}>
                  Try adjusting the filters or resetting search parameters.
                </Typography>
                <Button variant="outlined" onClick={handleResetFilters} sx={{ color: '#C9A84C', borderColor: '#C9A84C' }}>
                  Reset All Filters
                </Button>
              </Box>
            ) : (
              <Grid container spacing={3.5}>
                {products.map(product => (
                  <Grid item xs={12} sm={6} key={product._id}>
                    <ProductCard product={product} />
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>
        </Grid>
      </Container>

      {/* Mobile Drawer (Filters Panel) */}
      <Drawer
        anchor="bottom"
        open={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        PaperProps={{
          sx: {
            backgroundColor: '#0A0A0F',
            borderTop: '1px solid rgba(201, 168, 76, 0.2)',
            maxHeight: '80%',
            overflowY: 'auto',
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 2, pr: 2 }}>
          <IconButton onClick={() => setMobileFilterOpen(false)} sx={{ color: '#F8F6F0' }}>
            <CloseIcon />
          </IconButton>
        </Box>
        <SidebarContent />
        <Box sx={{ p: 3 }}>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setMobileFilterOpen(false)}
            sx={{ backgroundColor: '#C9A84C', color: '#0A0A0F', py: 1.5 }}
          >
            Apply Filters
          </Button>
        </Box>
      </Drawer>
    </Box>
  );
};
export default Catalog;
