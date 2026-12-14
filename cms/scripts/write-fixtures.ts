/**
 * Writes fixtures/strapi/good from the seed modules, then copies those files into bad/.
 * Does not touch site-settings.json or redirects.json.
 *
 *   node --import /tmp/register-hook.mjs --experimental-strip-types cms/scripts/write-fixtures.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { home } from '../../src/content/home';
import { aboutSchema, blogHubSchema, contactPageSchema, featurePageSchema, homeSchema, legalSchema, postSchema, pricingSchema } from '../../src/lib/cms-schemas';
import { aboutEntry, blogHubEntry, contactEntry, featureEntries, legalEntry, postEntries, pricingEntry } from './editorial';
import { homePayload } from './home-payload';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const good = path.join(root, 'fixtures/strapi/good');
const bad = path.join(root, 'fixtures/strapi/bad');
const stamp = '2026-10-01T09:00:00.000Z';

const docId = (prefix: string, n: number): string => `${prefix}${String(n).padStart(4, '0')}`.padEnd(24, '0').slice(0, 24);

function wrapSingle(fields: Record<string, unknown>, prefix: string, updatedAt?: string) {
  return {
    data: { id: 1, documentId: docId(prefix, 1), ...fields, createdAt: stamp, updatedAt: updatedAt ?? stamp, publishedAt: stamp },
    meta: {},
  };
}

function wrapList(items: Record<string, unknown>[], prefix: string, updatedAt: (item: Record<string, unknown>) => string | undefined) {
  const data = items.map((item, i) => ({
    id: i + 1,
    documentId: docId(prefix, i + 1),
    ...item,
    createdAt: stamp,
    updatedAt: updatedAt(item) ?? stamp,
    publishedAt: stamp,
  }));
  return { data, meta: { pagination: { page: 1, pageSize: data.length, pageCount: 1, total: data.length } } };
}

const files: Record<string, unknown> = {
  'home.json': wrapSingle(homePayload(home), 'fxhome'),
  'blog-hub.json': wrapSingle(blogHubEntry(), 'fxblog'),
  'posts.json': wrapList(postEntries(), 'fxpost', (item) => {
    const day = (typeof item.updated === 'string' ? item.updated : item.date) as string;
    return `${day.slice(0, 10)}T00:00:00.000Z`;
  }),
  'feature-pages.json': wrapList(featureEntries(), 'fxfeat', () => undefined),
  'about.json': wrapSingle(aboutEntry(), 'fxabout'),
  'contact-page.json': wrapSingle(contactEntry(), 'fxcontact'),
  'pricing.json': wrapSingle(pricingEntry(), 'fxprice'),
  'legal.json': wrapSingle(legalEntry(), 'fxlegal'),
};

const checks: [string, { safeParse(data: unknown): { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } } }][] = [
  ['home.json', homeSchema],
  ['blog-hub.json', blogHubSchema],
  ['about.json', aboutSchema],
  ['contact-page.json', contactPageSchema],
  ['pricing.json', pricingSchema],
  ['legal.json', legalSchema],
];

let failed = 0;
const fail = (file: string, issues: { path: PropertyKey[]; message: string }[]) => {
  failed += 1;
  console.error(`${file}\n${issues.map((issue) => `  ${issue.path.join('.')} ${issue.message}`).join('\n')}`);
};

for (const [file, schema] of checks) {
  const body = files[file] as { data: unknown };
  const parsed = schema.safeParse(body.data);
  if (!parsed.success) fail(file, parsed.error?.issues ?? []);
}

for (const file of ['posts.json', 'feature-pages.json'] as const) {
  const schema = file === 'posts.json' ? postSchema : featurePageSchema;
  const body = files[file] as { data: unknown[] };
  body.data.forEach((item, i) => {
    const parsed = schema.safeParse(item);
    if (!parsed.success) fail(`${file}[${i}]`, parsed.error?.issues ?? []);
  });
  if (body.data.length === 0) {
    failed += 1;
    console.error(`${file} is empty`);
  }
}

if (failed) {
  console.error(`\n${failed} fixture(s) failed the site schema. Nothing was written.`);
  process.exit(1);
}

for (const [file, body] of Object.entries(files)) {
  const text = `${JSON.stringify(body, null, 2)}\n`;
  fs.writeFileSync(path.join(good, file), text);
  fs.writeFileSync(path.join(bad, file), text);
}

const posts = (files['posts.json'] as { data: unknown[] }).data.length;
const features = (files['feature-pages.json'] as { data: unknown[] }).data.length;
console.log(`wrote ${Object.keys(files).length} fixtures (${posts} posts, ${features} features) to good/ and bad/`);
