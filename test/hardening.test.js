'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { dataFile, readJSON, writeJSON } = require('../src/io');

test('writeJSON is atomic, confined, and owner-readable only', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wewei-io-'));
  writeJSON(dir, 'weiwei-data.json', { history: ['secret-query'] });
  const dest = path.join(dir, 'weiwei-data.json');
  assert.deepEqual(readJSON(dir, 'weiwei-data.json', {}), { history: ['secret-query'] });
  assert.equal(fs.statSync(dest).mode & 0o777, 0o600);
  assert.ok(!fs.existsSync(dest + '.tmp'));
  assert.equal(dataFile(dir, '../escape.json'), path.resolve(dir, 'escape.json'));
  assert.equal(dataFile(dir, 'a/../settings.json'), path.resolve(dir, 'settings.json'));
  assert.ok(!fs.existsSync(path.join(path.dirname(dir), 'escape.json')));
});
