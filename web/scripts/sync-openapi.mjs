// Copies web/openapi.json into public/, so the site serves it at /openapi.json. The API reference
// page (Scalar) reads it there, and so do SDK generators and agents.
import { readFileSync, writeFileSync } from 'node:fs';

const at = (path) => new URL(path, import.meta.url);
const doc = JSON.parse(readFileSync(at('../openapi.json'), 'utf8'));
if (!doc.openapi) throw new Error('openapi.json has no `openapi` key; nothing was written.');
writeFileSync(at('../public/openapi.json'), `${JSON.stringify(doc, null, 2)}\n`);
console.log(`[openapi] wrote public/openapi.json (${doc.info?.version})`);
