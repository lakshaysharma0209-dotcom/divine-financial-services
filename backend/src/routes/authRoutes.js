const express = require('express');
const { getMe, login, register, updateProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { validateRequest } = require('../middleware/validateRequest');
const {
  loginValidator,
  registerValidator,
  updateProfileValidator,
} = require('../validators/authValidators');

const router = express.Router();

router.post('/register', registerValidator, validateRequest, register);
router.post('/login', loginValidator, validateRequest, login);
router.get('/me', protect, getMe);
router.patch('/me', protect, updateProfileValidator, validateRequest, updateProfile);

module.exports = router;
