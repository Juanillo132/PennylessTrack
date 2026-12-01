// tests/version.test.js
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const { startServer } = require('./helpers');

let server;
let baseUrl;

before(async () => {
  ({ server, baseUrl } = await startServer());
});

after(() => {
  server.close();
});

test('GET /version devuelve 200 y una versión con formato x.y', async () => {
  const res = await fetch(`${baseUrl}/version`);
  assert.strictEqual(res.status, 200);
  const body = await res.json();
  assert.match(body.version, /^\d+\.\d+$/);
});
