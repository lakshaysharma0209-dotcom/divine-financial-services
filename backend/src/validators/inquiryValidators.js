const { body, param } = require('express-validator');
const {
  CONSULTATION_MODES,
  EMPLOYMENT_TYPES,
  INQUIRY_STATUSES,
  LOAN_TYPES,
} = require('../models/LoanInquiry');

const createInquiryValidator = [
  body('fullName')
    .trim()
    .isLength({ min: 2, max: 120 })
    .withMessage('Please enter your full name (at least 2 characters).'),
  body('mobile')
    .trim()
    .custom((value) => {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10) {
        throw new Error('Please enter a valid 10-digit mobile number.');
      }
      return true;
    }),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email address.')
    .normalizeEmail(),
  body('loanType')
    .isIn(LOAN_TYPES)
    .withMessage('Please choose a valid loan or recovery service type.'),
  body('amount')
    .isFloat({ min: 10000 })
    .withMessage('Please enter a required amount of at least 10,000.')
    .toFloat(),
  body('employmentType')
    .isIn(EMPLOYMENT_TYPES)
    .withMessage('Please select a valid employment type.'),
  body('city')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Please enter your city.'),
  body('contactPreference')
    .optional()
    .isIn(CONSULTATION_MODES)
    .withMessage('Invalid consultation preference.'),
  body('message')
    .optional()
    .trim()
    .isLength({ max: 1500 })
    .withMessage('Additional message cannot exceed 1500 characters.'),
];

const inquiryIdValidator = [
  param('id').isMongoId().withMessage('Invalid inquiry ID.'),
];

const updateInquiryValidator = [
  ...inquiryIdValidator,
  body('status')
    .optional()
    .isIn(INQUIRY_STATUSES)
    .withMessage(`Status must be one of: ${INQUIRY_STATUSES.join(', ')}.`),
  body('advisorNotes')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Advisor notes cannot exceed 1000 characters.'),
];

module.exports = { createInquiryValidator, inquiryIdValidator, updateInquiryValidator };
