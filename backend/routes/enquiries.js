const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../db');

// GET all enquiries (Admin)
router.get('/', (req, res) => {
  const data = readData();
  let enquiries = data.enquiries || [];
  
  const { status, category } = req.query;
  if (status && status !== 'All') {
    enquiries = enquiries.filter(e => e.status.toLowerCase() === status.toLowerCase());
  }

  res.json({ success: true, count: enquiries.length, enquiries });
});

// POST new customer enquiry / booking request
router.post('/', (req, res) => {
  const { name, phone, email, destination, packageTitle, travelDate, travelers, category, message } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ success: false, message: 'Name and Phone number are required' });
  }

  const data = readData();
  const newEnquiry = {
    id: `enq-${Date.now()}`,
    name,
    phone,
    email: email || 'Not provided',
    destination: destination || 'Kerala Tour',
    packageTitle: packageTitle || 'Custom Enquiry',
    travelDate: travelDate || 'Flexible',
    travelers: travelers ? parseInt(travelers, 10) : 2,
    category: category || 'General Enquiry',
    message: message || 'Please contact me with tour package details.',
    status: 'New',
    createdAt: new Date().toISOString()
  };

  if (!data.enquiries) data.enquiries = [];
  data.enquiries.unshift(newEnquiry);
  writeData(data);

  console.log(`[ENQUIRY RECEIVED] From: ${name} (${phone}) for ${destination} - Date: ${travelDate}`);

  res.status(201).json({
    success: true,
    message: 'Thank you! Your enquiry has been received. Our SRJ Travels Kerala expert will contact you shortly.',
    enquiry: newEnquiry
  });
});

// PATCH update enquiry status (Admin)
router.patch('/:id/status', (req, res) => {
  const { status, notes } = req.body;
  const data = readData();
  
  const index = (data.enquiries || []).findIndex(e => e.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Enquiry not found' });
  }

  data.enquiries[index].status = status || data.enquiries[index].status;
  if (notes) {
    data.enquiries[index].notes = notes;
  }
  data.enquiries[index].updatedAt = new Date().toISOString();

  writeData(data);
  res.json({ success: true, message: 'Enquiry status updated', enquiry: data.enquiries[index] });
});

// DELETE enquiry (Admin)
router.delete('/:id', (req, res) => {
  const data = readData();
  const initial = data.enquiries ? data.enquiries.length : 0;
  data.enquiries = (data.enquiries || []).filter(e => e.id !== req.params.id);

  if (data.enquiries.length === initial) {
    return res.status(404).json({ success: false, message: 'Enquiry not found' });
  }

  writeData(data);
  res.json({ success: true, message: 'Enquiry deleted successfully' });
});

module.exports = router;
