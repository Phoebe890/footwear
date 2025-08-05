const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  initializePayment,
  verifyPayment,
  getPaymentStatus
} = require('../controllers/paymentController');

// Initialize payment for an order
router.post('/initialize', protect, initializePayment);

// Verify payment callback
router.get('/verify', verifyPayment);

// Get payment status
router.get('/status/:orderId', protect, getPaymentStatus);

module.exports = router; 