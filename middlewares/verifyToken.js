// middlewares/verifyToken.js
const jwt = require('jsonwebtoken');
const { publicKey, verifyOptions } = require('../config/jwt');

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({
      ok: false,
      error: 'No se proporcionó el encabezado Authorization.',
    });
  }

  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({
      ok: false,
      error: 'Formato de token inválido. Usa: Bearer <token>',
    });
  }

  try {
    const decoded = jwt.verify(token, publicKey, verifyOptions);
    req.user = decoded;
    next();
  } catch (error) {
    console.error('Error verificando token:', error.message);
    return res.status(401).json({
      ok: false,
      error: 'Token inválido o expirado.',
    });
  }
};

module.exports = verifyToken;
