// controllers/usuarioController.js
const Usuario = require('../models/usuario'); 

// Pequeña función de validación
const validarUsuario = (data) => {
  const { nombre, email, pass } = data;
  const errores = [];

  if (!nombre || typeof nombre !== 'string' || nombre.trim().length === 0) {
    errores.push('El nombre es obligatorio.');
  }

  if (!email || typeof email !== 'string' || email.trim().length === 0) {
    errores.push('El email es obligatorio.');
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errores.push('El email no tiene un formato válido.');
  }

  if (!pass || typeof pass !== 'string' || pass.length < 6) {
    errores.push('La contraseña es obligatoria y debe tener al menos 6 caracteres.');
  }

  return errores;
};

exports.crearUsuario = async (req, res) => {
  try {
    const errores = validarUsuario(req.body);

    if (errores.length > 0) {
      return res.status(400).json({
        ok: false,
        errores,
      });
    }

    const { nombre, email, pass } = req.body;

    const usuario = await Usuario.create({ nombre, email, pass });

    return res.status(201).json({
      ok: true,
      usuario,
    });
  } catch (error) {
    console.error(error);

    // Manejar error por email duplicado
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        ok: false,
        errores: ['El email ya está registrado.'],
      });
    }

    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor',
    });
  }
};

exports.obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json({
      ok: true,
      usuarios,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor',
    });
  }
};

exports.obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        error: 'Usuario no encontrado',
      });
    }

    res.json({
      ok: true,
      usuario,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor',
    });
  }
};

exports.actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        error: 'Usuario no encontrado',
      });
    }

    // Mezclamos datos actuales + los nuevos y validamos
    const datosActualizados = { ...usuario.toJSON(), ...req.body };
    const errores = validarUsuario(datosActualizados);

    if (errores.length > 0) {
      return res.status(400).json({
        ok: false,
        errores,
      });
    }

    const { nombre, email, pass } = datosActualizados;
    await usuario.update({ nombre, email, pass });

    res.json({
      ok: true,
      usuario,
    });
  } catch (error) {
    console.error(error);

    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({
        ok: false,
        errores: ['El email ya está registrado.'],
      });
    }

    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor',
    });
  }
};

exports.eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const usuario = await Usuario.findByPk(id);

    if (!usuario) {
      return res.status(404).json({
        ok: false,
        error: 'Usuario no encontrado',
      });
    }

    await usuario.destroy();

    res.json({
      ok: true,
      mensaje: 'Usuario eliminado correctamente',
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      ok: false,
      error: 'Error interno del servidor',
    });
  }
};
