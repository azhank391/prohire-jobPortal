const express = require('express');// Import express
const router = express.Router();// Create a new router instance
const  {register,login}  = require('../controllers/authController');// Import login controller functions
// Middleware to parse JSON request bodies

router.post("/login", login); // Login route
// router.post("/employerRegisteration", employerRegisteration); // Employer registration route
router.post("/register", register); // Register route
module.exports = router;// Export the router