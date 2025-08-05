const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middleware/auth');
const {
  registerValidation,
  loginValidation,
  profileValidation,
  passwordValidation,
  validate
} = require('../middleware/validate');
const {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
  getAllUsers,
  updateUserRole,
  updateUserStatus
} = require('../controllers/userController');

// Public routes
router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);

// Protected routes
router.get('/profile', protect, getProfile);
router.put('/profile', protect, profileValidation, validate, updateProfile);
router.put('/change-password', protect, passwordValidation, validate, changePassword);

// Admin routes
router.get('/', protect, isAdmin, getAllUsers);
router.put('/:id/role', protect, isAdmin, updateUserRole);
router.put('/:id/status', protect, isAdmin, updateUserStatus);

module.exports = router; 