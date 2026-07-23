const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../db');

// GET all cab fleet options
router.get('/', (req, res) => {
  const data = readData();
  res.json({ success: true, cabs: data.cabs || [] });
});

// POST cab enquiry / booking request
router.post('/enquire', (req, res) => {
  const { name, phone, email, cabId, pickupLocation, dropLocation, travelDate, days, message } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ success: false, message: 'Name and Phone number are required' });
  }

  const data = readData();
  const cab = (data.cabs || []).find(c => c.id === cabId) || { name: 'Custom Taxi Service' };

  const newCabEnquiry = {
    id: `enq-cab-${Date.now()}`,
    name,
    phone,
    email: email || 'Not provided',
    destination: `Cab Booking: ${pickupLocation || 'Kochi'} to ${dropLocation || 'Kerala Tour'}`,
    packageTitle: `Taxi Rental: ${cab.name}`,
    travelDate: travelDate || 'Flexible',
    travelers: days ? `${days} Days` : 'Per Km Taxi',
    category: 'Taxi & Cab Rental',
    message: `Pickup: ${pickupLocation || 'COK Airport'}, Drop: ${dropLocation || 'Munnar/Alleppey'}, Days: ${days || 1}. ${message || ''}`,
    status: 'New',
    createdAt: new Date().toISOString()
  };

  if (!data.enquiries) data.enquiries = [];
  data.enquiries.unshift(newCabEnquiry);
  writeData(data);

  res.status(201).json({
    success: true,
    message: 'Cab enquiry submitted! Our transport team will confirm vehicle availability and final quote.',
    enquiry: newCabEnquiry
  });
});

module.exports = router;
