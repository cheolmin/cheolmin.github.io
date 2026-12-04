import fs from 'node:fs';
import zlib from 'node:zlib';
const p = new URL('./_build.mjs', import.meta.url);
fs.writeFileSync(p, zlib.gunzipSync(fs.readFileSync(new URL('./build.gz', import.meta.url))));
await import(p.href);
