const express = require('express');// Import express
const router = express.Router();// Create a new router instance
const { getJobs, postJob, jobDetails,updateJob,deleteJob, getMyJobApplicants, getAllJobsByEmployer,getUserApplications } = require('../controllers/job.controller');// Import job controller functions
const { tokenValidation, isUser } = require('../middleware/authMiddleware');
const {authenticateEmployer} = require('../middleware/employerMiddleware');// Import authentication middleware

// Middleware to parse JSON request bodies
router.use(express.json());// Parse JSON request bodies
router.get("/get-jobs", getJobs); // Get all jobs
router.post("/post-job",authenticateEmployer, postJob); // Post a job
router.get("/job-details/:id", jobDetails); // Get job by ID
router.put("/update-job/:id",authenticateEmployer, updateJob);//update a job by id
router.delete("/delete-job/:id",authenticateEmployer, deleteJob);
//applications for the employer routes 
router.get("/my-job-applicants", authenticateEmployer,getMyJobApplicants);// Get job applicants for the employer
router.get("/my-jobs", authenticateEmployer, getAllJobsByEmployer);// Get all jobs by employer
router.get('/my-applications', tokenValidation, isUser, getUserApplications);
module.exports = router;// Export the router