const express = require('express');
const router = express.Router();
const { auth, admin } = require('../middleware/auth');
const {
  getAllCarts,
  getCartStats,
  getCartByUserId,
  updateCartItem,
  removeCartItem,
  clearUserCart
} = require('../controllers/adminCartController');

// All routes require admin authentication
router.use(auth, admin);

// Get all carts
router.get('/', getAllCarts);

// Get cart statistics
router.get('/stats', getCartStats);

// Get cart by user ID
router.get('/user/:userId', getCartByUserId);

// Update cart item
router.put('/user/:userId/items/:itemId', updateCartItem);

// Remove cart item
router.delete('/user/:userId/items/:itemId', removeCartItem);

// Clear user's cart
router.delete('/user/:userId/clear', clearUserCart);

module.exports = router; 