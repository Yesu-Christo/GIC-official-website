// backend/routes/contact.js
const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

// POST /api/contact - receive contact form submissions
router.post('/contact', (req, res) => {
  const data = req.body;
  const filePath = path.join(__dirname, '..', 'data', 'contacts.json');
  let contacts = [];
  if (fs.existsSync(filePath)) {
    contacts = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  contacts.push({ ...data, receivedAt: new Date().toISOString() });
  fs.writeFileSync(filePath, JSON.stringify(contacts, null, 2));
  res.json({ success: true, message: 'Contact received' });
});

module.exports = router;
