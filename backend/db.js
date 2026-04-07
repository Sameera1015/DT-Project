require('dotenv').config();
const { Pool } = require('pg');
const bcrypt = require('bcryptjs');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

pool.on('connect', () => {
  console.log('PostgreSQL Connected...');
});

pool.on('error', (err) => {
  console.error('Unexpected DB Error:', err);
});

const initDB = async () => {
  try {
    // USERS TABLE
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        roll_number TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL DEFAULT 'user'
      );
    `);

    // MENU TABLE
    await pool.query(`
      CREATE TABLE IF NOT EXISTS menu (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        price NUMERIC NOT NULL,
        category TEXT,
        image TEXT,
        available BOOLEAN DEFAULT true
      );
    `);

    // ORDERS TABLE
    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        user_name TEXT,
        roll_number TEXT,
        items JSONB,
        subtotal NUMERIC,
        tax NUMERIC,
        total NUMERIC,
        payment_method TEXT,
        status TEXT DEFAULT 'Placed',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Seed Admin
    const adminCheck = await pool.query('SELECT * FROM users WHERE roll_number = $1', ['ADMIN01']);
    if (adminCheck.rows.length === 0) {
      const hashedPass = await bcrypt.hash('admin123', 10);
      await pool.query('INSERT INTO users (name, roll_number, password, role) VALUES ($1, $2, $3, $4)', ['Administrator', 'ADMIN01', hashedPass, 'admin']);
    }

    // Seed Users
    const userCheck = await pool.query('SELECT * FROM users WHERE roll_number = $1', ['CS001']);
    if (userCheck.rows.length === 0) {
      const hashedPass = await bcrypt.hash('pass123', 10);
      await pool.query('INSERT INTO users (name, roll_number, password, role) VALUES ($1, $2, $3, $4)', ['Raheem Sulthan', 'CS001', hashedPass, 'user']);
      await pool.query('INSERT INTO users (name, roll_number, password, role) VALUES ($1, $2, $3, $4)', ['Shaik Raheema', 'CS002', hashedPass, 'user']);
    }

    // Seed Menu
    const menuCheck = await pool.query('SELECT COUNT(*) FROM menu');
    if (parseInt(menuCheck.rows[0].count) === 0) {
        const menuItems = [
            { name:"Spicy Burger", category:"Snacks", price:80, image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80", description:"Juicy patty with spicy sauce and fresh veggies" },
            { name:"Margherita Pizza", category:"Lunch", price:120, image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&q=80", description:"Classic tomato base with mozzarella and basil" },
            { name:"Veggie Salad", category:"Lunch", price:60, image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80", description:"Fresh garden vegetables with olive oil dressing" },
            { name:"Creamy Pasta", category:"Lunch", price:90, image:"https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=500&q=80", description:"Penne in white sauce with herbs" },
            { name:"Chicken Biryani", category:"Lunch", price:110, image:"https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=80", description:"Aromatic basmati rice with spiced chicken" },
            { name:"Masala Dosa", category:"Breakfast", price:40, image:"https://images.unsplash.com/photo-1630383249896-424e482df921?w=500&q=80", description:"Crispy dosa with potato masala and chutney" },
            { name:"Samosa", category:"Snacks", price:20, image:"https://images.unsplash.com/photo-1601050690597-df056fb01793?w=500&q=80", description:"Crispy pastry with spiced potato filling" },
            { name:"Masala Tea", category:"Beverages", price:15, image:"https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&q=80", description:"Hot spiced chai with ginger and cardamom" },
            { name:"Cold Coffee", category:"Beverages", price:45, image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80", description:"Chilled blended coffee with milk and sugar" },
            { name:"Veg Sandwich", category:"Breakfast", price:50, image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", description:"Toasted sandwich with vegetables and cheese" },
            { name:"Veg Noodles", category:"Snacks", price:70, image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80", description:"Stir fried noodles with vegetables" },
            { name:"Fresh Lime Juice", category:"Beverages", price:30, image:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80", description:"Chilled lime juice with mint and black salt" }
        ];
        for (const item of menuItems) {
            await pool.query(
                'INSERT INTO menu (name, description, price, category, image) VALUES ($1, $2, $3, $4, $5)',
                [item.name, item.description, item.price, item.category, item.image]
            );
        }
    }
    // FEEDBACK TABLE
    await pool.query(`
      CREATE TABLE IF NOT EXISTS feedback (
        id SERIAL PRIMARY KEY,
        user_name TEXT,
        roll_number TEXT,
        rating INTEGER,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    
    console.log('Database verification complete.');
  } catch (err) {
    console.error('DB Initialization Error:', err);
  }
};

module.exports = {
  query: (text, params) => pool.query(text, params),
  initDB
};