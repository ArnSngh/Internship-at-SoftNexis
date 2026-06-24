const express  = require('express');
const router   = express.Router();
const { register, login } = require('../controllers/authController');
const { body, validationResult } = require('express-validator');

// Input validation for auth endpoints
const validateAuth = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

// POST /api/auth/register
router.post('/register', validateAuth, register);

// POST /api/auth/login
router.post('/login', validateAuth, login);

module.exports = router;
