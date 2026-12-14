/**
 * Reads the editorial content types. Astro caches the Content Layer, so calling these from
 * several components is one read. A missing single type fails the build instead of rendering blanks.
 */
import { getCollection, getEntry } from 'astro:content';
import type { Feature } from '../content/features';
import { mapAbout, mapBlog, mapContact, mapFeature, mapLegal, mapPost, mapPricing, mergeHome, visiblePosts } from './cms-map';

const missing = (name: string, file: string) =>
  new Error(`${name}: no published entry. Publish it in Strapi, or add fixtures/strapi/good/${file}.json.`);

export async function loadHome() {
  const entry = await getEntry('home', 'home');
  if (!entry) throw missing('home', 'home');
  return mergeHome(entry.data);
}

export async function loadBlog() {
  const entry = await getEntry('blog-hub', 'blog-hub');
  if (!entry) throw missing('blog-hub', 'blog-hub');
  return mapBlog(entry.data);
}

export async function loadPosts() {
  const entries = await getCollection('post');
  const sorted = [...entries].sort((a, b) => a.data.order - b.data.order);
  return visiblePosts(sorted.map((entry) => mapPost(entry.data)));
}

export async function loadFeaturePages() {
  const entries = await getCollection('feature-page');
  return [...entries].sort((a, b) => a.data.order - b.data.order).map((entry) => mapFeature(entry.data));
}

/** Feature menu entries. Unpublished ones stay visible in dev, same as `menuFeatures()`. */
export async function loadMenuFeatures(): Promise<Feature[]> {
  const dev = import.meta.env.DEV;
  return (await loadFeaturePages())
    .filter((page) => page.feature.live || dev)
    .map((page) => page.feature);
}

export async function loadAbout() {
  const entry = await getEntry('about', 'about');
  if (!entry) throw missing('about', 'about');
  return mapAbout(entry.data);
}

export async function loadContact() {
  const entry = await getEntry('contact-page', 'contact-page');
  if (!entry) throw missing('contact-page', 'contact-page');
  return mapContact(entry.data);
}

export async function loadPricing() {
  const entry = await getEntry('pricing', 'pricing');
  if (!entry) throw missing('pricing', 'pricing');
  return mapPricing(entry.data);
}

export async function loadLegal() {
  const entry = await getEntry('legal', 'legal');
  if (!entry) throw missing('legal', 'legal');
  return mapLegal(entry.data);
}
