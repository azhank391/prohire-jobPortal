// controllers/employerAuthController.js
const { Employer } = require('../models');
const { generateEmployerTokens } = require('../utils/jwt');

// Register employer
const registerEmployer = async (req, res) => {
  try {
    const { companyName, companyEmail, password, industry, companySize, phoneNumber, companyDescription } = req.body;
    // Check if employer already exists
    const existingEmployer = await Employer.findOne({ where: { companyEmail } });
    if (existingEmployer) {
      return res.status(400).json({
        success: false,
        message: 'Employer with this email already exists'
      });
    }

    // Create new employer
    const employer = await Employer.create({
      companyName,
      companyEmail,
      password,
      industry,
      companySize,
      website: req.body.website || null, // Optional field
      industry,
      companySize,
      phoneNumber,
      companyDescription
    });

    // Generate tokens
    const tokens = generateEmployerTokens(employer);

    res.status(201).json({
      success: true,
      message: 'Employer registration successful',
      data: {
        employer: employer.toJSON(),
        ...tokens
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle Sequelize validation errors
    if (error.name === 'SequelizeValidationError') {
      const errors = error.errors.map(err => ({
        field: err.path,
        message: err.message
      }));
      
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    // Handle unique constraint errors
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Login employer
const loginEmployer = async (req, res) => {
  try {
    const { companyEmail, password } = req.body;

    // Find employer by email
    const employer = await Employer.findOne({ where: { companyEmail } });
    if (!employer) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Validate password
    const isValidPassword = await employer.validatePassword(password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate tokens
    const tokens = generateEmployerTokens(employer);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        employer: employer.toJSON(),
        ...tokens
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Get employer profile
const getEmployerProfile = async (req, res) => {
  try {
    const employer = req.employer;

    res.status(200).json({
      success: true,
      data: {
        employer: employer.toJSON()
      }
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Update employer profile
const updateEmployerProfile = async (req, res) => {
  try {
    const employer = req.employer;
    const { companyName, companyEmail, phoneNumber, companyDescription } = req.body;

    // Update employer fields (excluding email and password)
    await employer.update({
      companyName: companyName || employer.companyName,
      companyEmail: companyEmail || employer.companyEmail,
      phoneNumber: phoneNumber || employer.phoneNumber,
      companyDescription: companyDescription || employer.companyDescription
    });

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: {
        employer: employer.toJSON()
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

// Change password
const changePassword = async (req, res) => {
  try {
    const employer = req.employer;
    const { currentPassword, newPassword } = req.body;

    // Validate current password
    const isValidPassword = await employer.validatePassword(currentPassword);
    if (!isValidPassword) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Update password
    await employer.update({ password: newPassword });

    res.status(200).json({
      success: true,
      message: 'Password changed successfully'
    });

  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

module.exports = {
  registerEmployer,
  loginEmployer,
  getEmployerProfile,
  updateEmployerProfile,
  changePassword
};