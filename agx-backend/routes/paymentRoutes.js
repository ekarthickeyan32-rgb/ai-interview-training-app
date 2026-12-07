const express = require('express');
const { createOrder } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Using createOrder for both for now, as it handles the logic internally
router.post('/razorpay/order', protect, createOrder);
router.post('/stripe/intent', protect, createOrder);
router.post('/verify', protect, (req, res) => res.json({ success: true }));

module.exports = router;
