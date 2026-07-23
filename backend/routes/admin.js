const express = require('express');
const router = express.Router();
const { readData, writeData, initStore } = require('../db');

// POST admin login check
router.post('/login', (req, res) => {
  const { password } = req.body;
  const ADMIN_PIN = process.env.ADMIN_PIN || 'admin123';

  if (password === ADMIN_PIN) {
    return res.json({
      success: true,
      token: 'srj-admin-token-authenticated-2026',
      message: 'Admin login successful'
    });
  }

  res.status(401).json({ success: false, message: 'Invalid admin passcode. Try: admin123' });
});

// GET admin dashboard aggregate statistics
router.get('/stats', (req, res) => {
  const data = readData();
  const packages = data.packages || [];
  const enquiries = data.enquiries || [];
  const destinations = data.destinations || [];

  const stats = {
    totalPackages: packages.length,
    totalEnquiries: enquiries.length,
    newEnquiries: enquiries.filter(e => e.status === 'New').length,
    inContactEnquiries: enquiries.filter(e => e.status === 'In Contact').length,
    closedEnquiries: enquiries.filter(e => e.status === 'Confirmed' || e.status === 'Closed').length,
    totalDestinations: destinations.length,
    testimonialsCount: (data.testimonials || []).length
  };

  res.json({ success: true, stats });
});

// POST reset database to seed defaults
router.post('/reset-seed', (req, res) => {
  initStore();
  const data = readData();
  res.json({ success: true, message: 'Database reset to original seed data', count: data.packages.length });
});

module.exports = router;
