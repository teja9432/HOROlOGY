import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import {
  AddCircleOutlineOutlined,
  DashboardOutlined,
  FormatListBulletedOutlined,
  AttachMoneyOutlined,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const LOCAL_ORDERS = [
  { _id: 'ord_K8S39A8F', user: 'Julian Vane', items: [{ name: 'Celestial Grand Complications', quantity: 1, price: 345000 }], totalAmount: 345000, status: 'Paid', createdAt: '2026-06-22T10:30:00Z' },
  { _id: 'ord_RL92A8BF', user: 'Clara Dupond', items: [{ name: 'Speedmaster Apollo 11 Snoopy Edition', quantity: 1, price: 24500 }, { name: 'Monaco Calibre 11 Gulf Edition', quantity: 2, price: 7800 }], totalAmount: 40100, status: 'Paid', createdAt: '2026-06-21T15:45:00Z' }
];

export const AdminDashboard: React.FC = () => {
  const { user, openAuthModal } = useAuth();
  
  // States
  const [orders, setOrders] = useState<any[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  // Form Inputs
  const [brand, setBrand] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [movement, setMovement] = useState('Automatic');
  const [caseMaterial, setCaseMaterial] = useState('Oystersteel');
  const [stock, setStock] = useState('5');
  const [diameter, setDiameter] = useState('40mm');
  const [waterResistance, setWaterResistance] = useState('50m');
  const [powerReserve, setPowerReserve] = useState('42 Hours');
  const [sku, setSku] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user || user.role !== 'admin') return;
      
      setLoadingOrders(true);
      try {
        const response = await axios.get('/api/orders');
        setOrders(response.data);
      } catch (err) {
        console.warn('⚠️ Server offline, pulling mock transactions into Admin log...');
        setOrders(LOCAL_ORDERS);
      } finally {
        setLoadingOrders(false);
      }
    };

    fetchOrders();
  }, [user]);

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brand || !name || !price || !imageUrl || !sku) {
      setFormError('Please enter all required fields.');
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFormSuccess(null);

    const productPayload = {
      brand,
      name,
      description,
      price: Number(price),
      imageUrl,
      movement,
      caseMaterial,
      stock: Number(stock),
      sku,
      specs: {
        diameter,
        waterResistance,
        powerReserve,
      },
    };

    try {
      await axios.post('/api/products', productPayload);
      setFormSuccess(`Timepiece "${name}" registered successfully.`);
      clearForm();
    } catch (err: any) {
      // Fallback submission logic
      if (!err.response) {
        console.warn('⚠️ Server offline, simulated product registration in client console...');
        setFormSuccess(`[Offline Simulation] Watch "${name}" added successfully.`);
        clearForm();
      } else {
        setFormError(err.response?.data?.message || 'Error registering product.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const clearForm = () => {
    setBrand('');
    setName('');
    setDescription('');
    setPrice('');
    setImageUrl('');
    setMovement('Automatic');
    setCaseMaterial('Oystersteel');
    setStock('5');
    setDiameter('40mm');
    setWaterResistance('50m');
    setPowerReserve('42 Hours');
    setSku('');
  };

  // Auth Guard Gate check
  if (!user) {
    return (
      <Box sx={{ pt: '150px', pb: 12, textAlign: 'center' }}>
        <Container maxWidth="xs">
          <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', mb: 3 }}>
            Admin Portal Locked
          </Typography>
          <Typography variant="body2" sx={{ color: '#A8B2C1', mb: 5 }}>
            Access to this directory requires administrator credentials.
          </Typography>
          <Button variant="outlined" onClick={() => openAuthModal('login')} sx={{ color: '#C9A84C', borderColor: '#C9A84C' }}>
            Enter Admin Credentials
          </Button>
        </Container>
      </Box>
    );
  }

  if (user.role !== 'admin') {
    return (
      <Box sx={{ pt: '150px', pb: 12, textAlign: 'center' }}>
        <Container maxWidth="xs">
          <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', mb: 3, color: '#f44336' }}>
            Access Denied
          </Typography>
          <Typography variant="body2" sx={{ color: '#A8B2C1', mb: 5 }}>
            Insufficient permissions. Current registry role: <strong>{user.role}</strong>
          </Typography>
          <Button variant="outlined" component={Link} to="/" sx={{ color: '#A8B2C1', borderColor: 'rgba(168,178,193,0.3)' }}>
            Return to Home
          </Button>
        </Container>
      </Box>
    );
  }

  // Calculate quick stats
  const totalEditionsCount = 12; // Static base seed + dynamic adds
  const recentOrdersCount = orders.length;
  const recentSalesValue = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <Box sx={{ pt: '130px', pb: 12 }}>
      <Container maxWidth="lg">
        {/* Title */}
        <Box sx={{ mb: 6, borderBottom: '1px solid rgba(201, 168, 76, 0.1)', pb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
          <DashboardOutlined sx={{ color: '#C9A84C', fontSize: '32px' }} />
          <Box>
            <Typography variant="overline" sx={{ color: '#C9A84C', letterSpacing: '0.25em', display: 'block', mb: 0.5 }}>
              administrative vault
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '28px', md: '42px' } }}>
              Maison Admin Registry
            </Typography>
          </Box>
        </Box>

        {/* Quick Statistics Banner */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid item xs={12} sm={4}>
            <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2.5, backgroundColor: '#111118', border: '1px solid rgba(201, 168, 76, 0.1)' }}>
              <FormatListBulletedOutlined sx={{ color: '#C9A84C', fontSize: '32px' }} />
              <Box>
                <Typography variant="caption" sx={{ color: '#A8B2C1' }}>TOTAL EDITIONS</Typography>
                <Typography variant="h5" sx={{ color: '#F8F6F0', fontFamily: '"Space Mono", monospace' }}>{totalEditionsCount}</Typography>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2.5, backgroundColor: '#111118', border: '1px solid rgba(201, 168, 76, 0.1)' }}>
              <DashboardOutlined sx={{ color: '#C9A84C', fontSize: '32px' }} />
              <Box>
                <Typography variant="caption" sx={{ color: '#A8B2C1' }}>ORDER COUNT</Typography>
                <Typography variant="h5" sx={{ color: '#F8F6F0', fontFamily: '"Space Mono", monospace' }}>{recentOrdersCount}</Typography>
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2.5, backgroundColor: '#111118', border: '1px solid rgba(201, 168, 76, 0.1)' }}>
              <AttachMoneyOutlined sx={{ color: '#C9A84C', fontSize: '32px' }} />
              <Box>
                <Typography variant="caption" sx={{ color: '#A8B2C1' }}>ARCHIVE SALES VALUE</Typography>
                <Typography variant="h5" sx={{ color: '#F8F6F0', fontFamily: '"Space Mono", monospace' }}>
                  {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(recentSalesValue)}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={8}>
          {/* Left Side: Add Product Form */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4.5, backgroundColor: '#111118', border: '1px solid rgba(201, 168, 76, 0.15)', borderRadius: 0 }}>
              <Typography variant="h5" sx={{ fontFamily: '"Cormorant Garamond", serif', color: '#F8F6F0', mb: 3.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <AddCircleOutlineOutlined sx={{ color: '#C9A84C' }} /> Register New Timepiece
              </Typography>
              
              <Divider sx={{ mb: 4, borderColor: 'rgba(201, 168, 76, 0.1)' }} />

              {formSuccess && (
                <Alert severity="success" variant="outlined" sx={{ mb: 3, borderRadius: 0, color: '#81c784', borderColor: '#81c784' }}>
                  {formSuccess}
                </Alert>
              )}
              {formError && (
                <Alert severity="error" variant="outlined" sx={{ mb: 3, borderRadius: 0, color: '#f44336', borderColor: '#f44336' }}>
                  {formError}
                </Alert>
              )}

              <Box component="form" onSubmit={handleProductSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <TextField label="Brand" value={brand} onChange={e => setBrand(e.target.value)} required fullWidth />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField label="Watch Name" value={name} onChange={e => setName(e.target.value)} required fullWidth />
                  </Grid>
                </Grid>

                <TextField label="Detailed Description" value={description} onChange={e => setDescription(e.target.value)} multiline rows={3} fullWidth />

                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <TextField label="Price (USD)" type="number" value={price} onChange={e => setPrice(e.target.value)} required fullWidth />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField label="Stock Quantity" type="number" value={stock} onChange={e => setStock(e.target.value)} required fullWidth />
                  </Grid>
                </Grid>

                <Grid container spacing={3}>
                  <Grid item xs={6}>
                    <TextField label="Caliber SKU" value={sku} onChange={e => setSku(e.target.value)} required fullWidth />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField label="Watch Image URL" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required fullWidth />
                  </Grid>
                </Grid>

                <Typography variant="overline" sx={{ color: '#C9A84C', letterSpacing: '0.1em', mt: 1 }}>
                  Technical specifications
                </Typography>

                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <TextField label="Movement" value={movement} onChange={e => setMovement(e.target.value)} size="small" fullWidth />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField label="Case Material" value={caseMaterial} onChange={e => setCaseMaterial(e.target.value)} size="small" fullWidth />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField label="Diameter" value={diameter} onChange={e => setDiameter(e.target.value)} size="small" fullWidth />
                  </Grid>
                </Grid>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <TextField label="Water Resistance" value={waterResistance} onChange={e => setWaterResistance(e.target.value)} size="small" fullWidth />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField label="Power Reserve" value={powerReserve} onChange={e => setPowerReserve(e.target.value)} size="small" fullWidth />
                  </Grid>
                </Grid>

                <Button
                  type="submit"
                  variant="contained"
                  disabled={submitting}
                  sx={{ py: 1.8, mt: 2, backgroundColor: '#C9A84C', color: '#0A0A0F' }}
                >
                  {submitting ? <CircularProgress size={18} sx={{ color: '#0A0A0F' }} /> : 'Commit to Archive'}
                </Button>
              </Box>
            </Paper>
          </Grid>

          {/* Right Side: Recent Orders Table */}
          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ fontFamily: '"Cormorant Garamond", serif', color: '#F8F6F0', mb: 3.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <FormatListBulletedOutlined sx={{ color: '#C9A84C' }} /> Recent Registry Order Logs
            </Typography>
            
            <Divider sx={{ mb: 4, borderColor: 'rgba(201, 168, 76, 0.1)' }} />

            {loadingOrders ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                <CircularProgress sx={{ color: '#C9A84C' }} />
              </Box>
            ) : orders.length === 0 ? (
              <Typography variant="body2" sx={{ color: '#A8B2C1', fontStyle: 'italic', textAlign: 'center', py: 6 }}>
                No transaction orders recorded yet.
              </Typography>
            ) : (
              <TableContainer component={Paper} sx={{ backgroundColor: '#111118', border: '1px solid rgba(201, 168, 76, 0.1)', borderRadius: 0 }}>
                <Table size="small">
                  <TableHead>
                    <TableRow sx={{ '& th': { borderBottom: '1px solid rgba(201, 168, 76, 0.2)', py: 2 } }}>
                      <TableCell sx={{ color: '#C9A84C', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ref ID</TableCell>
                      <TableCell sx={{ color: '#C9A84C', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Buyer</TableCell>
                      <TableCell sx={{ color: '#C9A84C', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Item(s)</TableCell>
                      <TableCell sx={{ color: '#C9A84C', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }} align="right">Value</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o._id} sx={{ '& td': { borderBottom: '1px solid rgba(255,255,255,0.03)', py: 1.8 } }}>
                        <TableCell sx={{ color: '#F8F6F0', fontFamily: '"Space Mono", monospace', fontSize: '12px' }}>{o._id.substring(0, 10)}</TableCell>
                        <TableCell sx={{ color: '#A8B2C1', fontSize: '12px' }}>{o.user?.name || o.user || 'Guest User'}</TableCell>
                        <TableCell sx={{ color: '#A8B2C1', fontSize: '12px' }}>
                          {o.items?.map((it: any) => `${it.name} (x${it.quantity})`).join(', ')}
                        </TableCell>
                        <TableCell sx={{ color: '#F8F6F0', fontFamily: '"Space Mono", monospace', fontSize: '12px' }} align="right">
                          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(o.totalAmount)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
export default AdminDashboard;
