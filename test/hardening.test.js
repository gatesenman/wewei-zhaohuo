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

const { assertHttpUrl, isHttpUrl } = require('../src/urls');

test('assertHttpUrl and isHttpUrl reject file and javascript URLs', () => {
  assert.equal(assertHttpUrl(' https://www.1688.com/s?q=x '), 'https://www.1688.com/s?q=x');
  assert.equal(isHttpUrl('http://127.0.0.1:8080/'), true);
  for (const bad of ['file:///etc/passwd', 'javascript:alert(1)', 'data:text/html,hi', '', 'ftp://example.com']) {
    assert.equal(isHttpUrl(bad), false, bad);
    assert.throws(() => assertHttpUrl(bad), /http|格式|不能为空/i, bad);
  }
});

const { safeTempImage } = require('../src/io');

test('safeTempImage keeps extensions inside the temp directory', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wewei-tmp-'));
  const ok = safeTempImage(dir, 'weiwei-img', 'PNG');
  assert.equal(path.dirname(ok), path.resolve(dir));
  assert.match(ok, /weiwei-img-\d+\.png$/);
  assert.throws(() => safeTempImage(dir, 'weiwei-img', '../../evil.exe'), /不支持的图片类型/);
  assert.throws(() => safeTempImage(dir, 'weiwei-img', 'png/../../x'), /不支持的图片类型/);
});

const { assertPlatformUrls } = require('../src/urls');

test('assertPlatformUrls rejects file and javascript platform links', () => {
  const ok = assertPlatformUrls({
    id: 'demo',
    home: 'https://example.com/',
    search: 'https://example.com/s?q={q}',
    login: 'https://example.com/login',
  });
  assert.equal(ok.home, 'https://example.com/');
  assert.throws(() => assertPlatformUrls({ id: 'x', home: 'file:///etc/passwd' }), /http|格式/i);
  assert.throws(() => assertPlatformUrls({ id: 'x', home: 'https://ok.com', search: 'javascript:{q}' }), /http|格式/i);
  assert.throws(() => assertPlatformUrls({ id: 'x', home: 'https://ok.com', imageSearch: { url: 'file://x' } }), /http|格式/i);
});

const { assertExtractJob } = require('../src/urls');

test('assertExtractJob refuses to load a non-http search page', () => {
  assert.deepEqual(assertExtractJob({ id: 'pdd', url: 'https://mobile.yangkeduo.com/search?q=1' }).id, 'pdd');
  assert.throws(() => assertExtractJob({ id: 'x', url: 'file:///etc/passwd' }), /http|格式/i);
  assert.throws(() => assertExtractJob({ id: 'x', url: 'javascript:alert(1)' }), /http|格式/i);
  assert.throws(() => assertExtractJob(null), /任务无效/);
});
