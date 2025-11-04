// controllers/authController.js
const jwt = require('jsonwebtoken');
const Usuario = require('../models/usuario');
const { privateKey, signOptions } = require('../config/jwt');

exports.login = async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (!email || !pass) {
      return res.status(400).json({
        ok: false,
        error: 'Email y contraseña son obligatorios.',
      });
    }

    const usuario = await Usuario.findOne({ where: { email } });

    if (!usuario) {
      return res.status(401).json({
        ok: false,
        error: 'Credenciales inválidas (usuario no encontrado).',
      });
    }

    if (usuario.pass !== pass) {
      return res.status(401).json({
        ok: false,
        error: 'Credenciales inválidas (contraseña incorrecta).',
      });
    }

    const payload = {
      id: usuario.id,
      email: usuario.email,
      nombre: usuario.nombre,
    };

    const token = jwt.sign(payload, privateKey, signOptions);

    return res.json({
      ok: true,
      token,
      usuario: payload,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      ok: false,
      error: 'Error interno en /login',
    });
  }
};
