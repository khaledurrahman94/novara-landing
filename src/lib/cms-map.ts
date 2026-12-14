/**
 * Turns a parsed Strapi entry back into the object the pages already render.
 * The TypeScript files stay the seed (see cms/scripts). Code-owned keys are filled from those files.
 */
import { blog as blogCode } from '../content/blog';
import { home as codeHome } from '../content/home';
import type { Feature } from '../content/features';
import type { Cta, FeaturePageContent, FeatureRowContent, Shot } from '../content/feature-pages/types';
import type { LegalBlock, LegalDocument } from '../content/legal';
import { readingMinutes, type BlogPost, type NoteChild, type PostBlock, type RichLine } from './blog';
import type { AboutEntry, BlogHubEntry, ContactPageEntry, FeaturePageEntry, HomeEntry, LegalEntry, PostEntry, PricingEntry } from './cms-schemas';

const rich = (line: { lead?: string | undefined; text: string }): RichLine => (line.lead ? { lead: line.lead, text: line.text } : { text: line.text });

const HEADING_LEVEL = { '2': 2, '3': 3, '4': 4 } as const;

type BodyBlock = NonNullable<PostEntry['body']>[number];

function mapBlock(block: BodyBlock): PostBlock {
  switch (block.__component) {
    case 'blog.paragraph':
      return { type: 'paragraph', text: block.text, ...(block.lead ? { lead: true } : {}) };
    case 'blog.heading':
      return { type: 'heading', text: block.text, ...(block.level ? { level: HEADING_LEVEL[block.level] } : {}) };
    case 'blog.list':
      return { type: 'list', items: block.items.map(rich), ...(block.ordered ? { ordered: true } : {}) };
    case 'blog.note':
      return {
        type: 'note',
        ...(block.label ? { label: block.label } : {}),
        children: block.children.map((child): NoteChild =>
          child.__component === 'blog.note-paragraph'
            ? { type: 'paragraph', text: child.text }
            : { type: 'list', items: child.items.map(rich), ...(child.ordered ? { ordered: true } : {}) },
        ),
      };
    case 'blog.faq':
      return { type: 'faq', items: block.items };
    case 'blog.table':
      return {
        type: 'table',
        ...(block.caption ? { caption: block.caption } : {}),
        head: block.head.map((cell) => cell.text),
        rows: block.rows.map((row) => row.cells.map((cell) => cell.text)),
      };
    case 'blog.image':
      return {
        type: 'image',
        kind: block.kind,
        src: block.src,
        alt: block.alt,
        width: block.width,
        height: block.height,
        ...(block.caption ? { caption: block.caption } : {}),
      };
    case 'blog.steps':
      return { type: 'steps', title: block.title, ...(block.caption ? { caption: block.caption } : {}), items: block.items };
    case 'blog.quote':
      return { type: 'quote', text: block.text, ...(block.cite ? { cite: block.cite } : {}) };
    default: {
      const unknown: never = block;
      throw new Error(`Unknown article block: ${JSON.stringify(unknown)}`);
    }
  }
}

const day = (value: string): string => value.slice(0, 10);

/** A post entry, back in the shape the blog templates render. Read time is computed, not stored. */
export function mapPost(entry: PostEntry): BlogPost {
  const body = entry.body?.map(mapBlock);
  return {
    slug: entry.slug,
    title: entry.title,
    ...(entry.seoTitle ? { seoTitle: entry.seoTitle } : {}),
    ...(entry.keywords ? { keywords: entry.keywords } : {}),
    excerpt: entry.excerpt,
    category: entry.category,
    author: { name: entry.author.name, initials: entry.author.initials, ...(entry.author.role ? { role: entry.author.role } : {}) },
    date: day(entry.date),
    ...(entry.updated ? { updated: day(entry.updated) } : {}),
    readMinutes: readingMinutes(body ?? []),
    cover: entry.cover,
    ...(entry.image
      ? {
          image: {
            src: entry.image.src,
            alt: entry.image.alt,
            width: entry.image.width,
            height: entry.image.height,
            ...(entry.image.thumbs ? { thumbs: true } : {}),
          },
        }
      : {}),
    ...(entry.featured ? { featured: true } : {}),
    ...(entry.tags?.length ? { tags: entry.tags.map((tag) => tag.text) } : {}),
    ...(body?.length ? { body } : {}),
    live: entry.live,
  };
}

