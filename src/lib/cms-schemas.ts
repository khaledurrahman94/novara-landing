/**
 * Zod mirrors of the Strapi types the site reads. Caps match cms/src. A mismatch fails the build.
 * Strapi sends null for an empty optional; both read as "not set".
 */
import { z } from 'astro/zod';
import { BLOG_CATEGORIES } from './blog';
import { seoMetaSchema } from './schemas';

const empty = (v: unknown) => (v === null || v === '' ? undefined : v);
const opt = <T extends z.ZodType>(s: T) => z.preprocess(empty, s.optional());
const gone = (v: unknown) => (v == null ? undefined : v);
const maybe = <T extends z.ZodType>(s: T) => z.preprocess(gone, s.optional());
const req = (max: number) => z.string().trim().min(1).max(max);
const flag = (def = false) => z.preprocess((v) => (v == null ? def : v), z.boolean());
const day = z.string().min(10);
const stamp = { documentId: opt(z.string()), updatedAt: opt(z.string()), publishedAt: opt(z.string()) };
const line = (max: number) => z.object({ text: req(max) });
const richLine = z.object({ lead: opt(req(70)), text: req(1000) });
const cta = z.object({ label: req(40), href: req(200), variant: opt(z.enum(['primary', 'secondary'])) });
const shot = z.object({ src: req(180), alt: req(160), width: z.number().int().positive(), height: z.number().int().positive() });

