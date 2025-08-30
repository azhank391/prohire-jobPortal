const express = require('express');
const router = express.Router();
const applicationController = require('../controllers/applicationController');
const { 
    tokenValidation, 
    isUser, 
    isEmployer, 
    // canAccessApplication,
    // isResourceOwner 
} = require('../middleware/authMiddleware');

// Submit new application - only for users
router.post('/submit',
    tokenValidation,
    isUser,
    applicationController.submitApplication
);

// // Get applications for an employer - only for employers
// router.get('/employer/:employerId',
//     tokenValidation,
//     isEmployer,
//     // isResourceOwner('employerId'), // Ensure employer can only see their own applications
//     applicationController.getEmployerApplications
// );

// // Get applications for a specific job - only for the job's employer
// router.get('/job/:jobId',
//     tokenValidation,
//     isEmployer,
//     // You might want to add middleware to check if employer owns this job
//     applicationController.getJobApplications
// );

// // Get applications for a user - only for the user themselves
// router.get('/user/:userId',
//     tokenValidation,
//     isUser, // Ensure only users can access this endpoint
//     isResourceOwner('userId'), // Ensure user can only see their own applications
//     applicationController.getUserApplications
// );

// // Update application status - only for employers
// router.patch('/:id/status',
//     tokenValidation, // Changed from authenticateToken for consistency
//     isEmployer,
//     canAccessApplication,
//     applicationController.updateApplicationStatus
// );

// // Optional: Get single application details
// router.get('/:id',
//     tokenValidation,
//     // This could be accessible by both user (if it's their application) and employer (if it's for their job)
//     applicationController.getApplicationById
// );

// // Optional: Delete application - only by the user who created it
// router.delete('/:id',
//     tokenValidation,
//     isUser,
//     // You'd need additional middleware to check if user owns this application
//     applicationController.deleteApplication
// );

module.exports = router;