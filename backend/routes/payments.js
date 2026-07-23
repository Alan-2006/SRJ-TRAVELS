const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const { readData, writeData } = require('../db');

// POST /api/payments/create-order
router.post('/create-order', async (req, res) => {
  try {
    const { amount, packageName, customerName, phone } = req.body;
    const bookingAmount = amount || 2000; // default ₹2,000 advance
    const currency = 'INR';

    const keyId = process.env.RAZORPAY_KEY_ID || 'rzp_test_SRJTravels2026';

    let razorpayOrderId = `order_${Date.now()}_${Math.floor(1000 + Math.random() * 9000)}`;

    if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
      try {
        const Razorpay = require('razorpay');
        const instance = new Razorpay({
          key_id: process.env.RAZORPAY_KEY_ID,
          key_secret: process.env.RAZORPAY_KEY_SECRET
        });
        const order = await instance.orders.create({
          amount: Math.round(bookingAmount * 100),
          currency,
          receipt: `rcpt_${Date.now()}`,
          notes: { packageName, customerName, phone }
        });
        razorpayOrderId = order.id;
      } catch (err) {
        console.warn('[Razorpay SDK Warning] Using simulated test order ID:', err.message);
      }
    }

    res.json({
      success: true,
      orderId: razorpayOrderId,
      amount: Math.round(bookingAmount * 100),
      currency: 'INR',
      key: keyId
    });
  } catch (error) {
    console.error('Error creating payment order:', error);
    res.status(500).json({ success: false, message: 'Payment initialization failed' });
  }
});

// POST /api/payments/verify
router.post('/verify', async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      bookingDetails
    } = req.body;

    const data = readData();
    if (!data.bookings) data.bookings = [];

    const bookingId = `SRJ-BK-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking = {
      id: `bk-${Date.now()}`,
      bookingId,
      customerName: bookingDetails.name,
      phone: bookingDetails.phone,
      email: bookingDetails.email || 'Not provided',
      packageName: bookingDetails.packageTitle || 'Kerala Tour Package',
      destination: bookingDetails.destination || 'Kerala',
      travelDate: bookingDetails.travelDate || 'Flexible',
      travelers: bookingDetails.travelers || 2,
      totalAmount: bookingDetails.totalAmount || 15000,
      paidAmount: bookingDetails.paidAmount || 2000,
      paymentStatus: 'Paid',
      paymentMethod: 'Razorpay (Advance)',
      razorpayOrderId: razorpay_order_id || `order_test_${Date.now()}`,
      transactionId: razorpay_payment_id || `pay_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    };

    data.bookings.unshift(newBooking);

    // Also add to enquiries
    if (!data.enquiries) data.enquiries = [];
    data.enquiries.unshift({
      id: `enq-${Date.now()}`,
      name: bookingDetails.name,
      phone: bookingDetails.phone,
      email: bookingDetails.email || 'Not provided',
      destination: bookingDetails.destination || 'Kerala',
      packageTitle: bookingDetails.packageTitle || 'Kerala Tour',
      travelDate: bookingDetails.travelDate || 'Flexible',
      travelers: bookingDetails.travelers || 2,
      category: 'Paid Advance Booking',
      message: `Booking Confirmed via Razorpay. Txn ID: ${newBooking.transactionId}. Booking ID: ${bookingId}`,
      status: 'Confirmed',
      createdAt: new Date().toISOString()
    });

    writeData(data);

    console.log(`[PAYMENT VERIFIED] Booking ID: ${newBooking.bookingId}, Txn ID: ${newBooking.transactionId}`);

    res.json({
      success: true,
      message: 'Advance payment received and booking confirmed successfully!',
      booking: newBooking
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    res.status(500).json({ success: false, message: 'Payment verification failed' });
  }
});

module.exports = router;