const paragraph = z.object({ __component: z.literal('blog.paragraph'), text: req(1000), lead: flag() });
const heading = z.object({ __component: z.literal('blog.heading'), text: req(100), level: opt(z.enum(['2', '3', '4'])) });
const list = z.object({ __component: z.literal('blog.list'), ordered: flag(), items: z.array(richLine).min(1).max(15) });
const noteParagraph = z.object({ __component: z.literal('blog.note-paragraph'), text: req(1000) });
const noteList = z.object({ __component: z.literal('blog.note-list'), ordered: flag(), items: z.array(richLine).min(1).max(15) });
const note = z.object({
  __component: z.literal('blog.note'),
  label: opt(req(70)),
  children: z.array(z.discriminatedUnion('__component', [noteParagraph, noteList])).min(1).max(8),
});
const faq = z.object({
  __component: z.literal('blog.faq'),
  items: z.array(z.object({ question: req(100), answer: req(1000) })).min(1).max(8),
});
const cell = z.object({ text: req(340) });
const table = z.object({
  __component: z.literal('blog.table'),
  caption: opt(req(200)),
  head: z.array(cell).min(1).max(7),
  rows: z.array(z.object({ cells: z.array(cell).min(1).max(7) })).min(1).max(19),
});
const image = z.object({
  __component: z.literal('blog.image'),
  kind: z.enum(['body', 'info']),
  src: req(180),
  alt: req(350),
  caption: opt(req(200)),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
const steps = z.object({
  __component: z.literal('blog.steps'),
  title: req(120),
  caption: opt(req(200)),
  items: z.array(z.object({ title: req(80), text: req(400), icon: req(32) })).min(1).max(8),
});
const quote = z.object({ __component: z.literal('blog.quote'), text: req(1000), cite: opt(req(120)) });
const bodyBlock = z.discriminatedUnion('__component', [paragraph, heading, list, note, faq, table, image, steps, quote]);

export const postSchema = z.object({
  ...stamp,
  slug: req(120),
  title: req(80),
  seoTitle: opt(req(70)),
  excerpt: req(170).min(50),
  keywords: opt(req(255)),
  category: z.enum(BLOG_CATEGORIES),
  author: z.object({ name: req(40), initials: req(4), role: opt(req(80)) }),
  date: day,
  updated: opt(day),
  cover: z.object({ icon: req(32), label: req(40), value: req(32) }),
  image: maybe(z.object({ src: req(180), alt: req(350), width: z.number().int().positive(), height: z.number().int().positive(), thumbs: flag() })),
  featured: flag(),
  live: flag(true),
  order: z.number().int().nonnegative(),
  tags: maybe(z.array(z.object({ text: req(40) })).max(8)),
  body: maybe(z.array(bodyBlock)),
});
export type PostEntry = z.output<typeof postSchema>;

const blogHero = z.object({
  eyebrow: req(20),
  title: req(60),
  line: req(210),
  formLabel: req(20),
  formPlaceholder: req(40),
  formSubmit: req(20),
  formSuccess: req(40),
  formFallback: req(60),
  note: req(50),
  privacyLabel: req(30),
  privacyHref: req(80),
});
const blogIndex = z.object({
  title: req(40),
  line: req(80),
  search: req(30),
  categoriesLabel: req(30),
  allLabel: req(30),
  subscribeTitle: req(50),
  subscribeLine: req(50),
  subscribeCta: req(20),
  featured: req(20),
  readMore: req(20),
  latest: req(30),
  emptyTitle: req(50),
  emptyLine: req(70),
  emptyReset: req(20),
  paginationLabel: req(20),
  previous: req(20),
  next: req(16),
  pageWord: req(16),
});
const blogChrome = z.object({
  crumbHome: req(16),
  crumbBlog: req(16),
  writtenBy: req(20),
  published: req(20),
  updated: req(20),
  readTime: req(20),
  minutes: req(10),
  shareLabel: req(16),
  linkedin: req(30),
  x: req(20),
  facebook: req(30),
  copy: req(20),
  copied: req(16),
  toc: req(30),
  note: req(16),
  faq: req(40),
  tableHint: req(50),
  ctaTitle: req(50),
  ctaLine: req(110),
  ctaLabel: req(20),
  ctaPlaceholder: req(30),
  ctaSubmit: req(20),
  ctaSuccess: req(50),
  ctaFallback: req(60),
  relatedTitle: req(40),
  relatedLine: req(80),
  relatedPrevious: req(24),
  relatedNext: req(20),
  slide: req(20),
  pending: req(100),
});

export const blogHubSchema = z.object({
  ...stamp,
  seo: seoMetaSchema,
  hero: blogHero,
  index: blogIndex,
  post: blogChrome,
  close: z.object({
    badge: req(50),
    title: req(50),
    line: req(110),
    ctaLabel: req(30),
    ctaHref: req(80),
    scoreValue: req(8),
    scoreLabel: req(24),
    scoreName: req(40),
    chips: z.array(z.object({ text: req(50), tone: z.enum(['warning', 'success', 'blue']) })).length(3),
  }),
});
export type BlogHubEntry = z.output<typeof blogHubSchema>;

const featureRow = z.object({
  eyebrow: opt(req(40)),
  title: req(120),
  text: req(560),
  pointsTitle: opt(req(60)),
  points: maybe(z.array(line(90)).max(6)),
  ctas: maybe(z.array(cta).max(3)),
  badge: opt(req(40)),
  side: opt(z.enum(['left', 'right'])),
  visual: shot,
});

export const featurePageSchema = z.object({
  ...stamp,
  slug: req(80),
  name: req(50),
  summary: req(80),
  icon: z.enum(['briefcase', 'file', 'mic', 'shield', 'grid', 'kanban', 'smile', 'globe', 'lock']),
  live: flag(true),
  order: z.number().int().nonnegative(),
  seo: seoMetaSchema,
  hero: z.object({
    title: req(80),
    text: req(560),
    points: maybe(z.array(line(90)).max(6)),
    ctas: z.array(cta).min(1).max(3),
    visual: shot,
  }),
  groups: z.array(z.object({
    anchor: req(60),
    title: opt(req(80)),
    intro: opt(req(401)),
    rows: z.array(featureRow).min(1).max(4),
  })).min(1).max(11),
  flow: maybe(z.object({
    anchor: req(60),
    title: req(80),
    intro: opt(req(414)),
    items: z.array(z.object({ icon: req(32), title: req(80), text: req(400) })).min(1).max(8),
  })),
  how: maybe(z.object({
    title: req(80),
    intro: opt(req(300)),
    steps: z.array(z.object({ title: req(80), text: req(400) })).min(1).max(8),
  })),
  why: z.object({
    title: req(80),
    text: req(400),
    cta,
    reasons: z.array(z.object({ icon: req(32), title: req(80), text: req(400) })).min(1).max(8),
  }),
  faq: z.object({
    title: req(80),
    intro: opt(req(300)),
    items: z.array(z.object({ question: req(140), answer: req(620) })).min(1).max(11),
  }),
  close: z.object({ title: req(80), text: req(400), cta }),
});
export type FeaturePageEntry = z.output<typeof featurePageSchema>;

const paragraphText = line(320);
export const aboutSchema = z.object({
  ...stamp,
  seo: seoMetaSchema,
  eyebrow: req(40),
  title: req(80),
  intro: z.array(paragraphText).min(1).max(4),
  whatTitle: req(40),
  whatLead: req(200),
  whatItems: z.array(z.object({ title: req(40), text: req(190) })).min(1).max(7),
  sections: z.array(z.object({ title: req(40), paragraphs: z.array(paragraphText).min(1).max(4) })).min(1).max(4),
  ctaTitle: req(40),
  ctaLine: req(200),
  primary: cta,
  secondary: cta,
});
export type AboutEntry = z.output<typeof aboutSchema>;

export const contactPageSchema = z.object({
  ...stamp,
  seo: seoMetaSchema,
  eyebrow: req(40),
  title: req(80),
  line: req(160),
  labels: z.object({ email: req(20), phone: req(20), address: req(20), website: req(20) }),
  details: z.object({ email: req(80), phone: req(30), phoneHref: req(30), address: req(160), website: req(80) }),
  demo: cta,
  form: z.object({
    title: req(40),
    name: req(20),
    email: req(20),
    company: req(30),
    requestDemo: req(30),
    message: req(20),
    submit: req(20),
    sending: req(20),
    errorName: req(80),
    errorEmail: req(80),
    errorMessage: req(80),
    sendError: req(80),
    success: req(80),
    fallback: req(120),
  }),
});
export type ContactPageEntry = z.output<typeof contactPageSchema>;

export const pricingSchema = z.object({
  ...stamp,
  seo: seoMetaSchema,
  title: req(40),
  heading: req(80),
  line: req(200),
  secondary: cta,
});
export type PricingEntry = z.output<typeof pricingSchema>;

const legalParagraph = z.object({ __component: z.literal('legal.paragraph'), text: req(350), requires: opt(z.enum(['jurisdiction'])) });
const legalList = z.object({ __component: z.literal('legal.list'), items: z.array(z.object({ text: req(350) })).min(1).max(13) });
const legalTerms = z.object({ __component: z.literal('legal.terms'), items: z.array(z.object({ term: req(80), text: req(350) })).min(1).max(8) });
const legalLines = z.object({ __component: z.literal('legal.lines'), items: z.array(z.object({ label: req(40), text: req(120) })).min(1).max(6) });

export const legalSchema = z.object({
  ...stamp,
  seo: seoMetaSchema,
  eyebrow: req(20),
  title: req(40),
  tocLabel: req(30),
  effectiveLabel: req(30),
  updatedLabel: req(30),
  legalEntity: opt(req(120)),
  jurisdiction: opt(req(120)),
  documents: z.array(z.object({
    anchor: req(40),
    title: req(80),
    effective: opt(req(40)),
    updated: opt(req(40)),
    sections: z.array(z.object({
      heading: req(120),
      headingWithout: opt(req(120)),
      requires: opt(z.enum(['jurisdiction'])),
      blocks: z.array(z.discriminatedUnion('__component', [legalParagraph, legalList, legalTerms, legalLines])).min(1).max(6),
    })).min(1).max(21),
  })).min(1).max(6),
});
export type LegalEntry = z.output<typeof legalSchema>;

const tile = z.object({ title: req(28), line: req(136) });
const point = z.object({ text: req(137) });
export const homeSchema = z.object({
  ...stamp,
  seo: seoMetaSchema,
  nav: z.object({
    cta: req(19),
    resultsLabel: req(10),
    screeningLabel: req(12),
    interviewLabel: req(12),
    howLabel: req(16),
    faqLabel: req(10),
  }),
  hero: z.object({ title: req(39), sub: req(374) }),
  results: z.object({ title: req(45), caption: req(77) }),
  testimonials: maybe(z.object({ title: req(70), readMore: opt(req(24)), showLess: opt(req(24)) })),
  decide: z.object({ title: req(60), sub: req(145) }),
  how: z.object({ title: req(62), intro: opt(req(210)), steps: z.array(z.object({ title: req(45), text: req(184) })).length(9) }),
  platform: z.object({
    title: req(71),
    intro: req(371),
    dashboard: tile,
    jobs: tile,
    candidate: tile,
    pipeline: tile,
    scheduling: tile,
    interviews: tile,
    career: tile,
    analytics: tile,
  }),
  audience: z.object({
    title: req(70),
    intro: opt(req(277)),
    cta: req(19),
    groups: z.array(z.object({
      label: req(40),
      tagline: opt(req(63)),
      description: req(220),
      built: z.array(point).min(3).max(6),
      points: z.array(point).min(3).max(9),
    })).length(4),
  }),
  faq: z.object({ title: req(45), items: z.array(z.object({ question: req(80), answer: req(420) })).min(3).max(10) }),
  close: z.object({ title: req(60), line: req(100), cta: req(19) }),
  footer: z.object({
    line: req(95),
    maker: req(28),
    makerHref: z.string().min(1).max(200).regex(/^https?:\/\/\S+$/),
    copyright: req(17),
    email: opt(req(80)),
    phone: opt(req(30)),
    address: opt(req(120)),
  }),
});
export type HomeEntry = z.output<typeof homeSchema>;
