const { body, validationResult } = require('express-validator');

// Task 1: Validate product input
exports.validateProduct = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required'),

  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a non-negative number'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
