/**
 * Builds the site and uploads it to the MSC Hosting (Plesk) server over encrypted FTP.
 *
 *   pnpm deploy:site              build, upload what changed, check the live site
 *   pnpm deploy:site --dry-run    build, then only list what would change on the server
 *   pnpm deploy:site --no-build   upload the existing dist/client
 *
 * Needs FTP_HOST, FTP_USER and FTP_PASSWORD (.env or the environment). See docs/deploy-site.md.
 * A manifest on the server records what this script uploaded. Only those files are ever deleted, so anything
 * else in the web root is left alone.
 */
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { Readable, Writable } from 'node:stream';
import { Client, FTPError } from 'basic-ftp';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist/client');
const MANIFEST = '.deploy-manifest.json';
const BEGIN = '# BEGIN novara deploy (written by scripts/deploy.mjs, do not edit)';
const END = '# END novara deploy';
/** Cloudflare-only files. The server ignores them and would serve them as plain text. */
const SKIP = new Set(['_headers', '_redirects', '.assetsignore']);

const args = new Set(process.argv.slice(2));
const unknown = [...args].filter((a) => !['--dry-run', '--no-build'].includes(a));
if (unknown.length) throw new Error(`Unknown option: ${unknown.join(' ')}`);
const dryRun = args.has('--dry-run');

const { FTP_HOST, FTP_USER, FTP_PASSWORD } = process.env;
const FTP_PORT = Number(process.env.FTP_PORT || 21);
const FTP_DIR = process.env.FTP_DIR || '/httpdocs';
const SITE_URL = (process.env.SITE_URL || 'https://novara.my').replace(/\/+$/, '');
const missing = Object.entries({ FTP_HOST, FTP_USER, FTP_PASSWORD }).filter(([, v]) => !v).map(([k]) => k);
if (missing.length) throw new Error(`Missing ${missing.join(', ')}. See docs/deploy-site.md.`);

/** `_redirects` lines (`from to status`) as Apache rules, which the LiteSpeed server reads. */
function htaccessBlock(redirects) {
  const rules = new Map();
  for (const line of redirects.split('\n')) {
    const [from, to, status] = line.trim().split(/\s+/);
    if (!from || from.startsWith('#')) continue;
    if (from.includes('*') || from.includes(':')) throw new Error(`Redirect ${from}: wildcards are not supported here.`);
    const pattern = from.replace(/^\/|\/$/g, '').replace(/[.+?^${}()|[\]\\]/g, '\\$&');
    // First rule wins, as on Cloudflare. % and $ are special in a rewrite target.
    if (!rules.has(pattern)) rules.set(pattern, `RewriteRule "^${pattern}/?$" "${to.replace(/[%$"\\]/g, '\\$&')}" [R=${status},L,NE]`);
  }
  return [BEGIN, 'ErrorDocument 404 /404.html', 'RewriteEngine On', `RewriteRule "^${MANIFEST.replaceAll('.', '\\.')}$" "-" [F]`, ...rules.values(), END].join('\n');
}

/** Puts our block first and keeps every other line of the server's file. */
function mergeHtaccess(current, block) {
  const start = current.indexOf(BEGIN);
  const end = current.indexOf(END);
  if (start === -1 && end === -1) return `${block}\n${current ? `\n${current}` : ''}`;
  if (start === -1 || end < start) throw new Error('The deploy markers in the server .htaccess are damaged. Fix that file by hand first.');
  return current.slice(0, start) + block + current.slice(end + END.length);
}

/** A server file as text, or null if it is not there. */
async function readRemote(client, name) {
  const chunks = [];
  try {
    await client.downloadTo(new Writable({ write: (c, _, done) => (chunks.push(c), done()) }), name);
  } catch (e) {
    if (!(e instanceof FTPError) || e.code !== 550) throw e;
    // 550 also means "no permission". Never treat a file that exists as missing: it would be overwritten.
    if ((await client.list()).some((f) => f.name === name)) throw new Error(`The server has ${name} but it can't be read.`);
    return null;
  }
  return Buffer.concat(chunks).toString('utf8');
}

if (!args.has('--no-build')) execSync('pnpm build', { cwd: root, stdio: 'inherit' });

const entries = await readdir(dist, { recursive: true, withFileTypes: true });
const files = {};
for (const e of entries) {
  if (!e.isFile() || e.name === '.DS_Store') continue;
  const file = path.relative(dist, path.join(e.parentPath, e.name)).split(path.sep).join('/');
  if (!SKIP.has(file)) files[file] = createHash('sha256').update(await readFile(path.join(dist, file))).digest('hex');
}
for (const f of ['index.html', '404.html']) if (!files[f]) throw new Error(`dist/client/${f} is missing. Nothing was uploaded.`);
const block = htaccessBlock(await readFile(path.join(dist, '_redirects'), 'utf8').catch(() => ''));

const client = new Client();
try {
  // Encrypted, and the certificate must match FTP_HOST.
  await client.access({ host: FTP_HOST, port: FTP_PORT, user: FTP_USER, password: FTP_PASSWORD, secure: true });
  await client.cd(FTP_DIR);

  const previous = JSON.parse((await readRemote(client, MANIFEST)) ?? '{}');
  const currentHtaccess = (await readRemote(client, '.htaccess')) ?? '';
  const htaccess = mergeHtaccess(currentHtaccess, block);

  // Pages last, so a page never points at an asset that isn't there yet.
  const isPage = (f) => f.endsWith('.html');
  const upload = Object.keys(files).filter((f) => files[f] !== previous[f]).sort((a, b) => isPage(a) - isPage(b) || a.localeCompare(b));
  // Old hashed assets stay: a visitor with the previous page open may still load them.
  const remove = Object.keys(previous).filter((f) => !files[f] && !f.startsWith('_astro/'));

  console.log(`${upload.length} to upload, ${remove.length} to delete, .htaccess ${htaccess === currentHtaccess ? 'unchanged' : 'changed'}`);
  if (dryRun) {
    for (const f of upload) console.log(`  upload ${f}`);
    for (const f of remove) console.log(`  delete ${f}`);
    console.log(`\n${htaccess}`);
  } else {
    const made = new Set(['.']);
    for (const f of upload) {
      const dir = path.posix.dirname(f);
      if (!made.has(dir)) {
        await client.ensureDir(dir); // also enters it
        await client.cd(FTP_DIR);
        made.add(dir);
      }
      await client.uploadFrom(path.join(dist, f), f);
    }
    if (htaccess !== currentHtaccess) await client.uploadFrom(Readable.from([Buffer.from(htaccess)]), '.htaccess');
    for (const f of remove) await client.remove(f, true);
    // Written last: after a failed run the next one uploads everything that is still different.
    await client.uploadFrom(Readable.from([Buffer.from(JSON.stringify(files))]), MANIFEST);
  }
} finally {
  client.close();
}

if (!dryRun) {
  const res = await fetch(`${SITE_URL}/?deploy=${Date.now()}`, { signal: AbortSignal.timeout(30_000) });
  const live = await res.text();
  if (!res.ok || live !== (await readFile(path.join(dist, 'index.html'), 'utf8'))) {
    throw new Error(`Uploaded, but ${SITE_URL} (${res.status}) is not serving the new home page. Check FTP_DIR and any server cache.`);
  }
  console.log(`Live: ${SITE_URL}`);
}