/** `live: false` stays on the dev server and is left out of a production build. */
export function visiblePosts(posts: readonly BlogPost[]): BlogPost[] {
  const dev = import.meta.env.DEV;
  return posts.filter((post) => post.live !== false || dev);
}

/** Blog hub copy. `pageSize` and the category list stay in code: they drive the layout. */
export function mapBlog(entry: BlogHubEntry) {
  const { hero, index, post, close } = entry;
  return {
    seo: { title: entry.seo.metaTitle ?? blogCode.seo.title, description: entry.seo.metaDescription },
    hero: {
      eyebrow: hero.eyebrow,
      title: hero.title,
      line: hero.line,
      form: { label: hero.formLabel, placeholder: hero.formPlaceholder, submit: hero.formSubmit, success: hero.formSuccess, fallback: hero.formFallback },
      note: hero.note,
      privacy: { label: hero.privacyLabel, href: hero.privacyHref },
    },
    index: {
      title: index.title,
      line: index.line,
      search: index.search,
      categoriesLabel: index.categoriesLabel,
      all: index.allLabel,
      subscribe: { title: index.subscribeTitle, line: index.subscribeLine, cta: index.subscribeCta, href: blogCode.index.subscribe.href },
      featured: index.featured,
      readMore: index.readMore,
      latest: index.latest,
      empty: { title: index.emptyTitle, line: index.emptyLine, reset: index.emptyReset },
      pagination: { label: index.paginationLabel, previous: index.previous, next: index.next, page: index.pageWord },
      pageSize: blogCode.index.pageSize,
    },
    post: {
      crumbs: { home: post.crumbHome, blog: post.crumbBlog },
      meta: { writtenBy: post.writtenBy, published: post.published, updated: post.updated, readTime: post.readTime, minutes: post.minutes },
      share: { label: post.shareLabel, linkedin: post.linkedin, x: post.x, facebook: post.facebook, copy: post.copy, copied: post.copied },
      toc: post.toc,
      note: post.note,
      faq: post.faq,
      tableHint: post.tableHint,
      cta: {
        title: post.ctaTitle,
        line: post.ctaLine,
        form: { label: post.ctaLabel, placeholder: post.ctaPlaceholder, submit: post.ctaSubmit, success: post.ctaSuccess, fallback: post.ctaFallback },
      },
      related: { title: post.relatedTitle, line: post.relatedLine, previous: post.relatedPrevious, next: post.relatedNext, slide: post.slide },
      pending: post.pending,
    },
    categories: blogCode.categories,
    close: {
      badge: close.badge,
      title: close.title,
      line: close.line,
      cta: { label: close.ctaLabel, href: close.ctaHref },
      chips: close.chips,
      score: { value: close.scoreValue, label: close.scoreLabel, name: close.scoreName },
    },
  };
}

const mapCta = (cta: { label: string; href: string; variant?: 'primary' | 'secondary' | undefined }): Cta =>
  cta.variant ? { label: cta.label, href: cta.href, variant: cta.variant } : { label: cta.label, href: cta.href };

const mapShot = (shot: { src: string; alt: string; width: number; height: number }): Shot => ({
  src: shot.src,
  alt: shot.alt,
  width: shot.width,
  height: shot.height,
});

function mapRow(row: FeaturePageEntry['groups'][number]['rows'][number]): FeatureRowContent {
  return {
    ...(row.eyebrow ? { eyebrow: row.eyebrow } : {}),
    title: row.title,
    text: row.text,
    ...(row.pointsTitle ? { pointsTitle: row.pointsTitle } : {}),
    ...(row.points?.length ? { points: row.points.map((point) => point.text) } : {}),
    ...(row.ctas?.length ? { ctas: row.ctas.map(mapCta) } : {}),
    ...(row.badge ? { badge: row.badge } : {}),
    ...(row.side ? { side: row.side } : {}),
    visual: mapShot(row.visual),
  };
}

