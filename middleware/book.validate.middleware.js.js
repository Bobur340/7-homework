const customValidator = require("../validator/author.validate");

module.exports = function customValidatorMiddleware(req, res, next) {
  try {
    const { error } = customValidator(req.body);

    if (error) {
return res.status(400).json( error );
    }

    next();
  } catch (error) {
    throw new Error(error);
  }
};