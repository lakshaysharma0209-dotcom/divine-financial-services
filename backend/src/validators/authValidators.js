const { body } = require('express-validator');

const registerValidator = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters.'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),
  body('phone')
    .optional({ values: 'falsy' })
    .trim()
    .custom((value) => {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10) {
        throw new Error('Phone number must contain at least 10 digits.');
      }
      return true;
    }),
  body('password')
    .isLength({ min: 8, max: 128 })
    .withMessage('Password must be at least 8 characters long.'),
];

const loginValidator = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required.'),
];

const updateProfileValidator = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters.'),
  body('phone')
    .optional({ values: 'falsy' })
    .trim()
    .custom((value) => {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10) {
        throw new Error('Phone number must contain at least 10 digits.');
      }
      return true;
    }),
];

module.exports = { registerValidator, loginValidator, updateProfileValidator };
