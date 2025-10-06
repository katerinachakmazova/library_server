const {VALIDATE_SCHEMA_BOOK, VALIDATE_SCHEMA_CUSTOMER, VALIDATION_SCHEMA_AUTHOR} = require('../utils/validationSchemas')

module.exports.validateCustomer = async (req, res, next) => {
  const {body} = req;
  try {
    const validatedCustomer = await VALIDATE_SCHEMA_CUSTOMER.validate(body);
    req.body = validatedCustomer;
    next();
  } catch (error) {
    next(error)
  }
}
module.exports.validateAuthor = async (req, res, next) => {
  const {body} = req;
  try {
    const validatedAuthor = await VALIDATION_SCHEMA_AUTHOR.validate(body);
    req.body = validatedAuthor;
    next();
  } catch (error) {
    next(error)
  }
}
module.exports.validateBook = async (req, res, next) => {
  const {body} = req;
  try {
    const validatedBook = await VALIDATE_SCHEMA_BOOK.validate(body);
    req.body = validatedBook;
    next();
  } catch (error) {
    next(error)
  }
}