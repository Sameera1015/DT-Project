const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { name, rollNumber, password, role } = req.body;
  try {
    const userExist = await db.query('SELECT * FROM users WHERE roll_number = $1', [rollNumber]);
    if (userExist.rows.length > 0) return res.status(400).json({ success: false, message: 'Identity already catalogued.' });

    const hashedPass = await bcrypt.hash(password, 10);
    const userRole = role || 'user';
    await db.query(
      'INSERT INTO users (name, roll_number, password, role) VALUES ($1, $2, $3, $4)',
      [name, rollNumber, hashedPass, userRole]
    );

    res.status(201).json({ success: true, message: 'Identity engaged successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server logic anomaly.', error: err.message });
  }
};

exports.login = async (req, res) => {
  const { rollNumber, password, role } = req.body;
  try {
    const user = await db.query('SELECT * FROM users WHERE roll_number = $1 AND role = $2', [rollNumber, role]);
    if (user.rows.length === 0) return res.status(401).json({ success: false, message: 'Invalid identity or role.' });

    const isMatch = await bcrypt.compare(password, user.rows[0].password);
    if (!isMatch) return res.status(401).json({ success: false, message: 'Authorization key mismatch.' });

    const token = jwt.sign(
      { id: user.rows[0].id, name: user.rows[0].name, rollNumber, role: user.rows[0].role },
      process.env.JWT_SECRET || 'supersecret123',
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      token,
      user: {
        name: user.rows[0].name,
        rollNumber: user.rows[0].roll_number,
        role: user.rows[0].role
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server logic anomaly.', error: err.message });
  }
};
