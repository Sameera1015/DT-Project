const db = require('../db');

exports.placeOrder = async (req, res) => {
  const { user_name, roll_number, items, subtotal, tax, total, payment_method } = req.body;
  const order_id = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  try {
    const newOrder = await db.query(
      `INSERT INTO orders 
      (id, user_name, roll_number, items, subtotal, tax, total, payment_method) 
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [order_id, user_name, roll_number, JSON.stringify(items), subtotal, tax, total, payment_method]
    );

    res.status(201).json({ message: 'Order Successful', order_id: newOrder.rows[0].id });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

exports.getUserOrders = async (req, res) => {
  const { rollNumber } = req.params;
  try {
    const orders = await db.query('SELECT * FROM orders WHERE roll_number = $1 ORDER BY created_at DESC', [rollNumber]);
    res.json(orders.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await db.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(orders.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const updated = await db.query('UPDATE orders SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
    if (updated.rows.length === 0) return res.status(404).json({ message: 'Order Not Found' });
    res.json({ message: `Order updated to ${status}`, order: updated.rows[0] });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};
