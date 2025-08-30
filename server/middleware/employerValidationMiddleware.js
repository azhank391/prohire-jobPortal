// middleware/validation.js
const { body, validationResult } = require("express-validator");

// Validation rules for employer registration
const validateEmployerRegistration = [
  body("companyName")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Company name must be between 2 and 100 characters"),

  body("companyEmail")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email"),
  body("industry")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Industry must be between 2 and 100 characters"),
  body("companySize")
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage("Company size must be between 2 and 100 characters"),
  body("website")
    .optional()
    .isURL()
    .withMessage("Please provide a valid website URL"),
  body("phoneNumber")
    .trim()
    .isLength({ min: 10, max: 15 })
    .withMessage("Phone number must be between 10 and 15 characters"),

  body("password")
    .isLength({ min: 6, max: 100 })
    .withMessage("Password must be between 6 and 100 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/)
    .withMessage(
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
  body("companyDescription")
    .isLength({ max: 1000 })
    .withMessage("Company description must not exceed 1000 characters"),
];

// Validation rules for employer login
const validateEmployerLogin = [
  body("companyEmail")
    .isEmail()
    .normalizeEmail()
    .withMessage("Please provide a valid email"),

  body("password").notEmpty().withMessage("Password is required"),
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map((error) => ({
      field: error.path,
      message: error.msg,
      value: error.value,
    }));

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errorMessages,
    });
  }

  next();
};

module.exports = {
  validateEmployerRegistration,
  validateEmployerLogin,
  handleValidationErrors,
};
