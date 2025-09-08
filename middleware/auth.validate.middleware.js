const BaseError = require("../error/base.error");
const is_empty = require("./is-empty");


const validateRegister = (req, res, next) => {
    let { username, email, password } = req.body;
    let errors = {};

    username = !is_empty(username) ? username : "";
    email = !is_empty(email) ? email : "";
    password = !is_empty(password) ? password : "";

    if (is_empty(username)) {
        errors.username = "Username kiritish majburiy";
    }

    if (is_empty(email)) {
        errors.email = "Email kiritish majburiy";
    } else if (!email.includes("@")) {
        errors.email = "Yaroqli email manzilini kiriting";
    }

    if (is_empty(password)) {
        errors.password = "Parol kiritish majburiy";
    }

    if (!is_empty(errors)) {
        return next(BaseError.BadRequest("Validatsiya xatosi", errors));
    }

    next();
};


const validateLogin = (req, res, next) => {
    let { email, password } = req.body;
    let errors = {};

    email = !is_empty(email) ? email : "";
    password = !is_empty(password) ? password : "";

    if (is_empty(email)) {
        errors.email = "Email kiritish majburiy";
    }

    if (is_empty(password)) {
        errors.password = "Parol kiritish majburiy";
    }

    if (!is_empty(errors)) {
        return next(BaseError.BadRequest("Validatsiya xatosi", errors));
    }

    next();
};

module.exports = {
    validateRegister,
    validateLogin,
};