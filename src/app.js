
/* src/app.js */
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Salud
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'API operativa' });
});

// Rutas
app.use('/api/auth', authRoutes);

module.exports = app;
