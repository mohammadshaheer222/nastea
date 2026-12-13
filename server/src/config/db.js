const mongoose = require('mongoose');
const env = require('./env');

let memoryServer = null;

/**
 * Connect to MongoDB using Mongoose.
 * In development, falls back to mongodb-memory-server when USE_MEMORY_DB=true
 * or when local MongoDB is not running.
 */
async function connectDB() {
  mongoose.set('strictQuery', true);

  if (process.env.USE_MEMORY_DB === 'true') {
    return connectMemoryDB();
  }

  try {
    const conn = await mongoose.connect(env.mongodbUri, {
      autoIndex: env.nodeEnv !== 'production',
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return { conn, isMemory: false };
  } catch (err) {
    if (env.nodeEnv !== 'production') {
      console.warn('Primary MongoDB unavailable, starting local in-memory MongoDB for dev...');
      return connectMemoryDB();
    }
    throw err;
  }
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
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = connectDB;
module.exports.disconnectDB = disconnectDB;
