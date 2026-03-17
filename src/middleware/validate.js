const { body, validationResult } = require('express-validator');

const validateBook = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('year')
    .custom(value => {
      // Pastikan tipe data adalah number
      if (typeof value !== 'number') {
        throw new Error('Year must be a number');
      }
      // Pastikan integer
      if (!Number.isInteger(value)) {
        throw new Error('Year must be an integer');
      }
      // Rentang tahun (opsional)
      if (value < 1000 || value > new Date().getFullYear()) {
        throw new Error(`Year must be between 1000 and ${new Date().getFullYear()}`);
      }
      return true;
    }),
  body('is_published').isBoolean().withMessage('is_published must be a boolean'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array(),
      });
    }
    next();
  }
];

module.exports = { validateBook };

// Validation rules for borrowing creation/update
const validateBorrowing = [
  body('book_id').isUUID().withMessage('Valid book_id is required'),
  body('borrower').notEmpty().withMessage('Borrower name is required'),
  body('borrowed_at').isISO8601().withMessage('borrowed_at must be a valid ISO date'),
  body('returned_at').optional({ nullable: true }).isISO8601().withMessage('returned_at must be a valid ISO date'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array(),
      });
    }
    next();
  }
];

module.exports = { validateBook, validateBorrowing };