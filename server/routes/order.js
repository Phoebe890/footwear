const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middleware/auth');
const {
  createOrder,
  getUserOrders,
  getOrder,
  updateOrderStatus,
  cancelOrder,
  getAllOrders
} = require('../controllers/orderController');
const {
  createOrderValidation,
  updateOrderStatusValidation
} = require('../middleware/orderValidate');

// User routes
router.post('/', protect, createOrderValidation, createOrder);
router.get('/my-orders', protect, getUserOrders);
router.get('/my-orders/:id', protect, getOrder);
router.post('/:id/cancel', protect, cancelOrder);

// Admin routes
router.get('/', protect, isAdmin, getAllOrders);
router.put('/:id/status', protect, isAdmin, updateOrderStatusValidation, updateOrderStatus);

module.exports = router; 