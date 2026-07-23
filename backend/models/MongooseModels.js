const mongoose = require('mongoose');

// Package Schema
const PackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true },
  duration: { type: String, required: true },
  durationDays: { type: Number, default: 3 },
  price: { type: Number, required: true },
  originalPrice: Number,
  rating: { type: Number, default: 5.0 },
  reviewCount: { type: Number, default: 10 },
  location: { type: String, required: true },
  destinationsCovered: [String],
  featured: { type: Boolean, default: false },
  thumbnail: String,
  heroImage: String,
  gallery: [String],
  inclusions: [String],
  exclusions: [String],
  overview: String,
  highlights: [String],
  itinerary: [{
    day: Number,
    title: String,
    description: String,
    meals: String,
    accommodation: String
  }]
}, { timestamps: true });

// Booking Schema
const BookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true },
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  packageName: String,
  destination: String,
  travelDate: String,
  travelers: { type: Number, default: 2 },
  totalAmount: Number,
  paidAmount: { type: Number, default: 0 },
  paymentStatus: { type: String, default: 'Pending' },
  paymentMethod: String,
  razorpayOrderId: String,
  transactionId: String,
  status: { type: String, default: 'New' },
  message: String
}, { timestamps: true });

// Enquiry Schema
const EnquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  destination: String,
  packageTitle: String,
  travelDate: String,
  travelers: { type: Number, default: 2 },
  category: String,
  message: String,
  status: { type: String, default: 'New' },
  notes: String
}, { timestamps: true });

module.exports = {
  PackageModel: mongoose.models.Package || mongoose.model('Package', PackageSchema),
  BookingModel: mongoose.models.Booking || mongoose.model('Booking', BookingSchema),
  EnquiryModel: mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema)
};
