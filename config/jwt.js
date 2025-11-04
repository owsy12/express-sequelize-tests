// config/jwt.js
const fs = require('fs');
const path = require('path');

const privateKey = fs.readFileSync(
  path.join(__dirname, '../keys/private.key'),
  'utf8'
);

const publicKey = fs.readFileSync(
  path.join(__dirname, '../keys/public.key'),
  'utf8'
);

const jwtConfig = {
  privateKey,
  publicKey,
  signOptions: {
    algorithm: 'RS256',
    expiresIn: '1h',
  },
  verifyOptions: {
    algorithms: ['RS256'],
  },
};

module.exports = jwtConfig;
