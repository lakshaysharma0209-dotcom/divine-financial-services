const mongoose = require('mongoose');
const { createApp } = require('./app');
const { connectDB } = require('./config/db');
const { getEnvConfig } = require('./config/env');
const { seedInitialTestimonials } = require('./seeds/seedTestimonials');

function isLocalMongoUri(uri) {
  return /^mongodb:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//i.test(uri);
}

async function initDatabase(config) {
  try {
    await connectDB(config.mongodbUri, { serverSelectionTimeoutMS: 3000 });
    return { databaseMode: 'mongodb', memoryServer: null };
  } catch (error) {
    const canFallback =
      config.nodeEnv === 'development' &&
      isLocalMongoUri(config.mongodbUri) &&
      process.env.ALLOW_IN_MEMORY_DB_FALLBACK !== 'false';

    if (!canFallback) {
      throw error;
    }

    console.warn(
      `[DB] Could not connect to configured MONGODB_URI (${error.message}). Starting temporary in-memory MongoDB for local development...`
    );
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const memoryServer = await MongoMemoryServer.create();
    await connectDB(memoryServer.getUri());
    await seedInitialTestimonials();
    console.warn(
      '[DB] Connected to temporary in-memory MongoDB (data resets on server stop). Configure a running local MongoDB or MongoDB Atlas URI in backend/.env for persistent storage.'
    );
    return { databaseMode: 'in-memory-dev', memoryServer };
  }
}

async function startServer() {
  const config = getEnvConfig();
  const { databaseMode, memoryServer } = await initDatabase(config);

  const app = createApp({
    clientOrigins: config.clientOrigins,
    databaseMode,
  });

  const server = app.listen(config.port, () => {
    console.log(
      `Divine Financial Services API running in ${config.nodeEnv} mode on http://localhost:${config.port} (db: ${databaseMode})`
    );
  });

  const shutdown = async () => {
    server.close(async () => {
      await mongoose.disconnect().catch(() => {});
      if (memoryServer) {
        await memoryServer.stop().catch(() => {});
      }
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer().catch((error) => {
  console.error('Failed to start backend server:', error.message);
  process.exit(1);
});
