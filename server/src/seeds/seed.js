const connectDB = require('../config/db');
const env = require('../config/env');
const seedData = require('./seedRunner');

async function run() {
  await connectDB();
  console.log('Seeding Nastea database...');
  const result = await seedData({ clearExisting: true });
  console.log(`Seed complete (${result.productCount} products)!`);
  console.log(`Admin login: ${result.adminUser.email} / ${env.adminSeed.password}`);
  console.log(`Customer login: ${result.sampleCustomer.email} / TeaLover@2026`);
  process.exit(0);
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
