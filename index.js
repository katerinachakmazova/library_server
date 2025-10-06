const http = require('http');
// ========================
require('dotenv').config();
// ========================
const app = require('./src/app')

const PORT = process.env.PORT;
const HOST_NAME = '127.0.0.1';
const server = http.createServer(app);
server.listen(PORT, HOST_NAME, () => {
  console.log(`Server running at http://${HOST_NAME}:${PORT}`)
});

