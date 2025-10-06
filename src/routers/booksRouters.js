const { Router } = require('express');
// =================================
const booksController = require('../controllers/booksController');
const {validateBook} = require('../middleware/validate.mw')

const router = new Router();

router
  .route('/')
  .get(booksController.getBooks)
  .post(validateBook, booksController.createBook)
  .put(validateBook, booksController.updateBook);
router
  .route('/:id')
  .get(booksController.getBookById)
  .delete(booksController.deleteBook);

  module.exports = router;