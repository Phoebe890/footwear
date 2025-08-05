const { body } = require('express-validator');
const { validate } = require('./validate');

exports.createProductValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 2 })
    .withMessage('Product name must be at least 2 characters long'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Product description is required')
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters long'),

  body('price')
    .notEmpty()
    .withMessage('Price is required')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('images')
    .isArray()
    .withMessage('Images must be an array')
    .notEmpty()
    .withMessage('At least one image is required'),

  body('category')
    .trim()
    .notEmpty()
    .withMessage('Category is required')
    .isIn(['men', 'women', 'kids', 'sports', 'casual'])
    .withMessage('Invalid category'),

  body('brand')
    .trim()
    .notEmpty()
    .withMessage('Brand is required'),

  body('sizes')
    .isArray()
    .withMessage('Sizes must be an array')
    .notEmpty()
    .withMessage('At least one size is required'),

  body('colors')
    .isArray()
    .withMessage('Colors must be an array')
    .notEmpty()
    .withMessage('At least one color is required'),

  body('stock')
    .notEmpty()
    .withMessage('Stock quantity is required')
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),

  validate
];

exports.updateProductValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2 })
    .withMessage('Product name must be at least 2 characters long'),

  body('description')
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters long'),

  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),

  body('category')
    .optional()
    .trim()
    .isIn(['men', 'women', 'kids', 'sports', 'casual'])
    .withMessage('Invalid category'),

  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),

  validate
];

exports.reviewValidation = [
  body('rating')
    .notEmpty()
    .withMessage('Rating is required')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),

  body('comment')
    .optional()
    .trim()
    .isLength({ min: 5 })
    .withMessage('Comment must be at least 5 characters long'),

  validate
]; 