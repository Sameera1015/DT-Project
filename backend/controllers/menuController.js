const db = require('../db');

exports.getAllMenu = async (req, res) => {
  try {
    const menu = await db.query('SELECT * FROM menu ORDER BY id ASC');
    res.json(menu.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

exports.addMenuItem = async (req, res) => {
  const { name, description, price, category, image, available } = req.body;
  try {
    const newItem = await db.query(
      'INSERT INTO menu (name, description, price, category, image, available) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, description, price, category, image, available]
    );
    res.status(201).json(newItem.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

exports.updateMenuItem = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, category, image, available } = req.body;
  try {
    const updated = await db.query(
      'UPDATE menu SET name=$1, description=$2, price=$3, category=$4, image=$5, available=$6 WHERE id=$7 RETURNING *',
      [name, description, price, category, image, available, id]
    );
    if (updated.rows.length === 0) return res.status(404).json({ message: 'Item Not Found' });
    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

exports.deleteMenuItem = async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM menu WHERE id=$1', [id]);
    res.json({ message: 'Unit record relinquished from inventory.' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};
