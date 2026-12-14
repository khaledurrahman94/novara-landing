/**
 * Blog model and the pure helpers the blog hub uses on the server (first render) and in the browser
 * (filter, sort, paginate). No DOM here, so every rule lives in one place and can be unit-tested.
 */

/** The fixed set of blog categories. Every post must use one; the hub's filter lists them in this order. */
export const BLOG_CATEGORIES = [
  'Hiring strategy',
  'AI in recruiting',
  'Resume screening',
  'Interviews',
  'Candidate experience',
  'HR operations',
] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

/** Hosts that count as this site, so absolute links to them are treated as internal. */
export const SITE_HOSTS = ['novara.my', 'www.novara.my'] as const;

export interface BlogAuthor {
  name: string;
  /** Two letters for the avatar until real photos exist. */
  initials: string;
  role?: string;
}

/** The generated cover: an icon tile and a short product-style readout. `image` replaces it when set. */
export interface BlogCover {
  icon: string;
  label: string;
  value: string;
}

/** A real image file under /public (1920 x 1080, see IMAGE_SPECS). `alt` defaults to the file name (see `imageAlt`). */
export interface BlogImage {
  src: string; alt?: string; width?: number; height?: number;
  /** `src` has smaller copies beside it (name-640w.webp ...), made by scripts/blog-thumbs.sh. */
  thumbs?: boolean;
}

/** Widths scripts/blog-thumbs.sh writes. Keep the two in step. */
export const BLOG_THUMB_WIDTHS = [640, 960, 1280] as const;

/** Words kept in capitals and small words kept lower case when a file name becomes alt text. */
const ALT_ACRONYMS = new Set(['ai', 'ats', 'hr', 'hris', 'crm', 'faq', 'roi', 'kpi', 'api', 'ui', 'ux', 'seo']);
const ALT_SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'with']);

