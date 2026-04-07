const db = require('../db');

exports.submitFeedback = async (req, res) => {
  const { userName, rollNumber, rating, description } = req.body;
  try {
    await db.query(
      'INSERT INTO feedback (user_name, roll_number, rating, description) VALUES ($1, $2, $3, $4)',
      [userName, rollNumber, rating, description]
    );
    res.status(201).json({ success: true, message: 'Feedback received! Thank you for helping us improve.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error while saving feedback.', error: err.message });
  }
};

exports.getFeedback = async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM feedback ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error while fetching feedback.', error: err.message });
    }
};
