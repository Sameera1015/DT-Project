const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { name, rollNumber, password } = req.body;
  
  try {
    const userExist = await db.query('SELECT * FROM users WHERE roll_number = $1', [rollNumber]);
    if (userExist.rows.length > 0) return res.status(400).json({ message: 'User already exists' });

    const hashedPass = await bcrypt.hash(password, 10);
    const newUser = await db.query(
      'INSERT INTO users (name, roll_number, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, rollNumber, hashedPass, 'user']
    );

    res.status(201).json({ message: 'Registration Successful' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};

exports.login = async (req, res) => {
  const { rollNumber, password, role } = req.body;

  try {
    const user = await db.query('SELECT * FROM users WHERE roll_number = $1 AND role = $2', [rollNumber, role]);
    if (user.rows.length === 0) return res.status(401).json({ message: 'Invalid Credentials or Role' });

    const isMatch = await bcrypt.compare(password, user.rows[0].password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid Password' });

    const token = jwt.sign(
      { id: user.rows[0].id, name: user.rows[0].name, rollNumber, role: user.rows[0].role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { name: user.rows[0].name, rollNumber, role: user.rows[0].role } });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
};
