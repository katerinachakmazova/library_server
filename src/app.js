const express = require('express');
// ================================
const router = require('./routers');
const {
  errorHandler,
  validationErrorHandler,
} = require('./middleware/errorHandlers');
const app = express();
app.use(express.json());
app.use(router);
app.use(validationErrorHandler, errorHandler);
module.exports = app;
