const fs = require('fs');
const path = require('path');

const SEED_FILE = path.join(__dirname, 'data', 'seedData.json');
const STORAGE_FILE = path.join(__dirname, 'data', 'store.json');

// Initialize local JSON storage if not exists
function initStore() {
  if (!fs.existsSync(STORAGE_FILE)) {
    try {
      const seedRaw = fs.readFileSync(SEED_FILE, 'utf8');
      fs.writeFileSync(STORAGE_FILE, seedRaw, 'utf8');
      console.log('Database initialized from seedData.json');
    } catch (err) {
      console.error('Failed to initialize database store:', err);
    }
  }
}

initStore();

function readData() {
  try {
    if (!fs.existsSync(STORAGE_FILE)) {
      initStore();
    }
    const data = fs.readFileSync(STORAGE_FILE, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading database file:', err);
    return { packages: [], destinations: [], cabs: [], testimonials: [], enquiries: [] };
  }
}

function writeData(data) {
  try {
    fs.writeFileSync(STORAGE_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error('Error writing to database file:', err);
    return false;
  }
}

module.exports = {
  readData,
  writeData,
  initStore
};
