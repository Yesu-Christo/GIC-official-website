// backend/routes/sermons.js
const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/sermons', (req, res) => {
  const filePath = path.join(__dirname, '..', 'data', 'sermons.json');
  let sermons = [];
  if (fs.existsSync(filePath)) {
    sermons = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }
  res.json({ success: true, data: sermons });
});

module.exports = router;
