const express = require('express');
const {
  createContact,
  getContacts,
  updateContactStatus,
} = require('../controllers/contactController');
const { authorize, optionalAuth, protect } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const {
  createContactValidator,
  updateContactValidator,
} = require('../validators/contactValidators');

const router = express.Router();

router
  .route('/')
  .post(optionalAuth, createContactValidator, validateRequest, createContact)
  .get(protect, getContacts);

router.patch(
  '/:id',
  protect,
  authorize('advisor', 'admin'),
  updateContactValidator,
  validateRequest,
  updateContactStatus
);

module.exports = router;
