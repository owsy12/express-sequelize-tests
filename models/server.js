// models/server.js
const express = require('express');
const usuarioRoutes = require('../routes/usuarioRoutes');
const authRoutes = require('../routes/authRoutes');
const verifyToken = require('../middlewares/verifyToken');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 8085;

    this.middlewares();
    this.configSwagger();
    this.routes();
  }

  middlewares() {
    this.app.use(express.json());
  }

  configSwagger() {
    const swaggerOptions = {
      definition: {
        openapi: '3.0.0',
        info: {
          title: 'API de Usuarios',
          version: '1.0.0',
          description: 'API de usuarios con JWT RSA, Express, Sequelize y Swagger',
        },
        servers: [
          { url: 'http://localhost:8085' },
        ],
        components: {
          schemas: {
            Usuario: {
              type: 'object',
              properties: {
                id: { type: 'integer', example: 1 },
                nombre: { type: 'string', example: 'Andrés' },
                email: { type: 'string', example: 'andres@example.com' },
                pass: { type: 'string', example: 'secreto123' },
              },
            },
            UsuarioInput: {
              type: 'object',
              required: ['nombre', 'email', 'pass'],
              properties: {
                nombre: { type: 'string', example: 'Andrés' },
                email: { type: 'string', example: 'andres@example.com' },
                pass: { type: 'string', example: 'secreto123' },
              },
            },
          },
        },
      },
      apis: ['./routes/usuarioRoutes.js'],
    };

    const swaggerSpec = swaggerJsDoc(swaggerOptions);
    this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  }

  routes() {
    // Ruta pública para login
    this.app.use('/', authRoutes);      

    // Rutas protegidas de usuarios
    this.app.use('/api', verifyToken, usuarioRoutes); 
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`Server listening on port ${this.port}`);
    });
  }
}

module.exports = Server;
