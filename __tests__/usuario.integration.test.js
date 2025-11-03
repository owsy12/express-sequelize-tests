// __tests__/usuario.integration.test.js
const request = require('supertest');
const app = require('../app'); // esto viene de module.exports = server.app en app.js

describe('API /api/usuarios (integración)', () => {
  test('Debe rechazar creación de usuario sin email', async () => {
    const res = await request(app)
      .post('/api/usuarios')
      .send({ nombre: 'Andrés', pass: 'secreto123' });

    expect(res.statusCode).toBe(400);
    expect(res.body).toHaveProperty('ok', false);
    expect(res.body).toHaveProperty('errores');
  });

  test('Debe crear usuario con datos válidos', async () => {
    const res = await request(app)
      .post('/api/usuarios')
      .send({
        nombre: 'Andrés',
        email: `andres${Date.now()}@example.com`, // para evitar duplicados
        pass: 'secreto123',
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('ok', true);
    expect(res.body.usuario).toHaveProperty('id');
  });

  test('Debe obtener lista de usuarios', async () => {
    const res = await request(app).get('/api/usuarios');

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('ok', true);
    expect(Array.isArray(res.body.usuarios)).toBe(true);
  });
});
