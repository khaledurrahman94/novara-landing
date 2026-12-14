/**
 * The Strapi content types the site reads. One entry per type: the Content Layer loader and the
 * build validation both use it, so they can't drift. Adding a collection later = add an entry here,
 * register it in src/content.config.ts, and add a page provider in src/lib/pages.ts.
 */
import type { z } from 'astro/zod';
import {
  aboutSchema,
  blogHubSchema,
  contactPageSchema,
  featurePageSchema,
  homeSchema,
  legalSchema,
  postSchema,
  pricingSchema,
} from './cms-schemas';
import { redirectSchema, siteSettingsSchema } from './schemas';
import { populate, type QueryValue } from './strapi';

export interface StrapiCollection {
  /** Content Layer collection name, and the Strapi singular API id. */
  name: string;
  kind: 'single' | 'collection';
  /** REST path segment after /api/, and the fixture file name (`<endpoint>.json`). */
  endpoint: string;
  params: Record<string, QueryValue>;
  schema: z.ZodType;
  /** Stable entry id and a label for error messages. */
  entryId(raw: unknown): string;
  label(raw: unknown): string;
}

const field = (raw: unknown, key: string): string | undefined => {
  const v = (raw as Record<string, unknown> | null)?.[key];
  return typeof v === 'string' || typeof v === 'number' ? String(v) : undefined;
};

const slugId = (raw: unknown): string => field(raw, 'slug') ?? field(raw, 'documentId') ?? field(raw, 'id') ?? 'unknown';

const seo = { populate: { ogImage: true } };

export const siteSettingsCollection: StrapiCollection = {
  name: 'site-settings',
  kind: 'single',
  endpoint: 'site-settings',
  params: populate({ defaultOgImage: true }),
  schema: siteSettingsSchema,
  entryId: () => 'site-settings',
  label: () => 'site-settings',
};

export const redirectCollection: StrapiCollection = {
  name: 'redirect',
  kind: 'collection',
  endpoint: 'redirects',
  params: {},
  schema: redirectSchema,
  entryId: (raw) => field(raw, 'documentId') ?? field(raw, 'id') ?? field(raw, 'from') ?? 'unknown',
  label: (raw) => `redirect ${field(raw, 'from') ?? field(raw, 'id') ?? '?'}`,
};

/** Same tree as cms/src/api/home/middlewares/populate.ts. A caller-supplied populate wins over that middleware. */
const homeParams: Record<string, QueryValue> = populate({
  seo: { ogImage: true },
  nav: true,
  hero: true,
  results: true,
  testimonials: true,
  decide: true,
  how: { steps: true },
  platform: {
    dashboard: true,
    jobs: true,
    candidate: true,
    pipeline: true,
    scheduling: true,
    interviews: true,
    career: true,
    analytics: true,
  },
  audience: { groups: { built: true, points: true } },
  faq: { items: true },
  close: true,
  footer: true,
});

const postParams: Record<string, QueryValue> = {
  populate: {
    seo,
    author: true,
    cover: true,
    image: true,
    tags: true,
    body: {
      on: {
        'blog.paragraph': true,
        'blog.heading': true,
        'blog.quote': true,
        'blog.image': true,
        'blog.list': { populate: { items: true } },
        'blog.faq': { populate: { items: true } },
        'blog.steps': { populate: { items: true } },
        'blog.note': {
          populate: {
            children: {
              on: {
                'blog.note-paragraph': true,
                'blog.note-list': { populate: { items: true } },
              },
            },
          },
        },
        'blog.table': { populate: { head: true, rows: { populate: { cells: true } } } },
      },
    },
  },
};

const blogHubParams: Record<string, QueryValue> = {
  populate: { seo, hero: true, index: true, post: true, close: { populate: { chips: true } } },
};

const featureParams: Record<string, QueryValue> = {
  populate: {
    seo,
    hero: { populate: { points: true, ctas: true, visual: true } },
    groups: { populate: { rows: { populate: { points: true, ctas: true, visual: true } } } },
    flow: { populate: { items: true } },
    how: { populate: { steps: true } },
    why: { populate: { cta: true, reasons: true } },
    faq: { populate: { items: true } },
    close: { populate: { cta: true } },
  },
};

const aboutParams: Record<string, QueryValue> = {
  populate: { seo, intro: true, whatItems: true, sections: { populate: { paragraphs: true } }, primary: true, secondary: true },
};

const contactParams: Record<string, QueryValue> = { populate: { seo, labels: true, details: true, demo: true, form: true } };

const pricingParams: Record<string, QueryValue> = { populate: { seo, secondary: true } };

const legalParams: Record<string, QueryValue> = {
  populate: {
    seo,
    documents: {
      populate: {
        sections: {
          populate: {
            blocks: {
              on: {
                'legal.paragraph': true,
                'legal.list': { populate: { items: true } },
                'legal.terms': { populate: { items: true } },
                'legal.lines': { populate: { items: true } },
              },
            },
          },
        },
      },
    },
  },
};

const single = (name: string, endpoint: string, params: Record<string, QueryValue>, schema: z.ZodType): StrapiCollection => ({
  name,
  kind: 'single',
  endpoint,
  params,
  schema,
  entryId: () => name,
  label: () => name,
});

export const strapiCollections: StrapiCollection[] = [
  siteSettingsCollection,
  redirectCollection,
  single('home', 'home', homeParams, homeSchema),
  single('blog-hub', 'blog-hub', blogHubParams, blogHubSchema),
  {
    name: 'post',
    kind: 'collection',
    endpoint: 'posts',
    params: postParams,
    schema: postSchema,
    entryId: slugId,
    label: (raw) => `post "${field(raw, 'slug') ?? '?'}"`,
  },
  {
    name: 'feature-page',
    kind: 'collection',
    endpoint: 'feature-pages',
    params: featureParams,
    schema: featurePageSchema,
    entryId: slugId,
    label: (raw) => `feature "${field(raw, 'slug') ?? '?'}"`,
  },
  single('about', 'about', aboutParams, aboutSchema),
  single('contact-page', 'contact-page', contactParams, contactPageSchema),
  single('pricing', 'pricing', pricingParams, pricingSchema),
  single('legal', 'legal', legalParams, legalSchema),
];
