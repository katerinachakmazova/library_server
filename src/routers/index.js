const {Router} = require('express');
// ==============================
const authorsRouters = require('./authorsRouters')
const customersRouters = require('./customersRouters')
const router = new Router();
router.use('/authors', authorsRouters);
router.use('/customers', customersRouters);

module.exports = router;