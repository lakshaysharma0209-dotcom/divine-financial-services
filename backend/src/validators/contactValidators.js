const { body, param } = require('express-validator');
const { CONTACT_STATUSES } = require('../models/ContactMessage');

const createContactValidator = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 120 })
    .withMessage('Please enter your name.'),
  body('contactInfo')
    .trim()
    .isLength({ min: 5, max: 160 })
    .withMessage('Please enter a valid phone number or email address.'),
  body('subject')
    .trim()
    .isLength({ min: 2, max: 200 })
    .withMessage('Please enter a subject.'),
  body('message')
    .trim()
    .isLength({ min: 5, max: 2000 })
    .withMessage('Please enter your message (at least 5 characters).'),
];

const updateContactValidator = [
  param('id').isMongoId().withMessage('Invalid contact message ID.'),
  body('status')
    .isIn(CONTACT_STATUSES)
    .withMessage(`Status must be one of: ${CONTACT_STATUSES.join(', ')}.`),
];

module.exports = { createContactValidator, updateContactValidator };
