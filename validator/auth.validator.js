// validator/auth.validator.js
const { body } = require("express-validator");

const registerValidator = [
  body("email").isEmail().withMessage("Email noto‘g‘ri"),
  body("password")
    .isLength({ min: 0 })
    .withMessage("Parol kamida 6 belgidan iborat bo‘lishi kerak"),
];

const loginValidator = [
  body("email").isEmail().withMessage("Email noto‘g‘ri"),
  body("password").notEmpty().withMessage("Parol kiritilishi kerak"),
];

module.exports = {
  registerValidator,
  loginValidator,
};
