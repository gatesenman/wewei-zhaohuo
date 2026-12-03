'use strict';

function assertHttpUrl(url) {
  const raw = String(url ?? '').trim();
  if (!raw) throw new Error('url 不能为空');
  let parsed;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error('url 格式不正确');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('url 须以 http(s):// 开头');
  }
  if (!parsed.hostname) throw new Error('url 格式不正确');
  return raw;
}

function isHttpUrl(url) {
  try {
    assertHttpUrl(url);
    return true;
  } catch {
    return false;
  }
}

const PLATFORM_URL_KEYS = ['home', 'search', 'login', 'mobileHome', 'mobileSearch', 'mobileLogin'];

function assertPlatformUrls(p) {
  if (!p || typeof p !== 'object') throw new Error('平台配置无效');
  for (const k of PLATFORM_URL_KEYS) {
    const v = p[k];
    if (v) assertHttpUrl(String(v).includes('{') ? String(v).replace(/\{[^{}]+\}/g, 'x') : v);
  }
  if (p.imageSearch && p.imageSearch.url) assertHttpUrl(p.imageSearch.url);
  if (p.imageSearch && p.imageSearch.mobileUrl) assertHttpUrl(p.imageSearch.mobileUrl);
  return p;
}

function assertExtractJob(job) {
  if (!job || typeof job !== 'object') throw new Error('任务无效');
  assertHttpUrl(job.url);
  return job;
}

module.exports = { assertHttpUrl, isHttpUrl, assertPlatformUrls, assertExtractJob, PLATFORM_URL_KEYS };
