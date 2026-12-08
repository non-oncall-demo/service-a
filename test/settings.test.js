const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { loadSettings } = require('../src/settings.js');

test('loads numeric settings', () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'svc-a-')), 'settings.xml');
  fs.writeFileSync(file, '<settings><port>8080</port><region>kr</region></settings>');
  assert.deepStrictEqual(loadSettings(file), { port: 8080, region: 'kr' });
});
