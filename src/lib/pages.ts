/**
 * Page providers: how each content type tells the build which pages exist. Validation uses these
 * to check paths, slugs, meta duplicates, images and links, and the sitemap uses them to know which
 * pages are indexable. A new collection (blog, legal, ...) adds one provider to `pageProviders`.
 */
import { z } from 'astro/zod';
import { featurePath } from '../content/features';
import { bodyImages, bodyLinks, imageAlt, postHref } from './blog';
import { postSeoMeta } from './blog-seo';
import { mapFeature, mapPost, mergeHome } from './cms-map';
import type { AboutEntry, BlogHubEntry, ContactPageEntry, FeaturePageEntry, HomeEntry, LegalEntry, PostEntry, PricingEntry } from './cms-schemas';
import { HOME_PATH } from './home-path';
import { error, fromZod, type Issue } from './issues';
import { normalizePath } from './paths';
import { seoMetaSchema, type Media, type Redirect, type SeoMeta, type SiteSettings } from './schemas';

export interface ImageRef {
  url: string;
  alt: string | undefined;
  /** Which field the image is in, for error messages. */
  field: string;
}

export interface PageRecord {
  /** Content type: `home`, later `post`, `legal-page`... */
  type: string;
  /** Final URL path, normalised (no trailing slash). */
  path: string;
  /** The `uid` slug within the type, when the type has slugs. */
  slug?: string;
  /** `code`: an Astro page owns this path. `cms`: a template route renders it from Strapi. */
  route: 'code' | 'cms';
  /** Label for error messages, e.g. `post "hello-world"`. */
  where: string;
  /** The page's own title, for the `titleTemplate` fallback. */
  title?: string;
  seo: SeoMeta;
  updatedAt?: string;
  /** Images in the page body (cover, inline). `seo.ogImage` is collected automatically. */
  images: ImageRef[];
  /** Internal and external links in the page body. Internal ones must resolve. */
  links: string[];
}

/** Everything loaded from Strapi (or fixtures) before pages are collected. */
export interface SiteData {
  settings: SiteSettings;
  redirects: Redirect[];
  /** Fixtures only: stand-in pages so the checks can run before every content type exists. */
  fixturePages: PageRecord[];
  home?: HomeEntry;
  blog?: BlogHubEntry;
  posts: PostEntry[];
  features: FeaturePageEntry[];
  about?: AboutEntry;
  contact?: ContactPageEntry;
  pricing?: PricingEntry;
  legal?: LegalEntry;
}

export interface PageProvider {
  type: string;
  pages(data: SiteData): PageRecord[];
}

export const mediaToImage = (m: Media | undefined, field: string): ImageRef[] => (m ? [{ url: m.url, alt: m.alternativeText, field }] : []);

/** Every nav, hero and footer link marked `live`. Listing them as page links makes the build check that each one resolves. */
const homeLiveLinks = (copy: ReturnType<typeof mergeHome>): string[] => {
  const all: readonly { href: string; live: boolean }[] = [
    ...copy.nav.links,
    copy.hero.pricing,
    ...copy.footer.columns.flatMap((c): readonly { href: string; live: boolean }[] => [...c.links]),
  ];
  return all.filter((l) => l.live).map((l) => l.href);
};

const withCrumb = (seo: SeoMeta, label: string): SeoMeta => seoMetaSchema.parse({ ...seo, breadcrumbLabel: seo.breadcrumbLabel ?? label });

const homeProvider: PageProvider = {
  type: 'home',
  pages: (data) => {
    if (!data.home) return [];
    const copy = mergeHome(data.home);
    return [
      {
        type: 'home',
        path: HOME_PATH,
        route: 'code',
        where: 'home',
        seo: seoMetaSchema.parse({
          metaTitle: copy.seo.title,
          metaDescription: copy.seo.description,
          keywords: copy.seo.keywords,
          breadcrumbLabel: 'Home',
        }),
        ...(data.home.updatedAt ? { updatedAt: data.home.updatedAt } : {}),
        images: [],
        links: [...homeLiveLinks(copy), ...data.features.filter((f) => f.live).map((f) => featurePath(f.slug))],
      },
    ];
  },
};

