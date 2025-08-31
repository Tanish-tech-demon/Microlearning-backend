// backend/Routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const verifyToken = require('../jwt');
const { listUsers, getUser, updateUser, deleteUser } = require('../Controller/adminController');

// Simple role gate (uses req.role populated by verifyToken)
function ensureAdmin(req, res, next) {
  if (req.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin only' });
  }
  next();
}

router.use(verifyToken, ensureAdmin);

router.get('/users', listUsers);
router.get('/users/:id', getUser);
router.patch('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

module.exports = router;
