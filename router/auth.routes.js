const express = require("express");
const { register, login, verify } = require("../controller/auth.ctr");
const { registerValidator, loginValidator } = require("../validator/auth.validator");
const { validationResult } = require("express-validator");

const router = express.Router();


const validate = (validators) => [
  ...validators,
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    next();
  },
];

// Routes
router.post("/register", validate(registerValidator), register);
router.post("/verify", verify);
router.post("/login", validate(loginValidator), login);

module.exports = router;
