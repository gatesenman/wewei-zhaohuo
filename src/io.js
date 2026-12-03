'use strict';
const fs = require('fs');
const path = require('path');

function dataFile(root, name) {
  const base = path.resolve(root);
  const dest = path.resolve(base, path.basename(String(name)));
  if (dest !== base && !dest.startsWith(base + path.sep)) throw new Error('路径非法');
  return dest;
}

function readJSON(root, name, fallback) {
  try {
    return JSON.parse(fs.readFileSync(dataFile(root, name), 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJSON(root, name, value) {
  const dest = dataFile(root, name);
  const tmp = dest + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
  try { fs.chmodSync(tmp, 0o600); } catch {}
  fs.renameSync(tmp, dest);
  try { fs.chmodSync(dest, 0o600); } catch {}
  return dest;
}

const IMAGE_EXTS = new Set(['png', 'jpg', 'jpeg', 'webp', 'bmp', 'gif']);

function safeTempImage(tempRoot, prefix, ext) {
  const e = String(ext || 'png').toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
  if (!IMAGE_EXTS.has(e)) throw new Error('不支持的图片类型');
  const base = path.resolve(tempRoot);
  const dest = path.resolve(base, `${String(prefix).replace(/[^a-z0-9_-]/gi, '_')}-${Date.now()}.${e}`);
  if (!dest.startsWith(base + path.sep)) throw new Error('路径非法');
  return dest;
}

module.exports = { dataFile, readJSON, writeJSON, safeTempImage, IMAGE_EXTS };
