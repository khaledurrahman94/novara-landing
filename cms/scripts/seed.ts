/**
 * Idempotent seed: fills site settings, home, and the editorial types from the repo's copy files, then publishes.
 *
 *   pnpm seed            create what is missing, leave anything that exists alone
 *   pnpm seed --force    overwrite the draft with the copy files and publish again
 *
 * Reads src/content/home.ts from SEED_SRC_DIR (default: the repo root; the Docker image ships it
 * under /seed). robots.txt is read from public/robots.txt there if it exists, otherwise it gets the
 * same allow-all default the site's src/pages/robots.txt.ts serves without Strapi.
 * A seed run never triggers a deploy, whatever DEPLOY_HOOK_URL says.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { compileStrapi, createStrapi } from '@strapi/strapi';
import { aboutEntry, blogHubEntry, contactEntry, featureEntries, legalEntry, postEntries, pricingEntry } from './editorial';
import { homePayload } from './home-payload';

const srcDir = path.resolve(process.env.SEED_SRC_DIR ?? path.join(__dirname, '..', '..'));
const force = process.argv.includes('--force');
/** Same fallback as the site's src/pages/robots.txt.ts. */
const DEFAULT_ROBOTS_TXT = 'User-agent: *\nAllow: /\n';

type Copy = typeof import('../../src/content/home').home;

const loadCopy = async (): Promise<Copy> => {
  const file = path.join(srcDir, 'src', 'content', 'home.ts');
  if (!fs.existsSync(file)) throw new Error(`Copy file not found: ${file}. Set SEED_SRC_DIR to a folder that holds src/content/home.ts.`);
  return ((await import(pathToFileURL(file).href)) as { home: Copy }).home;
};

const siteSettingsData = () => {
  // public/robots.txt left git when the site started generating it; keep reading it only as an override.
  const robots = path.join(srcDir, 'public', 'robots.txt');
  const robotsTxt = fs.existsSync(robots) ? fs.readFileSync(robots, 'utf8') : DEFAULT_ROBOTS_TXT;
  // defaultOgImage stays empty until the 1200x630 PNG exists.
  return { siteName: 'Novara', titleTemplate: '%s | Novara', robotsTxt };
};

async function main() {
  // Seeding must never ping a deploy hook.
  process.env.DEPLOY_HOOK_URL = '';

  const copy = await loadCopy();
  const context =
    process.env.NODE_ENV === 'production'
      ? { appDir: process.cwd(), distDir: path.join(process.cwd(), 'dist') }
      : await compileStrapi();
  const app = await createStrapi(context).load();
  app.log.level = 'warn';

  const upsert = async (uid: string, label: string, data: Record<string, unknown>, filters?: Record<string, unknown>) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const docs = app.documents(uid as any) as any;
    const query = filters ? { filters } : {};
    const draft = await docs.findFirst({ ...query, status: 'draft' });
    const live = await docs.findFirst({ ...query, status: 'published' });

    if (draft && live && !force) {
      console.log(`${label}: already seeded, left alone`);
      return;
    }
    if (!draft) {
      await docs.create({ data, status: 'published' });
      console.log(`${label}: created and published`);
      return;
    }
    await docs.update({ documentId: draft.documentId, data });
    await docs.publish({ documentId: draft.documentId });
    console.log(`${label}: ${live ? 'overwritten' : 'completed'} and published`);
  };

  try {
    await upsert('api::site-settings.site-settings', 'site-settings', siteSettingsData());
    await upsert('api::home.home', 'home', homePayload(copy));
    await upsert('api::blog-hub.blog-hub', 'blog-hub', blogHubEntry());
    await upsert('api::about.about', 'about', aboutEntry());
    await upsert('api::contact-page.contact-page', 'contact-page', contactEntry());
    await upsert('api::pricing.pricing', 'pricing', pricingEntry());
    await upsert('api::legal.legal', 'legal', legalEntry());
    for (const post of postEntries()) await upsert('api::post.post', `post ${post.slug}`, post, { slug: { $eq: post.slug } });
    for (const feature of featureEntries()) await upsert('api::feature-page.feature-page', `feature ${feature.slug}`, feature, { slug: { $eq: feature.slug } });
  } finally {
    await app.destroy();
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    // Strapi validation errors nest the useful part (field path + message) where console.error elides it.
    const fieldErrors = error?.details?.errors as { path?: string[]; message?: string }[] | undefined;
    if (fieldErrors?.length) {
      console.error(`${error.message}:`);
      for (const e of fieldErrors) console.error(`  ${(e.path ?? []).join('.')}: ${e.message}`);
      process.exit(1);
    }
    console.error(error);
    process.exit(1);
  });