/** One feature menu entry plus the page it opens. */
export function mapFeature(entry: FeaturePageEntry): { feature: Feature; page: FeaturePageContent } {
  const { hero, flow, how } = entry;
  return {
    feature: { slug: entry.slug, name: entry.name, summary: entry.summary, icon: entry.icon, live: entry.live },
    page: {
      seo: {
        title: entry.seo.metaTitle ?? entry.name,
        description: entry.seo.metaDescription,
        ...(entry.seo.focusKeyword ? { keyword: entry.seo.focusKeyword } : {}),
      },
      hero: {
        title: hero.title,
        text: hero.text,
        ...(hero.points?.length ? { points: hero.points.map((point) => point.text) } : {}),
        ctas: hero.ctas.map(mapCta),
        visual: mapShot(hero.visual),
      },
      ...(flow
        ? { flow: { id: flow.anchor, title: flow.title, ...(flow.intro ? { intro: flow.intro } : {}), items: flow.items } }
        : {}),
      groups: entry.groups.map((group) => ({
        id: group.anchor,
        ...(group.title ? { title: group.title } : {}),
        ...(group.intro ? { intro: group.intro } : {}),
        rows: group.rows.map(mapRow),
      })),
      ...(how ? { how: { title: how.title, ...(how.intro ? { intro: how.intro } : {}), steps: how.steps } } : {}),
      why: { title: entry.why.title, text: entry.why.text, cta: mapCta(entry.why.cta), reasons: entry.why.reasons },
      faq: {
        title: entry.faq.title,
        ...(entry.faq.intro ? { intro: entry.faq.intro } : {}),
        items: entry.faq.items.map((item) => ({ q: item.question, a: item.answer })),
      },
      close: { title: entry.close.title, text: entry.close.text, cta: mapCta(entry.close.cta) },
    },
  };
}

export function mapAbout(entry: AboutEntry) {
  return {
    seo: { title: entry.seo.metaTitle ?? 'About', description: entry.seo.metaDescription },
    eyebrow: entry.eyebrow,
    title: entry.title,
    intro: entry.intro.map((paragraph) => paragraph.text),
    whatWeDo: { title: entry.whatTitle, lead: entry.whatLead, items: entry.whatItems },
    sections: entry.sections.map((section) => ({ title: section.title, paragraphs: section.paragraphs.map((paragraph) => paragraph.text) })),
    cta: { title: entry.ctaTitle, line: entry.ctaLine, primary: mapCta(entry.primary), secondary: mapCta(entry.secondary) },
  };
}

export function mapContact(entry: ContactPageEntry) {
  return {
    seo: { title: entry.seo.metaTitle ?? 'Contact', description: entry.seo.metaDescription },
    eyebrow: entry.eyebrow,
    title: entry.title,
    line: entry.line,
    labels: entry.labels,
    demo: mapCta(entry.demo),
    form: entry.form,
    details: entry.details,
  };
}

export function mapPricing(entry: PricingEntry) {
  return {
    seo: { title: entry.seo.metaTitle ?? 'Pricing', description: entry.seo.metaDescription },
    title: entry.title,
    heading: entry.heading,
    line: entry.line,
    secondary: mapCta(entry.secondary),
  };
}

type LegalZone = LegalEntry['documents'][number]['sections'][number]['blocks'][number];

function mapLegalBlock(block: LegalZone): LegalBlock {
  switch (block.__component) {
    case 'legal.paragraph':
      return { kind: 'p', text: block.text, ...(block.requires ? { requires: block.requires } : {}) };
    case 'legal.list':
      return { kind: 'ul', items: block.items.map((item) => item.text) };
    case 'legal.terms':
      return { kind: 'terms', items: block.items.map((item) => ({ term: item.term, text: item.text })) };
    case 'legal.lines':
      return { kind: 'lines', items: block.items.map((item) => ({ label: item.label, text: item.text })) };
    default: {
      const unknown: never = block;
      throw new Error(`Unknown legal block: ${JSON.stringify(unknown)}`);
    }
  }
}

export function mapLegal(entry: LegalEntry) {
  const documents: LegalDocument[] = entry.documents.map((doc) => ({
    id: doc.anchor,
    title: doc.title,
    effective: doc.effective ?? '',
    updated: doc.updated ?? '',
    sections: doc.sections.map((section) => ({
      heading: section.heading,
      ...(section.headingWithout ? { headingWithout: section.headingWithout } : {}),
      ...(section.requires ? { requires: section.requires } : {}),
      blocks: section.blocks.map(mapLegalBlock),
    })),
  }));
  return {
    seo: { title: entry.seo.metaTitle ?? 'Terms and policies', description: entry.seo.metaDescription },
    eyebrow: entry.eyebrow,
    title: entry.title,
    tocLabel: entry.tocLabel,
    effectiveLabel: entry.effectiveLabel,
    updatedLabel: entry.updatedLabel,
    ...(entry.legalEntity ? { legalEntity: entry.legalEntity } : {}),
    ...(entry.jurisdiction ? { jurisdiction: entry.jurisdiction } : {}),
    documents,
  };
}

