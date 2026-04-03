const express = require('express');
const router = express.Router();
const { getAllMenu, addMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');
const { authMiddleware, isAdmin } = require('../middleware/authMiddleware');

router.get('/', getAllMenu);
router.post('/', authMiddleware, isAdmin, addMenuItem);
router.put('/:id', authMiddleware, isAdmin, updateMenuItem);
router.delete('/:id', authMiddleware, isAdmin, deleteMenuItem);

module.exports = router;
