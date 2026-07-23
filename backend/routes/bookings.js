const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../db');

// GET /api/bookings (Admin list)
router.get('/', (req, res) => {
  const data = readData();
  res.json({
    success: true,
    count: (data.bookings || []).length,
    bookings: data.bookings || []
  });
});

// POST /api/bookings (Reserve Now / Pay Later)
router.post('/', (req, res) => {
  const { name, phone, email, packageTitle, destination, travelDate, travelers, totalAmount, message } = req.body;

  if (!name || !phone) {
    return res.status(400).json({ success: false, message: 'Name and Phone number are required' });
  }

  const data = readData();
  if (!data.bookings) data.bookings = [];

  const bookingId = `SRJ-RES-${Math.floor(100000 + Math.random() * 900000)}`;
  const newBooking = {
    id: `bk-${Date.now()}`,
    bookingId,
    customerName: name,
    phone,
    email: email || 'Not provided',
    packageName: packageTitle || 'Kerala Tour Package',
    destination: destination || 'Kerala',
    travelDate: travelDate || 'Flexible',
    travelers: travelers ? parseInt(travelers, 10) : 2,
    totalAmount: totalAmount || 15000,
    paidAmount: 0,
    paymentStatus: 'Pay Later',
    paymentMethod: 'Pay on Arrival / Reserve',
    transactionId: 'N/A',
    message: message || '',
    status: 'Pending Contact',
    createdAt: new Date().toISOString()
  };

  data.bookings.unshift(newBooking);

  if (!data.enquiries) data.enquiries = [];
  data.enquiries.unshift({
    id: `enq-${Date.now()}`,
    name,
    phone,
    email,
    destination,
    packageTitle,
    travelDate,
    travelers,
    category: 'Reserve Now (Pay Later)',
    message: message || 'Reserved trip without advance payment',
    status: 'New',
    createdAt: new Date().toISOString()
  });

  writeData(data);

  console.log(`[BOOKING RESERVED] Booking ID: ${bookingId} for ${name} (${phone})`);

  res.status(201).json({
    success: true,
    message: 'Trip reserved successfully! SRJ Travels team will contact you shortly to confirm dates.',
    booking: newBooking
  });
});

// PATCH /api/bookings/:id/status
router.patch('/:id/status', (req, res) => {
  const { status, paymentStatus } = req.body;
  const data = readData();
  const index = (data.bookings || []).findIndex(b => b.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }

  if (status) data.bookings[index].status = status;
  if (paymentStatus) data.bookings[index].paymentStatus = paymentStatus;
  data.bookings[index].updatedAt = new Date().toISOString();

  writeData(data);
  res.json({ success: true, message: 'Booking status updated', booking: data.bookings[index] });
});

module.exports = router;
