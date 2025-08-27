
/* src/server.js */
require('dotenv').config();
const app = require('./app');
require('./config/db'); // inicializa conexión

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
