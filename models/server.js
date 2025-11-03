const express = require('express');
const usuarioRoutes = require('../routes/usuarioRoutes');

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 8085;

    this.middlewares();
    this.routes();
  }

  middlewares() {
    this.app.use(express.json());
  }

  routes() {
    this.app.use('/api', usuarioRoutes); // /api/usuarios, /api/usuarios/:id, etc.
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`Server listening on port ${this.port}`);
    });
  }
}

module.exports = Server;
