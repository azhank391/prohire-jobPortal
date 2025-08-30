// middleware/auth.js
const { verifyToken } = require('../utils/jwt');
const { Employer } = require('../models'); // Assuming you have an Employer model defined

// Middleware to authenticate employer
const authenticateEmployer = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      return res.status(401).json({ 
        success: false, 
        message: 'Access token is required' 
      });
    }

    const token = authHeader.split(' ')[1]; // Bearer TOKEN
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'Access token is required' 
      });
    }

    // Verify token
    const decoded = verifyToken(token);
    
    // Check if it's an employer token
    if (decoded.type !== 'employer') {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied. Employer access required.' 
      });
    }

    // Find employer
    const employer = await Employer.findByPk(decoded.id);
    
    if (!employer) {
      return res.status(401).json({ 
        success: false, 
        message: 'Employer not found' 
      });
    }

    // Add employer to request object
    req.employer = employer;
    next();

  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid or expired token' 
    });
  }
};

// Optional middleware - authenticate if token exists
const optionalEmployerAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader) {
      const token = authHeader.split(' ')[1];
      if (token) {
        const decoded = verifyToken(token);
        if (decoded.type === 'employer') {
          const employer = await Employer.findByPk(decoded.id);
          if (employer) {
            req.employer = employer;
          }
        }
      }
    }
    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
};

module.exports = {
  authenticateEmployer,
  optionalEmployerAuth
};