/** `{entity}` and the contact tokens, from the legal and contact entries. */
export function legalTokensFor(
  page: { legalEntity?: string; jurisdiction?: string },
  details: { email: string; address: string; website: string },
) {
  return {
    entity: page.legalEntity || 'Novara',
    jurisdiction: page.jurisdiction ?? '',
    email: details.email,
    address: details.address,
    website: details.website,
  };
}

const ANCHORS = [
  ['#results', 'resultsLabel'],
  ['#screen', 'screeningLabel'],
  ['#interview-lab', 'interviewLabel'],
  ['#how', 'howLabel'],
  ['#faq', 'faqLabel'],
] as const;

/**
 * CMS fields replace the matching copy. Nav links, demo numbers, motion strings and the labs stay from `home.ts`.
 * docs/implementation/05a-home-fields.md is the field table.
 */
export function mergeHome(cms: HomeEntry, code = codeHome) {
  const tiles = {
    dashboard: cms.platform.dashboard,
    jobs: cms.platform.jobs,
    candidate: cms.platform.candidate,
    pipeline: cms.platform.pipeline,
    scheduling: cms.platform.scheduling,
    interviews: cms.platform.interviews,
    career: cms.platform.career,
    analytics: cms.platform.analytics,
  };
  return {
    ...code,
    seo: {
      ...code.seo,
      title: cms.seo.metaTitle ?? code.seo.title,
      description: cms.seo.metaDescription,
      keywords: cms.seo.keywords ?? code.seo.keywords,
    },
    nav: {
      ...code.nav,
      cta: cms.nav.cta,
      anchors: code.nav.anchors.map((anchor) => {
        const key = ANCHORS.find(([href]) => href === anchor.href)?.[1];
        return key ? { ...anchor, label: cms.nav[key] } : anchor;
      }),
    },
    form: { ...code.form, submit: cms.close.cta },
    hero: { ...code.hero, title: cms.hero.title, sub: cms.hero.sub },
    results: { ...code.results, title: cms.results.title, caption: cms.results.caption },
    testimonials: cms.testimonials
      ? {
          ...code.testimonials,
          title: cms.testimonials.title,
          readMore: cms.testimonials.readMore ?? code.testimonials.readMore,
          showLess: cms.testimonials.showLess ?? code.testimonials.showLess,
        }
      : code.testimonials,
    decide: { ...code.decide, title: cms.decide.title, sub: cms.decide.sub },
    how: {
      ...code.how,
      title: cms.how.title,
      intro: cms.how.intro ?? code.how.intro,
      steps: cms.how.steps.map((step) => ({ title: step.title, text: step.text })),
    },
    platform: {
      ...code.platform,
      title: cms.platform.title,
      intro: cms.platform.intro,
      tiles,
    },
    audience: {
      ...code.audience,
      title: cms.audience.title,
      intro: cms.audience.intro ?? code.audience.intro,
      cta: cms.audience.cta,
      groups: code.audience.groups.map((group, index) => {
        const next = cms.audience.groups[index];
        if (!next) return group;
        return {
          ...group,
          label: next.label,
          tagline: next.tagline ?? group.tagline,
          description: next.description,
          built: next.built.map((item) => item.text),
          points: next.points.map((item) => item.text),
        };
      }),
    },
    faq: { title: cms.faq.title, items: cms.faq.items.map((item) => ({ q: item.question, a: item.answer })) },
    close: { title: cms.close.title, line: cms.close.line },
    footer: {
      ...code.footer,
      line: cms.footer.line,
      maker: cms.footer.maker,
      makerHref: cms.footer.makerHref,
      copyright: cms.footer.copyright,
      contact: {
        email: cms.footer.email ?? code.footer.contact.email,
        phone: cms.footer.phone ?? code.footer.contact.phone,
        address: cms.footer.address ?? code.footer.contact.address,
      },
    },
  };
}
