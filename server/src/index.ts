import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { connectDB } from './config/db.js';
import { dataService } from './config/dataService.js';
import productRoutes from './routes/productRoutes.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import appConfigRoutes from './routes/appConfigRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import shippingRoutes from './routes/shippingRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// Base Routes (Legacy / Direct)
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/app-config', appConfigRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/shipping', shippingRoutes);

// V1 Namespace Routes
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/app-config', appConfigRoutes);
app.use('/api/v1/payments', paymentRoutes);
app.use('/api/v1/shipping', shippingRoutes);

// V2 Namespace Routes
app.use('/api/v2/products', productRoutes);
app.use('/api/v2/users', userRoutes);
app.use('/api/v2/orders', orderRoutes);
app.use('/api/v2/app-config', appConfigRoutes);
app.use('/api/v2/payments', paymentRoutes);
app.use('/api/v2/shipping', shippingRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

// Start Server & DB connection
const startServer = async () => {
  await connectDB();

  // Auto-seed watches if product collection is empty
  try {
    const products = await dataService.getProducts({});
    if (products.length === 0) {
      console.log('🌱 No watches found in database. Running auto-seeder...');
      
      // Inline definitions to avoid circular dependencies or import issues
      const seedList = [
        {
          name: 'Black Bay Fifty-Eight',
          brand: 'Tudor',
          description: 'A tribute to the brand\'s first divers\' watches, featuring a 39mm case, matte black dial, and a high-precision manufacture caliber.',
          price: 2450,
          imageUrl: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 5,
          specs: { waterResistance: '200m', diameter: '39mm', powerReserve: '70 Hours' },
          sku: 'TDR-BB58-39',
        },
        {
          name: 'Master Collection Calendar',
          brand: 'Longines',
          description: 'Classic elegance featuring a textured silver dial, blue steel hands, and a pointer calendar display.',
          price: 1850,
          imageUrl: 'https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 4,
          specs: { waterResistance: '30m', diameter: '40mm', powerReserve: '64 Hours' },
          sku: 'LNG-MST-CAL-40',
        },
        {
          name: 'Tangente Neomatik',
          brand: 'Nomos Glashütte',
          description: 'Bauhaus design classic with an ultra-thin automatic movement, sub-seconds dial, and cyan blue accents.',
          price: 2150,
          imageUrl: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 3,
          specs: { waterResistance: '50m', diameter: '38.5mm', powerReserve: '43 Hours' },
          sku: 'NMS-TANG-NEO-38',
        },
        {
          name: 'Aquis Date Caliber 400',
          brand: 'Oris',
          description: 'High-performance diver featuring a sunray blue dial, ceramic bezel insert, and an anti-magnetic in-house movement.',
          price: 1950,
          imageUrl: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 8,
          specs: { waterResistance: '300m', diameter: '41.5mm', powerReserve: '120 Hours' },
          sku: 'ORS-AQD-C400-41',
        },
        {
          name: 'Max Bill Chronoscope',
          brand: 'Junghans',
          description: 'Pure minimalist chronograph designed by Bauhaus icon Max Bill, featuring a domed plexiglass and pristine white dial.',
          price: 1750,
          imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 6,
          specs: { waterResistance: '30m', diameter: '40mm', powerReserve: '48 Hours' },
          sku: 'JGH-MXB-CHR-40',
        },
        {
          name: '104 St Sa I',
          brand: 'Sinn',
          description: 'Premium pilot\'s watch featuring a highly polished steel case, pilot\'s bezel, and day-date display.',
          price: 1650,
          imageUrl: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 12,
          specs: { waterResistance: '200m', diameter: '41mm', powerReserve: '38 Hours' },
          sku: 'SNN-104-ST-41',
        },
        {
          name: 'Formula 1 Chronograph',
          brand: 'TAG Heuer',
          description: 'Racing-inspired sports watch with an anthracite dial, black ceramic bezel, and precise chronograph functionalities.',
          price: 2200,
          imageUrl: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 15,
          specs: { waterResistance: '200m', diameter: '43mm', powerReserve: '42 Hours' },
          sku: 'TAG-F1-CHRONO-43',
        },
        {
          name: 'Jazzmaster Face 2 Face',
          brand: 'Hamilton',
          description: 'Avant-garde design featuring a rotating dual-dial case, combining clean classical elegance with sporty chronograph elements.',
          price: 2350,
          imageUrl: 'https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 4,
          specs: { waterResistance: '50m', diameter: '44mm', powerReserve: '60 Hours' },
          sku: 'HML-JZM-F2F-44',
        },
        {
          name: 'BR V2-92 Military Green',
          brand: 'Bell & Ross',
          description: 'Vintage aviation timepiece with an olive green dial, black bidirectional bezel, and clean military specs.',
          price: 2400,
          imageUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 7,
          specs: { waterResistance: '100m', diameter: '41mm', powerReserve: '38 Hours' },
          sku: 'BR-V292-MIL-41',
        },
        {
          name: 'Prospex Marinemaster',
          brand: 'Seiko',
          description: 'Professional saturation diver with an iconic monobloc structure, black dial, and high-performance caliber.',
          price: 2100,
          imageUrl: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Titanium',
          stock: 9,
          specs: { waterResistance: '300m', diameter: '44.3mm', powerReserve: '50 Hours' },
          sku: 'SIK-PRX-MM300',
        },
        {
          name: 'Classics Index',
          brand: 'Frederique Constant',
          description: 'Luxury dress watch featuring roman numerals, a clous de Paris guilloché dial, and polished steel finish.',
          price: 1550,
          imageUrl: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 3,
          specs: { waterResistance: '50m', diameter: '40mm', powerReserve: '38 Hours' },
          sku: 'FC-CLS-IND-40',
        },
        {
          name: 'Clifton Baumatic',
          brand: 'Baume & Mercier',
          description: 'Refined chronometer watch with a warm gradient dial, crosshair design, and high-efficiency movement.',
          price: 2250,
          imageUrl: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&q=80&w=1200',
          movement: 'Automatic',
          caseMaterial: 'Oystersteel',
          stock: 6,
          specs: { waterResistance: '50m', diameter: '40mm', powerReserve: '120 Hours' },
          sku: 'BM-CLF-BAU-40',
        },
      ];
      await dataService.seedProducts(seedList as any);
      console.log('✅ Auto-seeded 12 luxury watches into the database.');
    }
  } catch (seedErr) {
    console.error('⚠️  Failed to check or auto-seed database:', seedErr);
  }

  app.listen(PORT, () => {
    console.log(`📡 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`🔗 Health check: http://localhost:${PORT}/health`);
  });
};

startServer();
