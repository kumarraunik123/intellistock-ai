
const express = require("express");
const { body } = require("express-validator");

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const validateRequest = require("../middleware/validateMiddleware");

const router = express.Router();

const validateRegistration = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ max: 100 })
    .withMessage("Name cannot exceed 100 characters"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email")
    .normalizeEmail(),

  body("password")
    .isString()
    .isLength({ min: 8 })
    .withMessage("Password must be at least 8 characters"),
];

const validateLogin = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Enter a valid email")
    .normalizeEmail(),

  body("password")
    .isString()
    .notEmpty()
    .withMessage("Password is required"),
];

router.post(
  "/register",
  validateRegistration,
  validateRequest,
  registerUser
);

router.post(
  "/login",
  validateLogin,
  validateRequest,
  loginUser
);

module.exports = router;  

