const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { initDB } = require('./db');
const authRoutes = require('./routes/authRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');

// ENVAR CONFIG
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// INITIALIZE DB TABLES & SEEDING
initDB();

// REGISTER ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

// HEALTH CHECK
app.get('/', (req, res) => res.json({ status: 'Online', service: 'CampusEats RESTful API' }));

// RUN SERVER
app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`Server running on port: ${PORT}`);
  console.log(`API Base: http://localhost:${PORT}/api`);
  console.log(`========================================`);
});
