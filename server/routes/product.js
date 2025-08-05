const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
  getFeaturedProducts
} = require('../controllers/productController');
const {
  createProductValidation,
  updateProductValidation,
  reviewValidation
} = require('../middleware/productValidate');

// Featured products route (must be before /:id routes)
router.get('/featured', getFeaturedProducts);

// Upload route (must be before /:id routes)
router.post('/upload', protect, isAdmin, upload.array('image', 5), (req, res) => {
  try {
    const urls = req.files.map(file => file.path);
    res.json({ urls });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Public routes
router.get('/', getProducts);
router.get('/:id', getProduct);

// Admin routes
router.post('/', protect, isAdmin, upload.array('image', 5), createProduct);
router.put('/:id', protect, isAdmin, upload.array('image', 5), updateProduct);
router.delete('/:id', protect, isAdmin, deleteProduct);

// User routes
router.post('/:id/reviews', protect, reviewValidation, addReview);

module.exports = router; 