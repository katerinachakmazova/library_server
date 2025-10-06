const {Router} = require('express');
// ==============================
const authorsRouters = require('./authorsRouters')
const router = new Router();
router.use('/authors', authorsRouters);

module.exports = router;