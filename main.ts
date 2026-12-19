import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const dir = '/input';
const name = readdirSync(dir).find((f) => f.endsWith('.in'));
if (!name) process.exit(1);

const text = readFileSync(`${dir}/${name}`, 'utf8');

const keys = /(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g;
const emails = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const cards = /\b(?:\d{4}[- ]?){3}\d{4}\b/g;

// Apply replacements in required order: keys -> emails -> cards
const out = text
  .replace(keys, '[KEY]')
  .replace(emails, '[EMAIL]')
  .replace(cards, '[CARD]');

writeFileSync(`/output/${name.replace(/\.in$/, '')}.out`, out, 'utf8');
