// routes/savedJobs.js
const express = require('express');
const router = express.Router();
const {isUser, tokenValidation} = require('../middleware/authMiddleware');
const {savedJobs} = require('../controllers/saveJobController')

// Save a job
router.post('/save/:jobId', tokenValidation, isUser, savedJobs);
module.exports = router;