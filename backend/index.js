require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Church Site API!' });
});

// Example: Add more routes in routes/ folder and import here
const eventsRoutes = require('./routes/events');
const contactRoutes = require('./routes/contact');
const sermonsRoutes = require('./routes/sermons');

app.use('/api', eventsRoutes);
app.use('/api', contactRoutes);
app.use('/api', sermonsRoutes);

const server = app.listen(PORT);

server.on('listening', () => {
  console.log(`Server running on port ${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Error: Port ${PORT} is already in use. Please free the port or choose a different port.`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
  }
});
