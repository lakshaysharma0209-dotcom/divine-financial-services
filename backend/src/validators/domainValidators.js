const { body, param } = require('express-validator');

const createTestimonialValidator = [
  body('authorRole')
    .trim()
    .isLength({ min: 2, max: 120 })
    .withMessage('Please provide your role or loan category (e.g., Home Loan Client).'),
  body('rating')
    .optional()
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5.')
    .toInt(),
  body('quote')
    .trim()
    .isLength({ min: 10, max: 600 })
    .withMessage('Feedback quote must be between 10 and 600 characters.'),
];

const createCalculationValidator = [
  body('loanType').trim().notEmpty().withMessage('Loan type is required.'),
  body('amount')
    .isFloat({ min: 50000, max: 50000000 })
    .withMessage('Amount must be between 50,000 and 50,000,000.')
    .toFloat(),
  body('interestRate')
    .isFloat({ min: 1, max: 36 })
    .withMessage('Interest rate must be between 1% and 36%.')
    .toFloat(),
  body('tenureYears')
    .isInt({ min: 1, max: 30 })
    .withMessage('Tenure must be between 1 and 30 years.')
    .toInt(),
];

const calculationIdValidator = [
  param('id').isMongoId().withMessage('Invalid calculation ID.'),
];

module.exports = {
  createTestimonialValidator,
  createCalculationValidator,
  calculationIdValidator,
};
