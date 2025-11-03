require('dotenv').config();
const sequelize = require('./models/database');
const Server = require('./models/server');

// Creamos instancia del servidor (que internamente crea el app de Express)
const server = new Server();

// Sincronizamos la base de datos
sequelize.sync()
  .then(() => {
    console.log('Conexión a la base de datos establecida');

    if (process.env.NODE_ENV !== 'test') {
      server.listen();
    }
  })
  .catch((err) => console.log('Error al conectar a la base de datos:', err));

// Exportamos el app para Supertest / Jest
module.exports = server.app;
