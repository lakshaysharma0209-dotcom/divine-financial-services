const cors = require('cors');
const express = require('express');
const helmet = require('helmet');
const mongoose = require('mongoose');
const morgan = require('morgan');
const { errorHandler, notFound } = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
const contactRoutes = require('./routes/contactRoutes');
const domainRoutes = require('./routes/domainRoutes');
const inquiryRoutes = require('./routes/inquiryRoutes');
const taskRoutes = require('./routes/taskRoutes');

function createApp(options = {}) {
  const app = express();
  const allowedOrigins = options.clientOrigins || [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
  ];

  app.locals.databaseMode = options.databaseMode || 'mongodb';

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error(`Origin ${origin} is not allowed by CORS policy.`));
      },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('dev'));
  }

  app.use(express.json({ limit: '100kb' }));
  app.use(express.urlencoded({ extended: false }));

  app.get('/api/health', (_req, res) => {
    const dbStateMap = {
      0: 'disconnected',
      1: 'connected',
      2: 'connecting',
      3: 'disconnecting',
    };
    res.status(200).json({
      success: true,
      service: 'divine-financial-services-api',
      database: dbStateMap[mongoose.connection.readyState] || 'unknown',
      databaseMode: app.locals.databaseMode,
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/tasks', taskRoutes);
  app.use('/api/inquiries', inquiryRoutes);
  app.use('/api/contacts', contactRoutes);
  app.use('/api', domainRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
