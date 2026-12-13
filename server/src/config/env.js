const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/nastea',
  jwtSecret: process.env.JWT_SECRET || 'dev_only_change_this_secret_in_production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cookieName: process.env.COOKIE_NAME || 'nastea_token',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  adminSeed: {
    name: process.env.ADMIN_NAME || 'Nastea Admin',
    email: process.env.ADMIN_EMAIL || 'admin@nastea.in',
    password: process.env.ADMIN_PASSWORD || 'ChangeMe@2026!',
  },
};

module.exports = env;
