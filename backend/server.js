require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { initDB } = require('./db');
const authRoutes = require('./routes/authRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');
const feedbackRoutes = require('./routes/feedbackRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
// MIDDLEWARE
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(express.json());

// INITIALIZE DB
initDB();

// ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/feedback', feedbackRoutes);

app.get('/', (req, res) => res.json({ status: 'Online', service: 'CampusEats REST Admin' }));

app.listen(PORT, () => {
    console.log(`Server executing at port: ${PORT}`);
});
