const env = require('./config/env');
const connectDB = require('./config/db');
const app = require('./app');
const Product = require('./models/Product');
const seedData = require('./seeds/seedRunner');

async function startServer() {
  try {
    const { isMemory } = await connectDB();

    if (isMemory) {
      const existingProducts = await Product.countDocuments();
      if (existingProducts === 0) {
        const result = await seedData({ clearExisting: false });
        console.log(`Auto-seeded in-memory DB with ${result.productCount} Nastea products.`);
      }
    }

    const server = app.listen(env.port, () => {
      console.log(`Nastea API server running in ${env.nodeEnv} mode on port ${env.port}`);
    });

    const shutdown = (signal) => {
      console.log(`${signal} received. Closing HTTP server...`);
      server.close(() => {
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    console.error('Failed to start Nastea API server:', error);
    process.exit(1);
  }
}

startServer();
