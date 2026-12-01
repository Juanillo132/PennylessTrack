// app.js — punto de entrada de PennyLessTrack (esqueleto andante)
const express = require('express');

const VERSION = '0.1';

const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/version', (req, res) => {
  res.json({ version: VERSION });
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
