const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../db');

// GET all packages (with filtering & search)
router.get('/', (req, res) => {
  const data = readData();
  let packages = data.packages || [];

  const { category, destination, maxPrice, search, featured, durationDays } = req.query;

  if (category && category !== 'All') {
    packages = packages.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (destination && destination !== 'All') {
    packages = packages.filter(p => 
      p.destinationsCovered.some(d => d.toLowerCase().includes(destination.toLowerCase())) ||
      p.location.toLowerCase().includes(destination.toLowerCase())
    );
  }

  if (maxPrice) {
    const maxP = parseInt(maxPrice, 10);
    if (!isNaN(maxP)) {
      packages = packages.filter(p => p.price <= maxP);
    }
  }

  if (durationDays) {
    const days = parseInt(durationDays, 10);
    if (!isNaN(days)) {
      if (days === 3) packages = packages.filter(p => p.durationDays <= 3);
      else if (days === 6) packages = packages.filter(p => p.durationDays >= 4 && p.durationDays <= 6);
      else if (days === 10) packages = packages.filter(p => p.durationDays >= 7);
    }
  }

  if (featured === 'true') {
    packages = packages.filter(p => p.featured === true);
  }

  if (search) {
    const q = search.toLowerCase();
    packages = packages.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.location.toLowerCase().includes(q) ||
      p.overview.toLowerCase().includes(q) ||
      p.destinationsCovered.some(d => d.toLowerCase().includes(q))
    );
  }

  res.json({ success: true, count: packages.length, packages });
});

// GET single package by ID or Slug
router.get('/:idOrSlug', (req, res) => {
  const data = readData();
  const param = req.params.idOrSlug.toLowerCase();
  
  const pkg = (data.packages || []).find(p => p.id.toLowerCase() === param || p.slug.toLowerCase() === param);
  if (!pkg) {
    return res.status(404).json({ success: false, message: 'Package not found' });
  }

  res.json({ success: true, package: pkg });
});

// POST create package (Admin)
router.post('/', (req, res) => {
  const data = readData();
  const newPackage = {
    id: `pkg-${Date.now()}`,
    title: req.body.title || 'Custom Tour Package',
    slug: (req.body.title || 'custom-tour-package').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category: req.body.category || 'Backwater & Houseboat',
    duration: req.body.duration || '3 Days / 2 Nights',
    durationDays: req.body.durationDays ? parseInt(req.body.durationDays, 10) : 3,
    price: req.body.price ? parseInt(req.body.price, 10) : 9999,
    originalPrice: req.body.originalPrice ? parseInt(req.body.originalPrice, 10) : 12999,
    rating: req.body.rating ? parseFloat(req.body.rating) : 5.0,
    reviewCount: 1,
    location: req.body.location || 'Kerala',
    destinationsCovered: req.body.destinationsCovered || ['Munnar', 'Alleppey'],
    featured: req.body.featured || false,
    thumbnail: req.body.thumbnail || 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
    heroImage: req.body.heroImage || req.body.thumbnail || 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1600&auto=format&fit=crop',
    gallery: req.body.gallery || [req.body.thumbnail],
    inclusions: req.body.inclusions || ['Accommodation', 'Breakfast', 'Cab Transfers'],
    exclusions: req.body.exclusions || ['Airfare', 'Personal Expenses'],
    overview: req.body.overview || 'Enjoy a wonderful Kerala getaway.',
    highlights: req.body.highlights || ['Sightseeing', 'Houseboat ride'],
    itinerary: req.body.itinerary || [
      { day: 1, title: 'Arrival & Welcome', description: 'Pickup & check into hotel.', meals: 'Breakfast', accommodation: 'Resort' }
    ]
  };

  data.packages.unshift(newPackage);
  writeData(data);

  res.status(201).json({ success: true, message: 'Package created successfully', package: newPackage });
});

// PUT update package (Admin)
router.put('/:id', (req, res) => {
  const data = readData();
  const index = data.packages.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Package not found' });
  }

  data.packages[index] = {
    ...data.packages[index],
    ...req.body,
    id: req.params.id
  };

  writeData(data);
  res.json({ success: true, message: 'Package updated successfully', package: data.packages[index] });
});

// DELETE package (Admin)
router.delete('/:id', (req, res) => {
  const data = readData();
  const initialCount = data.packages.length;
  data.packages = data.packages.filter(p => p.id !== req.params.id);

  if (data.packages.length === initialCount) {
    return res.status(404).json({ success: false, message: 'Package not found' });
  }

  writeData(data);
  res.json({ success: true, message: 'Package deleted successfully' });
});

module.exports = router;
