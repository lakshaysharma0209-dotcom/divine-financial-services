const express = require('express');
const {
  createTestimonial,
  deleteCalculation,
  getCalculations,
  getTestimonials,
  saveCalculation,
} = require('../controllers/domainController');
const { protect } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const {
  calculationIdValidator,
  createCalculationValidator,
  createTestimonialValidator,
} = require('../validators/domainValidators');

const router = express.Router();

router
  .route('/testimonials')
  .get(getTestimonials)
  .post(protect, createTestimonialValidator, validateRequest, createTestimonial);

router
  .route('/calculations')
  .get(protect, getCalculations)
  .post(protect, createCalculationValidator, validateRequest, saveCalculation);

router.delete(
  '/calculations/:id',
  protect,
  calculationIdValidator,
  validateRequest,
  deleteCalculation
);

module.exports = router;
