const { Router } = require('express');
// =================================
const authorController = require('../controllers/authorsController');

const router = new Router();

router
  .route('/')
  .get(authorController.getAuthors)
  .post(authorController.createAuthor)
  .put(authorController.updateAuthor);
router
  .route('/:id')
  .get(authorController.getAuthorById)
  .delete(authorController.deleteAuthor);

  module.exports = router;