/** "how-does-ai-recruitment-work.webp" → "How Does AI Recruitment Work". */
export function altFromFile(src: string): string {
  const name = decodeURIComponent(src.split('/').pop() ?? '').replace(/\.[a-z0-9]+$/i, '');
  return name
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((w, i) => {
      const lower = w.toLowerCase();
      if (ALT_ACRONYMS.has(lower)) return lower.toUpperCase();
      if (i > 0 && ALT_SMALL.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

/** Widths of the resized copies scripts/blog-image-variants.mjs writes next to each /blog image. Keep in step. */
const VARIANT_WIDTHS = [1200];

/**
 * `srcset` for a /blog image: its resized copies plus the original, so a card gets a file near its own size instead
 * of a 1920 px original the browser shrinks badly. Undefined for any other image (no copies exist for it).
 */
export function imageSrcset(img: BlogImage): string | undefined {
  const width = img.width ?? STANDARD.width;
  if (!img.src.startsWith('/blog/')) return undefined;
  const copies = VARIANT_WIDTHS.filter((w) => w < width).map((w) => `${img.src.replace(/\.[a-z]+$/i, `-${w}w.webp`)} ${w}w`);
  return copies.length ? [...copies, `${img.src} ${width}w`].join(', ') : undefined;
}

/** Alt text for an image: the written `alt`, otherwise the file name (marketing names files after their content). */
export const imageAlt = (img: { src?: string | undefined; alt?: string | undefined }): string =>
  img.alt?.trim() || (img.src ? altFromFile(img.src) : '');

export interface BlogPost {
  slug: string;
  /** The H1 and the card title. */
  title: string;
  /** `<title>` when it should differ from the H1 (max 70 characters). */
  seoTitle?: string;
  /** Meta keywords tag (comma-separated). Most search engines ignore it; set it only if marketing asks for it. */
  keywords?: string;
  /** Card summary and meta description (50–170 characters). */
  excerpt: string;
  category: BlogCategory;
  author: BlogAuthor;
  /** ISO date, e.g. 2026-11-12. */
  date: string;
  /** Computed from `body` when there is one (see blog-posts.ts). */
  readMinutes: number;
  cover: BlogCover;
  /** Feature image: post header, card thumbnail and social share image. */
  image?: BlogImage;
  featured?: boolean;
  tags?: string[];
  /** Article body. PENDING CMS: posts without one render their excerpt and a short note. */
  body?: PostBlock[];
  /** ISO date of the last edit, when it differs from `date`. */
  updated?: string;
  /**
   * `false` keeps the post out of the production build: no page, blog card, or sitemap entry.
   * Dev still serves it, same as an unpublished feature page.
   */
  live?: boolean;
}

/* ---------- Article body: a small block model a CMS rich-text field maps onto ---------- */

/** Inline text with optional bold lead, e.g. "**Scope creep:** New requests...". */
export interface RichLine { lead?: string; text: string }

/** `body` images fill the text column; `info` images are infographics with readable text inside. */
export type PostImageKind = 'body' | 'info';

export interface FaqItem { question: string; answer: string }

/** Blocks a note box may hold. */
export type NoteChild = { type: 'paragraph'; text: string } | { type: 'list'; items: RichLine[]; ordered?: boolean };

/** Text supports **bold** and [label](url){newtab|nofollow} links; see `inlineParts`. */
export type PostBlock =
  | { type: 'paragraph'; text: string; lead?: boolean }
  /** Level 2 headings form the table of contents. */
  | { type: 'heading'; text: string; id?: string; level?: 2 | 3 | 4 }
  | { type: 'list'; items: RichLine[]; ordered?: boolean }
  | { type: 'note'; label?: string; children: NoteChild[] }
  | { type: 'faq'; items: FaqItem[] }
  | { type: 'table'; head: string[]; rows: string[][]; caption?: string }
  /** `alt` defaults to the file name; required only for placeholders without `src`. */
  | { type: 'image'; kind: PostImageKind; src?: string; alt?: string; caption?: string; width?: number; height?: number }
  | { type: 'steps'; title: string; caption?: string; items: { title: string; text: string; icon: string }[] }
  | { type: 'quote'; text: string; cite?: string };

/**
 * Image sizes for the marketing team (docs/implementation/blog-images.md). One standard, matching Vivasoft:
 * every blog image is 1920 x 1080 (16:9). Keep key content inside the centre 80% (cards and phones crop edges).
 */
const STANDARD = { ratio: '16:9', width: 1920, height: 1080, safeArea: 0.8 } as const;
export const IMAGE_SPECS = {
  feature: { ...STANDARD, maxKb: 300, formats: 'WebP (JPG fallback)' },
  body: { ...STANDARD, maxKb: 300, formats: 'WebP (JPG fallback)' },
  info: { ...STANDARD, maxKb: 400, formats: 'WebP or PNG', minTextPx: 32 },
} as const;

export const slugify = (text: string): string =>
  text.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export interface TocEntry { id: string; text: string }

/** Gives every level-2 heading a stable id and returns the table of contents in reading order. */
export function withHeadingIds(blocks: readonly PostBlock[]): { blocks: PostBlock[]; toc: TocEntry[] } {
  const seen = new Map<string, number>();
  const toc: TocEntry[] = [];
  const out = blocks.map((b) => {
    if (b.type !== 'heading') return b;
    const base = b.id ?? slugify(b.text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    const id = n ? `${base}-${n + 1}` : base;
    if ((b.level ?? 2) === 2) toc.push({ id, text: b.text });
    return { ...b, id };
  });
  return { blocks: out, toc };
}

/** Same category first, then the newest; never the post itself. */
export function relatedPosts<T extends Pick<BlogPost, 'slug' | 'category' | 'date'>>(post: T, all: readonly T[], limit = 6): T[] {
  return [...all]
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category) || b.date.localeCompare(a.date))
    .slice(0, limit);
}

/** Every piece of readable text in a body, in order (headings, lists, tables, notes, FAQ). */
export function blockTexts(blocks: readonly PostBlock[] = []): string[] {
  const line = (l: RichLine) => (l.lead ? `${l.lead}: ${l.text}` : l.text);
  return blocks.flatMap((b): string[] => {
    switch (b.type) {
      case 'paragraph': case 'heading': case 'quote': return [b.text];
      case 'list': return b.items.map(line);
      case 'table': return [...b.head, ...b.rows.flat()];
      case 'note': return b.children.flatMap((c) => (c.type === 'paragraph' ? [c.text] : c.items.map(line)));
      case 'faq': return b.items.flatMap((i) => [i.question, i.answer]);
      case 'steps': return [b.title, ...b.items.flatMap((i) => [i.title, i.text])];
      case 'image': return [];
    }
  });
}

/** Links in a body (internal and external), for the build's link checks. */
export const bodyLinks = (blocks: readonly PostBlock[] = []): string[] =>
  blockTexts(blocks).flatMap((t) => inlineParts(t).flatMap((p) => (p.kind === 'link' ? [p.href] : [])));

/** Images in a body, for the build's alt-text checks. */
export const bodyImages = (blocks: readonly PostBlock[] = []): BlogImage[] =>
  blocks.flatMap((b) => (b.type === 'image' && b.src ? [{ src: b.src, alt: imageAlt(b) }] : []));

/** Reading time at 230 words a minute, never under one minute. */
export function readingMinutes(blocks: readonly PostBlock[]): number {
  const words = blockTexts(blocks).join(' ').replace(/\[([^\]]*)\]\([^)]*\)(\{[a-z,]+\})?/g, '$1').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

/** Question and answer pairs from every FAQ block, for FAQPage structured data (links reduced to their labels). */
export const faqItems = (blocks: readonly PostBlock[] = []): FaqItem[] =>
  blocks.flatMap((b) => (b.type === 'faq' ? b.items : [])).map((i) => ({ question: i.question, answer: plainText(i.answer) }));

export interface BlogQuery {
  category: string;
  search: string;
}

export const DEFAULT_QUERY: BlogQuery = { category: '', search: '' };

export const postHref = (slug: string): string => `/blog/${slug}/`;

/** Hub pagination URL: page 1 is /blog/, later pages are real static routes. Both keep the trailing slash. */
export const blogPageHref = (page: number): string => (page <= 1 ? '/blog/' : `/blog/page/${page}/`);

/** Short date for cards: 12 Nov 2026. */
export const formatDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Text a search box matches against, lower-cased once. */
export const searchText = (p: BlogPost): string =>
  [p.title, p.excerpt, p.category, p.author.name, ...(p.tags ?? [])].join(' ').toLowerCase();

export const isFiltering = (q: BlogQuery): boolean => q.category !== '' || q.search.trim() !== '';

/** The featured card shows only on the default view: no filter. */
export const showsFeatured = (q: BlogQuery, page: number): boolean => !isFiltering(q) && page === 1;

/** Posts newest first. */
export function sortPosts<T extends Pick<BlogPost, 'date'>>(posts: readonly T[]): T[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export interface Paged<T> {
  items: T[];
  page: number;
  pages: number;
  total: number;
}

export function paginate<T>(items: readonly T[], page: number, size: number): Paged<T> {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(1, page), pages);
  return { items: items.slice((current - 1) * size, current * size), page: current, pages, total: items.length };
}

/** Page numbers with gaps: 1 … 7 8 [9] 10 11 … 29. `0` marks a gap. */
export function pageItems(page: number, pages: number, around = 2): number[] {
  if (pages <= 1) return [1];
  const out = [1];
  const from = Math.max(2, page - around);
  const to = Math.min(pages - 1, page + around);
  if (from > 2) out.push(0);
  for (let i = from; i <= to; i++) out.push(i);
  if (to < pages - 1) out.push(0);
  out.push(pages);
  return out;
}

export const countBy = (posts: readonly BlogPost[], category: string): number =>
  category ? posts.filter((p) => p.category === category).length : posts.length;

/** Long date for the post header: 12 November 2026. */
export const formatLongDate = (iso: string): string =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/* ---------- Inline text: **bold** and [label](/path) only, so CMS text stays simple and safe ---------- */

/** Per-link options written after the link: `[label](url){newtab}`, `{nofollow}`, or both `{newtab,nofollow}`. */
export interface LinkFlags { newTab?: boolean; nofollow?: boolean }

export type InlinePart =
  | { kind: 'text'; text: string }
  | { kind: 'bold'; text: string }
  | { kind: 'link'; text: string; href: string; flags: LinkFlags };

const parseFlags = (raw: string | undefined): LinkFlags => {
  const set = new Set((raw ?? '').split(',').map((f) => f.trim()).filter(Boolean));
  return { ...(set.has('newtab') ? { newTab: true } : {}), ...(set.has('nofollow') ? { nofollow: true } : {}) };
};

/** True for absolute links to another site. Links to this site's own hosts count as internal. */
export function isExternalHref(href: string): boolean {
  if (!/^https?:\/\//i.test(href)) return false;
  try {
    return !(SITE_HOSTS as readonly string[]).includes(new URL(href).hostname.toLowerCase());
  } catch {
    return true;
  }
}

/**
 * Anchor attributes for a body link. External links open in a new tab; internal links stay in the tab unless
 * `{newtab}` asks otherwise. Links are followed (dofollow) unless `{nofollow}` is set.
 */
export function linkAttrs(href: string, flags: LinkFlags = {}): { target?: '_blank'; rel?: string } {
  const newTab = flags.newTab === true || isExternalHref(href);
  const rel = [newTab && 'noopener', flags.nofollow && 'nofollow'].filter(Boolean).join(' ');
  return { ...(newTab ? { target: '_blank' as const } : {}), ...(rel ? { rel } : {}) };
}

/** Text with the markup removed: bold markers dropped, links reduced to their labels. */
export const plainText = (text: string): string => inlineParts(text).map((p) => p.text).join('');

export function inlineParts(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)(?:\{([a-z,\s]+)\})?/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    const i = m.index ?? 0;
    if (i > last) parts.push({ kind: 'text', text: text.slice(last, i) });
    if (m[1] !== undefined) parts.push({ kind: 'bold', text: m[1] });
    else parts.push({ kind: 'link', text: m[2] ?? '', href: m[3] ?? '#', flags: parseFlags(m[4]) });
    last = i + m[0].length;
  }
  if (last < text.length) parts.push({ kind: 'text', text: text.slice(last) });
  return parts;
}
