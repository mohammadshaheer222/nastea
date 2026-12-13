const jwt = require('jsonwebtoken');
const env = require('../config/env');

function signToken(payload) {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

function verifyToken(token) {
  return jwt.verify(token, env.jwtSecret);
}

function getCookieOptions() {
  const isProd = env.nodeEnv === 'production' || process.env.VERCEL === '1';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
}

function setAuthCookie(res, token) {
  res.cookie(env.cookieName, token, getCookieOptions());
}

function clearAuthCookie(res) {
  res.clearCookie(env.cookieName, {
    ...getCookieOptions(),
    maxAge: undefined,
  });
}

module.exports = {
  signToken,
  verifyToken,
  setAuthCookie,
  clearAuthCookie,
};
