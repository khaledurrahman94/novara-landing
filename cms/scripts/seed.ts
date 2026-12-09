/**
 * Idempotent seed: fills `site-settings` and `home` from the repo's own copy files, then publishes.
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

const anchorLabel = (copy: Copy, href: string): string => {
  const hit = copy.nav.anchors.find((a) => a.href === href);
  if (!hit) throw new Error(`copy.nav.anchors has no entry for ${href}`);
  return hit.label;
};

const tileKeys = [
  'dashboard',
  'jobs',
  'candidate',
  'pipeline',
  'scheduling',
  'interviews',
  'career',
  'analytics',
] as const;

/** The only place that maps copy-file paths to Strapi fields. docs/implementation/05a-home-fields.md mirrors it. */
const homeData = (copy: Copy) => ({
  seo: { metaTitle: copy.seo.title, metaDescription: copy.seo.description, index: true, follow: true },
  nav: {
    cta: copy.nav.cta,
    resultsLabel: anchorLabel(copy, '#results'),
    screeningLabel: anchorLabel(copy, '#screen'),
    interviewLabel: anchorLabel(copy, '#interview-lab'),
    howLabel: anchorLabel(copy, '#how'),
    faqLabel: anchorLabel(copy, '#faq'),
  },
  hero: { title: copy.hero.title, sub: copy.hero.sub },
  results: { title: copy.results.title, caption: copy.results.caption },
  testimonials: { title: copy.testimonials.title, readMore: copy.testimonials.readMore, showLess: copy.testimonials.showLess },
  decide: { title: copy.decide.title, sub: copy.decide.sub },
  how: { title: copy.how.title, intro: copy.how.intro, steps: copy.how.steps.map((s) => ({ title: s.title, text: s.text })) },
  platform: {
    title: copy.platform.title,
    intro: copy.platform.intro,
    ...Object.fromEntries(tileKeys.map((k) => [k, { title: copy.platform.tiles[k].title, line: copy.platform.tiles[k].line }])),
  },
  audience: {
    title: copy.audience.title,
    intro: copy.audience.intro,
    cta: copy.audience.cta,
    groups: copy.audience.groups.map((g) => ({
      label: g.label,
      tagline: g.tagline,
      description: g.description,
      built: g.built.map((text) => ({ text })),
      points: g.points.map((text) => ({ text })),
    })),
  },
  faq: { title: copy.faq.title, items: copy.faq.items.map((i) => ({ question: i.q, answer: i.a })) },
  close: { title: copy.close.title, line: copy.close.line, cta: copy.form.submit },
  footer: {
    line: copy.footer.line,
    maker: copy.footer.maker,
    makerHref: copy.footer.makerHref,
    copyright: copy.footer.copyright,
    email: copy.footer.contact.email,
    phone: copy.footer.contact.phone,
    address: copy.footer.contact.address,
  },
});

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

  const upsert = async (uid: string, label: string, data: Record<string, unknown>) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const docs = app.documents(uid as any) as any;
    const draft = await docs.findFirst({ status: 'draft' });
    const live = await docs.findFirst({ status: 'published' });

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
    await upsert('api::home.home', 'home', homeData(copy));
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
