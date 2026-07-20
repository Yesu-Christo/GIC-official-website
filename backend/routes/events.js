// backend/routes/events.js
const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/events', (req, res) => {
  const filePath = path.join(__dirname, '..', 'data', 'events.json');
  let events = [];
  if (fs.existsSync(filePath)) {
    events = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  // Transform to front‑end friendly format (day/month)
  const formatted = events.map(ev => {
    const date = new Date(ev.date);
    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('default', { month: 'short' }).toUpperCase();
    return { ...ev, day, month };
  });
  res.json(formatted);
});

module.exports = router;
