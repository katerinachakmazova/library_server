  const yup = require('yup');

  const VALIDATION_SCHEMA_AUTHOR = yup.object().shape({
    full_name: yup.string().min(4).max(40).required(),
    email: yup.string().email().required()
  })

  const VALIDATE_SCHEMA_CUSTOMER =yup.object().shape({
    full_name: yup.string().min(4).max(40).required(),
    email: yup.string().email().nullable(),
    phone: yup
    .string()
    .min(7, 'Phone number is too short')
    .max(20, 'phone number is too long')
    .matches(
      /^\+?[\d()-]+$/,
      'Phone number must only include numbers and +, (, ), -(optional)'
    ).nullable(),
    password: yup.string().min(6).required()
  })

  const VALIDATE_SCHEMA_BOOK = yup.object().shape({
    title: yup.string().min(3).required(),
    genre: yup.string().required(),
    shelf: yup.string().required()
  })
  module.exports = {
    VALIDATE_SCHEMA_BOOK, 
    VALIDATE_SCHEMA_CUSTOMER,
    VALIDATION_SCHEMA_AUTHOR
  }