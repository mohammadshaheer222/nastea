const mongoose = require('mongoose');
const env = require('./env');

let memoryServer = null;
let connectionPromise = null;
let seededAdminCheckDone = false;

/**
 * Connect to MongoDB using Mongoose.
 * In development, falls back to mongodb-memory-server when USE_MEMORY_DB=true
 * or when local MongoDB is not running.
 */
async function connectDB() {
  mongoose.set('strictQuery', true);

  if (mongoose.connection.readyState === 1) {
    return { conn: mongoose.connection, isMemory: Boolean(memoryServer) };
  }

  if (process.env.USE_MEMORY_DB === 'true') {
    return connectMemoryDB();
  }

  // On Vercel serverless without a configured remote URI, avoid hanging on 127.0.0.1
  if (
    process.env.VERCEL === '1' &&
    (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('127.0.0.1'))
  ) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  try {
    const conn = await mongoose.connect(env.mongodbUri, {
      autoIndex: env.nodeEnv !== 'production',
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return { conn, isMemory: false };
  } catch (err) {
    if (env.nodeEnv !== 'production' && process.env.VERCEL !== '1') {
      console.warn('Primary MongoDB unavailable, starting local in-memory MongoDB for dev...');
      return connectMemoryDB();
    }
    throw err;
  }
}

/**
 * Cached connection helper for Vercel serverless invocations.
 * Automatically seeds admin/initial catalog if connected to a fresh database.
 */
async function ensureDbConnection() {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  if (!connectionPromise) {
    connectionPromise = (async () => {
      const res = await connectDB();
      if (!seededAdminCheckDone) {
        seededAdminCheckDone = true;
        try {
          const User = require('../models/User');
          const count = await User.countDocuments();
          if (count === 0) {
            const seedData = require('../seeds/seedRunner');
            await seedData({ clearExisting: false });
          }
        } catch (seedErr) {
          console.warn('Initial seed check skipped:', seedErr.message);
        }
      }
      return res;
    })().catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }
  return connectionPromise;
}

async function connectMemoryDB() {
  const { MongoMemoryServer } = require('mongodb-memory-server');
  if (!memoryServer) {
    memoryServer = await MongoMemoryServer.create();
  }
  const uri = memoryServer.getUri();
  const conn = await mongoose.connect(uri);
  console.log(`In-memory MongoDB connected: ${uri}`);
  return { conn, isMemory: true };
}

async function disconnectDB() {
  connectionPromise = null;
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = connectDB;
module.exports.ensureDbConnection = ensureDbConnection;
module.exports.disconnectDB = disconnectDB;
