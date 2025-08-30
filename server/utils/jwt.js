// utils/jwt.js
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'my-secret-key';
const JWT_EXPIRE = '30d';

// Generate JWT token
const generateToken = (payload) => {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRE,
  });
};

// Verify JWT token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

// Generate tokens for employer
const generateEmployerTokens = (employer) => {
  const payload = {
    id: employer.id,
    email: employer.companyEmail,
    type: 'employer',
    company: employer.companyName
  };

  const accessToken = generateToken(payload);
  
  // Generate refresh token with longer expiry
  const refreshToken = jwt.sign(payload, JWT_SECRET, {
    expiresIn: '7d'
  });

  return {
    accessToken,
    refreshToken,
    tokenType: 'Bearer',
    expiresIn: JWT_EXPIRE
  };
};

module.exports = {
  generateToken,
  verifyToken,
  generateEmployerTokens,
  JWT_SECRET
};