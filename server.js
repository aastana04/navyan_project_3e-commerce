require('dotenv').config();
const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');


// Connect to MongoDB
connectDB();

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json()); // allows us to read JSON from req.body

// Test route
app.get('/', (req, res) => {
  res.send('E-Commerce Backend API is running');
});

// Main routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

// Simple 404 handler for routes that don't exist
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Simple error handler (catches errors passed by next(err))
app.use((err, req, res, next) => {
  console.log(err.stack);
  res.status(500).json({ message: 'Server error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
