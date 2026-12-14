'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { startServer } = require('../backend/server');
let app;
before(async () => { app = await startServer({ port: 0, installSignalHandlers: false }); });
after(async () => { await app?.close(); });
const get = (path, options) => fetch(app.url + path, options);

test('sirve la aplicación y los recursos PWA con sus tipos correctos', async () => {
  for (const [path, type] of [['/', 'text/html'], ['/manifest.webmanifest', 'application/manifest+json'], ['/sw.js', 'application/javascript'], ['/assets/icon.png', 'image/png'], ['/assets/icon.svg', 'image/svg+xml']]) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    assert.ok(response.headers.get('content-type').startsWith(type), path);
    assert.ok((await response.arrayBuffer()).byteLength > 0);
  }
});
test('health y configuración son JSON públicos sin secretos', async () => {
  assert.deepEqual(await (await get('/api/health')).json(), { ok: true });
  assert.deepEqual(await (await get('/api/config')).json(), { public_base_url: null });
});
test('rechaza orígenes ajenos y permite OPTIONS locales', async () => {
  assert.equal((await get('/api/health', { headers: { origin: 'https://untrusted.example' } })).status, 403);
  const response = await get('/api/health', { method: 'OPTIONS', headers: { origin: 'http://localhost:3000' } });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), 'http://localhost:3000');
});
test('rechaza JSON malformado y tipos de cuerpo incorrectos', async () => {
  assert.equal((await get('/api/info', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{' })).status, 400);
  assert.equal((await get('/api/info', { method: 'POST', body: 'hello' })).status, 415);
});
test('rechaza recursos privados, rutas inexistentes y trabajos vencidos', async () => {
  for (const path of ['/package.json', '/backend/server.js', '/.env', '/assets/missing.png', '/api/jobs/deadbeef', '/api/jobs/deadbeef/file']) {
    assert.equal((await get(path)).status, 404, path);
  }
});
