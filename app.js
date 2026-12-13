const express = require('express');
const path = require('path');
const { version: FULL_VERSION } = require('./package.json');
const VERSION = FULL_VERSION.split('.').slice(0, 2).join('.');

const app = express();

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/version', (req, res) => {
  res.json({ version: VERSION });
});

// Servir la build de React (debe ir DESPUÉS de /health y /version)
const dist = path.join(__dirname, 'client', 'dist');
app.use(express.static(dist));
app.use((req, res) => {
  res.sendFile(path.join(dist, 'index.html'));
});

// Solo arranca el servidor si se ejecuta directamente (node app.js),
// no cuando los tests hacen require('../app').
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`PennyLessTrack escuchando en http://localhost:${PORT}`);
  });
}

module.exports = app;