const express = require('express');
const {
  createInquiry,
  deleteInquiry,
  getInquiries,
  getInquiryById,
  updateInquiry,
} = require('../controllers/inquiryController');
const { authorize, optionalAuth, protect } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const {
  createInquiryValidator,
  inquiryIdValidator,
  updateInquiryValidator,
} = require('../validators/inquiryValidators');

const router = express.Router();

router
  .route('/')
  .post(optionalAuth, createInquiryValidator, validateRequest, createInquiry)
  .get(protect, getInquiries);

router
  .route('/:id')
  .get(protect, inquiryIdValidator, validateRequest, getInquiryById)
  .patch(
    protect,
    authorize('advisor', 'admin'),
    updateInquiryValidator,
    validateRequest,
    updateInquiry
  )
  .delete(protect, inquiryIdValidator, validateRequest, deleteInquiry);

module.exports = router;
