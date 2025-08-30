const jwt = require("jsonwebtoken");
const Jwt_Secret = "my_secret_key";
const { Application } = require("../models");

// Basic token validation middleware
const tokenValidation = (req, res, next) => {
    const token = req.headers["authorization"];
    if (!token) {
        return res.status(401).json({ message: "Authorization token required" });
    }
    try {
        // First extract the token
        const bearer = token.split(" ")[1];
        // Verify the token with the jwt secret
        const verified = jwt.verify(bearer, Jwt_Secret);
        
        // Debug log to see what's in the token
        console.log('Decoded token:', verified);
        
        req.user = verified;
        next();
    } catch (error) {
        console.log('Token verification error:', error);
        return res.status(401).json({ message: "Invalid Token" });
    }
};

// Middleware to check if user has 'user' role
const isUser = (req, res, next) => {
    console.log('Checking user role:', req.user);
    
    if (!req.user) {
        return res.status(401).json({ message: "Authentication required" });
    }
    
    // Debug log
    console.log('User role comparison:', {
        userRole: req.user.role,
        expectedRole: 'User',
        matches: req.user.role === 'User'
    });

    if (req.user.role !== 'User') {
        return res.status(403).json({ message: "Access denied. User role required." });
    }
    
    next();
};

// Middleware to check if user has 'employer' role
const isEmployer = (req, res, next) => {
    console.log('Checking employer role:', req.user);
    
    if (!req.user) {
        return res.status(401).json({ message: "Authentication required" });
    }
    
    if (req.user.role !== 'employer') {
        return res.status(403).json({ message: "Access denied. Employer role required." });
    }
    
    next();
};

// Middleware to check if user owns the application or is the employer
// const canAccessApplication = async (req, res, next) => {
//     try {
//         const applicationId = req.params.id;
//         const application = await Application.findByPk(applicationId);
        
//         if (!application) {
//             return res.status(404).json({ message: "Application not found" });
//         }

//         if (
//             (req.user.role === 'user' && application.userId === req.user.id) ||
//             (req.user.role === 'employer' && application.employerId === req.user.employerId)
//         ) {
//             req.application = application; // Attach application to request for later use
//             next();
//         } else {
//             res.status(403).json({ message: "You don't have permission to access this application" });
//         }
//     } catch (error) {
//         console.error('Error in canAccessApplication:', error);
//         res.status(500).json({ message: "Error checking application access" });
//     }
// };

// // Additional middleware for checking if user owns a resource
// const isResourceOwner = (resourceParam = 'userId') => {
//     return (req, res, next) => {
//         console.log('Checking resource ownership:', {
//             user: req.user,
//             resourceParam,
//             paramValue: req.params[resourceParam]
//         });
        
//         if (!req.user) {
//             return res.status(401).json({ message: "Authentication required" });
//         }
        
//         const resourceId = parseInt(req.params[resourceParam]);
//         if (req.user.id !== resourceId) {
//             return res.status(403).json({ message: "Access denied. You can only access your own resources." });
//         }
        
//         next();
//     };
// };

module.exports = {
    tokenValidation,
    isUser,
    isEmployer,
};