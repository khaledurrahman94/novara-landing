/**
 * Content Layer: Strapi is the source of truth. Each collection mirrors a contract in
 * docs/implementation/05-cms.md. A schema mismatch fails the build. Add later content types in
 * src/lib/collections.ts and list them here.
 */
import { defineCollection } from 'astro:content';
import { strapiCollections } from './lib/collections';
import {
  aboutSchema,
  blogHubSchema,
  contactPageSchema,
  featurePageSchema,
  homeSchema,
  legalSchema,
  postSchema,
  pricingSchema,
} from './lib/cms-schemas';
import { redirectSchema, siteSettingsSchema } from './lib/schemas';
import { strapiLoader } from './lib/strapi-loader';

const def = (name: string) => {
  const found = strapiCollections.find((item) => item.name === name);
  if (!found) throw new Error(`No Strapi collection named ${name}`);
  return found;
};

export const collections = {
  'site-settings': defineCollection({ loader: strapiLoader(def('site-settings')), schema: siteSettingsSchema }),
  redirect: defineCollection({ loader: strapiLoader(def('redirect')), schema: redirectSchema }),
  home: defineCollection({ loader: strapiLoader(def('home')), schema: homeSchema }),
  'blog-hub': defineCollection({ loader: strapiLoader(def('blog-hub')), schema: blogHubSchema }),
  post: defineCollection({ loader: strapiLoader(def('post')), schema: postSchema }),
  'feature-page': defineCollection({ loader: strapiLoader(def('feature-page')), schema: featurePageSchema }),
  about: defineCollection({ loader: strapiLoader(def('about')), schema: aboutSchema }),
  'contact-page': defineCollection({ loader: strapiLoader(def('contact-page')), schema: contactPageSchema }),
  pricing: defineCollection({ loader: strapiLoader(def('pricing')), schema: pricingSchema }),
  legal: defineCollection({ loader: strapiLoader(def('legal')), schema: legalSchema }),
};
