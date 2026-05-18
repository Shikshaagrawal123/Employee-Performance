// =============================================
// middleware/validators.js
// Request validation rules using express-validator
// =============================================

const { body } = require("express-validator");

// Signup validation rules
const signupValidation = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 50 }).withMessage("Name must be 2-50 characters"),

  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please enter a valid email"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
];

// Login validation rules
const loginValidation = [
  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please enter a valid email"),

  body("password")
    .notEmpty().withMessage("Password is required"),
];

// Employee creation validation rules
const employeeValidation = [
  body("name")
    .trim()
    .notEmpty().withMessage("Employee name is required")
    .isLength({ min: 2, max: 100 }).withMessage("Name must be 2-100 characters"),

  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Please enter a valid email"),

  body("department")
    .trim()
    .notEmpty().withMessage("Department is required"),

  body("skills")
    .notEmpty().withMessage("Skills are required"),

  body("performanceScore")
    .notEmpty().withMessage("Performance score is required")
    .isFloat({ min: 0, max: 100 }).withMessage("Performance score must be between 0 and 100"),

  body("yearsOfExperience")
    .notEmpty().withMessage("Years of experience is required")
    .isFloat({ min: 0, max: 50 }).withMessage("Years of experience must be between 0 and 50"),
];

module.exports = { signupValidation, loginValidation, employeeValidation };
