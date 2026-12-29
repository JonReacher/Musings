'use strict';

const { webURL, localGame } = require('./library.cjs');
const included = Object.freeze([
  'https://jonragland.com',
  'https://www.jonragland.com',
  'https://www.youtube.com',
  'https://youtube.com',
  'https://m.youtube.com',
  'https://youtu.be',
]);
// Trust only the exact normalized HTTPS origin the user entered. In particular,
// do not turn every game URL, repository link, sibling domain or subdomain into a rule.
function trustedOrigin(input) {
  const raw = String(input ?? '').trim();
  const value = /^https:\/\//i.test(raw) ? raw : 'https://' + raw;
  if (
    !raw ||
    raw.length > 280 ||
    /[\s\\@?#*]/.test(raw) ||
    !/^https:\/\/[^/]+\/?$/i.test(value) ||
    !webURL(value)
  )
    throw Error('Enter just a domain or HTTPS origin, such as https://example.com.');
  const url = new URL(value);
  if (!url.hostname.includes('.') || url.hostname.endsWith('.') || url.hostname.split('.').some((s) => !s))
    throw Error('Enter a full HTTPS domain.');
  return url.origin;
}
function isTrusted(url, extra = []) {
  if (url === localGame) return true;
  if (!webURL(url)) return false;
  const parsed = new URL(url);
  return parsed.protocol === 'https:' && (included.includes(parsed.origin) || extra.includes(parsed.origin));
}
function permits(data, url) {
  if (url === localGame) return true;
  return webURL(url) && (!data.settings.trustedOnly || isTrusted(url, data.trustedOrigins));
}
function message(url) {
  const address = webURL(url) ? new URL(url).origin : 'this address';
  return 'Trusted sites only blocked ' + address + '. Manage allowed sites in Safety.';
}
module.exports = { included, trustedOrigin, isTrusted, permits, message };
