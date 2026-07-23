const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const { readData, initStore } = require('./db');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize local database store
initStore();

// Attempt MongoDB Connection if MONGODB_URI is provided
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('🍃 Connected to MongoDB Database successfully.'))
    .catch((err) => console.warn('⚠️ MongoDB connection warning (using JSON fallback):', err.message));
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Import API Routes
const packageRoutes = require('./routes/packages');
const destinationRoutes = require('./routes/destinations');
const enquiryRoutes = require('./routes/enquiries');
const cabRoutes = require('./routes/cabs');
const adminRoutes = require('./routes/admin');
const paymentRoutes = require('./routes/payments');
const bookingRoutes = require('./routes/bookings');

// Register API Routes
app.use('/api/packages', packageRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/cabs', cabRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/bookings', bookingRoutes);

// GET testimonials
app.get('/api/testimonials', (req, res) => {
  const data = readData();
  res.json({ success: true, testimonials: data.testimonials || [] });
});

// Serve frontend static files if built
const frontendBuildPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(frontendBuildPath));

app.get('*', (req, res) => {
  if (!req.url.startsWith('/api')) {
    const indexPath = path.join(frontendBuildPath, 'index.html');
    if (require('fs').existsSync(indexPath)) {
      return res.sendFile(indexPath);
    }
  }
  res.status(404).json({ success: false, message: 'API Route not found' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`  🌴 SRJ Travels Express API Server Running on Port ${PORT}`);
    console.log(`  📍 Packages API: http://localhost:${PORT}/api/packages`);
    console.log(`  💳 Payments API: http://localhost:${PORT}/api/payments/create-order`);
    console.log(`  📋 Bookings API: http://localhost:${PORT}/api/bookings`);
    console.log(`====================================================`);
  });
}

module.exports = app;
