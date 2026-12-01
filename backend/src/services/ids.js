const crypto = require('crypto');

// Zufällige IDs für alle Entitäten außer Geräten (Geräte behalten ihre
// numerische Geräte-ID). Format: <präfix>-<zufällige Ziffern>, z. B. r-4839201756.
const ID_PREFIXES = {
  user: 'u',
  room: 'r',
  loan: 'l',
  issue: 't',
  update: 'w',
  apiKey: 'k',
  area: 'b'
};

function randomDigits(length = 10) {
  let out = '';
  while (out.length < length) {
    out += crypto.randomBytes(8).toString('hex').replace(/\D/g, '');
  }
  return out.slice(0, length);
}

async function nextId(entity) {
  const prefix = ID_PREFIXES[entity];
  if (!prefix) {
    throw new Error(`Unbekannter ID-Typ: ${entity}`);
  }
  return `${prefix}-${randomDigits(10)}`;
}

module.exports = { nextId, ID_PREFIXES };
