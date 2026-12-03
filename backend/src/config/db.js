const mongoose = require('mongoose');

async function connectDB(mongodbUri, options = {}) {
  if (!mongodbUri) {
    throw new Error('MONGODB_URI is required to connect to MongoDB.');
  }
  const conn = await mongoose.connect(mongodbUri, {
    serverSelectionTimeoutMS: options.serverSelectionTimeoutMS || 5000,
  });
  return conn;
}

module.exports = { connectDB };
