
/* src/config/db.js */
const mongoose = require('mongoose');

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/logindb';

mongoose.connect(uri, {
  // opciones modernas ya por defecto en Mongoose 6+
}).then(() => {
  console.log('✅ Conectado a MongoDB:', uri);
}).catch((err) => {
  console.error('❌ Error conectando a MongoDB:', err.message);
  process.exit(1);
});

module.exports = mongoose;
