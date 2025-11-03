// __tests__/usuario.controller.test.js
const Usuario = require('../models/usuario'); 
const usuarioController = require('../controllers/usuarioController');

// Mock del modelo Sequelize
jest.mock('../models/usuario');

describe('UsuarioController - crearUsuario (unit)', () => {
  let req;
  let res;

  beforeEach(() => {
    req = { body: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    jest.clearAllMocks();
  });

  test('Debe regresar 400 si faltan campos obligatorios', async () => {
    req.body = { nombre: 'Andrés' }; // falta email y pass

    await usuarioController.crearUsuario(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        ok: false,
        errores: expect.any(Array),
      })
    );
  });

  test('Debe crear usuario si los datos son válidos', async () => {
    req.body = {
      nombre: 'Andrés',
      email: 'andres@example.com',
      pass: 'secreto123',
    };

    Usuario.create.mockResolvedValue({
      id: 1,
      ...req.body,
    });

    await usuarioController.crearUsuario(req, res);

    expect(Usuario.create).toHaveBeenCalledWith({
      nombre: 'Andrés',
      email: 'andres@example.com',
      pass: 'secreto123',
    });

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        ok: true,
        usuario: expect.objectContaining({
          id: 1,
          nombre: 'Andrés',
        }),
      })
    );
  });
});
