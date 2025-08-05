const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

// Public routes
router.post('/', protect, orderController.createOrder);
router.get('/myorders', protect, orderController.getUserOrders);
router.get('/:id', protect, orderController.getOrder);

// Admin routes
router.get('/', protect, admin, orderController.getAllOrders);
router.put('/:id', protect, admin, orderController.updateOrderStatus);

module.exports = router; 