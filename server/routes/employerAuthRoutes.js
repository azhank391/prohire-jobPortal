// routes/employerAuth.js
const express = require('express');
const router = express.Router();

const {
  registerEmployer,
  loginEmployer,
  getEmployerProfile,
  updateEmployerProfile,
  changePassword
} = require('../controllers/employerController');

const {
  validateEmployerRegistration,
  validateEmployerLogin,
  handleValidationErrors
} = require('../middleware/employerValidationMiddleware');

const { authenticateEmployer } = require('../middleware/employerMiddleware');

// Public routes
router.post('/register', 
  validateEmployerRegistration, 
  handleValidationErrors, 
  registerEmployer
);

router.post('/login', 
  validateEmployerLogin, 
  handleValidationErrors, 
  loginEmployer
);

// Protected routes (require authentication)
router.get('/profile', 
  authenticateEmployer, 
  getEmployerProfile
);

router.put('/profile', 
  authenticateEmployer, 
  updateEmployerProfile
);

router.put('/change-password', 
  authenticateEmployer, 
  changePassword
);

module.exports = router;