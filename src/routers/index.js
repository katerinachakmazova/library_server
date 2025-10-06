const {Router} = require('express');
// ==============================
const authorsRouters = require('./authorsRouters')
const customersRouters = require('./customersRouters')
const booksRouters = require('./booksRouters')

const router = new Router();
router.use('/authors', authorsRouters);
router.use('/customers', customersRouters);
router.use('/books', booksRouters);

module.exports = router;