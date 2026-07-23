const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../db');

// GET all destinations
router.get('/', (req, res) => {
  const data = readData();
  res.json({ success: true, destinations: data.destinations || [] });
});

// GET single destination by slug or ID
router.get('/:slugOrId', (req, res) => {
  const data = readData();
  const param = req.params.slugOrId.toLowerCase();
  const dest = (data.destinations || []).find(d => d.id.toLowerCase() === param || d.slug.toLowerCase() === param);

  if (!dest) {
    return res.status(404).json({ success: false, message: 'Destination not found' });
  }

  res.json({ success: true, destination: dest });
});

module.exports = router;