/** About, Contact, Pricing, Terms and policies, Blog. Skipped when that entry failed to parse. */
const companyProvider: PageProvider = {
  type: 'company',
  pages: (data) => {
    const pages: PageRecord[] = [];
    const add = (path: string, label: string, seo: SeoMeta | undefined) => {
      if (!seo) return;
      pages.push({ type: 'company', path, route: 'code', where: label, seo: withCrumb(seo, label), images: [], links: [] });
    };
    add('/about', 'About', data.about?.seo);
    add('/contact', 'Contact', data.contact?.seo);
    add('/pricing', 'Pricing', data.pricing?.seo);
    add('/terms-policies', 'Terms and policies', data.legal?.seo);
    add('/blog', 'Blog', data.blog?.seo);
    return pages;
  },
};

const featuresProvider: PageProvider = {
  type: 'feature',
  pages: (data) =>
    [...data.features]
      .sort((a, b) => a.order - b.order)
      .flatMap((entry) => {
        if (!entry.live) return [];
        const { feature } = mapFeature(entry);
        return [
          {
            type: 'feature',
            path: normalizePath(featurePath(feature.slug)),
            slug: feature.slug,
            route: 'code' as const,
            where: `feature "${feature.slug}"`,
            title: feature.name,
            seo: withCrumb(entry.seo, feature.name),
            images: [],
            links: [],
          },
        ];
      }),
};

/** Stand-in pages from `synthetic-pages.json` in a fixtures dir. Exercises the checks; never reaches the site. */
const fixturePagesProvider: PageProvider = {
  type: 'fixture',
  pages: (data) => data.fixturePages,
};

/** Blog posts (/blog/[slug]). `live: false` stays on the dev server and is omitted from a production build. */
const blogProvider: PageProvider = {
  type: 'post',
  pages: (data) => {
    const dev = import.meta.env.DEV;
    return [...data.posts]
      .sort((a, b) => a.order - b.order)
      .filter((entry) => entry.live || dev)
      .map((entry) => {
        const p = mapPost(entry);
        return {
          type: 'post',
          path: normalizePath(postHref(p.slug)),
          slug: p.slug,
          route: 'code' as const,
          where: `post "${p.slug}"`,
          title: p.title,
          seo: postSeoMeta(p),
          updatedAt: p.updated ?? p.date,
          images: [
            ...(p.image ? [{ url: p.image.src, alt: imageAlt(p.image), field: 'image' }] : []),
            ...bodyImages(p.body).map((i) => ({ url: i.src, alt: i.alt, field: 'body' })),
          ],
          links: bodyLinks(p.body),
        };
      });
  },
};

export const pageProviders: PageProvider[] = [homeProvider, companyProvider, featuresProvider, blogProvider, fixturePagesProvider];

// ---- fixture page parsing -------------------------------------------------------------------

const fixturePageSchema = z.object({
  type: z.string().min(1),
  slug: z.string().optional(),
  path: z.string().startsWith('/'),
  title: z.string().optional(),
  seo: seoMetaSchema,
  images: z.array(z.object({ url: z.string(), alt: z.string().nullish(), field: z.string().default('image') })).default([]),
  links: z.array(z.string()).default([]),
});

export function parseFixturePages(raw: unknown): { pages: PageRecord[]; issues: Issue[] } {
  if (raw === undefined) return { pages: [], issues: [] };
  if (!Array.isArray(raw)) return { pages: [], issues: [error('schema', 'synthetic-pages.json', 'must be a JSON array of pages')] };
  const pages: PageRecord[] = [];
  const issues: Issue[] = [];
  raw.forEach((item, i) => {
    const r = fixturePageSchema.safeParse(item);
    if (!r.success) {
      issues.push(...fromZod(`synthetic-pages.json[${i}]`, r.error.issues));
      return;
    }
    const p = r.data;
    pages.push({
      type: p.type,
      path: normalizePath(p.path),
      ...(p.slug ? { slug: p.slug } : {}),
      route: 'cms',
      where: `${p.type} "${p.slug ?? p.path}"`,
      ...(p.title ? { title: p.title } : {}),
      seo: p.seo,
      images: p.images.map((im) => ({ url: im.url, alt: im.alt ?? undefined, field: im.field })),
      links: p.links,
    });
  });
  return { pages, issues };
}
