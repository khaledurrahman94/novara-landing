/**
 * Maps the repo's copy files onto the Strapi types added after home.
 * The TypeScript files stay the seed. The site reads Strapi, or the fixtures written from this module.
 */
import { imageAlt, type PostBlock } from '../../src/lib/blog';
import { allPosts } from '../../src/data/blog-posts';
import { blog } from '../../src/content/blog';
import { features } from '../../src/content/features';
import { featurePages } from '../../src/content/feature-pages';
import { company, contact } from '../../src/content/company';
import { legal, legalEntity, jurisdiction } from '../../src/content/legal';
import type { Cta, FeaturePageContent, FeatureRowContent, Shot } from '../../src/content/feature-pages/types';
import type { LegalBlock, LegalSection } from '../../src/content/legal';

const defined = <T extends Record<string, unknown>>(obj: T): T => obj;

const seo = (entry: { title: string; description: string; keyword?: string }) =>
  defined({
    metaTitle: entry.title,
    metaDescription: entry.description,
    ...(entry.keyword ? { focusKeyword: entry.keyword } : {}),
    index: true,
    follow: true,
  });

const cta = (c: Cta) => defined({ label: c.label, href: c.href, ...(c.variant ? { variant: c.variant } : {}) });
const shot = (s: Shot) => ({ src: s.src, alt: s.alt, width: s.width, height: s.height });
const lines = (items: { lead?: string; text: string }[]) => items.map((item) => defined({ ...(item.lead ? { lead: item.lead } : {}), text: item.text }));

const block = (b: PostBlock): Record<string, unknown> => {
  switch (b.type) {
    case 'paragraph':
      return { __component: 'blog.paragraph', text: b.text, lead: b.lead === true };
    case 'heading':
      return { __component: 'blog.heading', text: b.text, level: String(b.level ?? 2) };
    case 'list':
      return { __component: 'blog.list', ordered: b.ordered === true, items: lines(b.items) };
    case 'note':
      return {
        __component: 'blog.note',
        ...(b.label ? { label: b.label } : {}),
        children: b.children.map((child) =>
          child.type === 'paragraph'
            ? { __component: 'blog.note-paragraph', text: child.text }
            : { __component: 'blog.note-list', ordered: child.ordered === true, items: lines(child.items) },
        ),
      };
    case 'faq':
      return { __component: 'blog.faq', items: b.items };
    case 'table':
      return {
        __component: 'blog.table',
        ...(b.caption ? { caption: b.caption } : {}),
        head: b.head.map((text) => ({ text })),
        rows: b.rows.map((row) => ({ cells: row.map((text) => ({ text })) })),
      };
    case 'image':
      if (!b.src) throw new Error('An article image is missing src');
      return {
        __component: 'blog.image',
        kind: b.kind,
        src: b.src,
        alt: imageAlt(b),
        ...(b.caption ? { caption: b.caption } : {}),
        width: b.width ?? 1920,
        height: b.height ?? 1080,
      };
    case 'steps':
      return { __component: 'blog.steps', title: b.title, ...(b.caption ? { caption: b.caption } : {}), items: b.items };
    case 'quote':
      return { __component: 'blog.quote', text: b.text, ...(b.cite ? { cite: b.cite } : {}) };
    default: {
      const unknown: never = b;
      throw new Error(`Unknown article block: ${JSON.stringify(unknown)}`);
    }
  }
};

const photo = (img: { src: string; alt?: string; width?: number; height?: number; thumbs?: boolean }) => ({
  src: img.src,
  alt: imageAlt(img),
  width: img.width ?? 1920,
  height: img.height ?? 1080,
  ...(img.thumbs ? { thumbs: true } : {}),
});

export const postEntries = () =>
  allPosts.map((post, order) =>
    defined({
      slug: post.slug,
      title: post.title,
      ...(post.seoTitle ? { seoTitle: post.seoTitle } : {}),
      excerpt: post.excerpt,
      ...(post.keywords ? { keywords: post.keywords } : {}),
      category: post.category,
      author: defined({ name: post.author.name, initials: post.author.initials, ...(post.author.role ? { role: post.author.role } : {}) }),
      date: post.date,
      ...(post.updated ? { updated: post.updated } : {}),
      cover: post.cover,
      ...(post.image ? { image: photo(post.image) } : {}),
      featured: post.featured === true,
      live: post.live !== false,
      order,
      ...(post.tags?.length ? { tags: post.tags.map((text) => ({ text })) } : {}),
      ...(post.body?.length ? { body: post.body.map(block) } : {}),
    }),
  );

export const blogHubEntry = () => {
  const { hero, index, post, close } = blog;
  return {
    seo: seo(blog.seo),
    hero: {
      eyebrow: hero.eyebrow,
      title: hero.title,
      line: hero.line,
      formLabel: hero.form.label,
      formPlaceholder: hero.form.placeholder,
      formSubmit: hero.form.submit,
      formSuccess: hero.form.success,
      formFallback: hero.form.fallback,
      note: hero.note,
      privacyLabel: hero.privacy.label,
      privacyHref: hero.privacy.href,
    },
    index: {
      title: index.title,
      line: index.line,
      search: index.search,
      categoriesLabel: index.categoriesLabel,
      allLabel: index.all,
      subscribeTitle: index.subscribe.title,
      subscribeLine: index.subscribe.line,
      subscribeCta: index.subscribe.cta,
      featured: index.featured,
      readMore: index.readMore,
      latest: index.latest,
      emptyTitle: index.empty.title,
      emptyLine: index.empty.line,
      emptyReset: index.empty.reset,
      paginationLabel: index.pagination.label,
      previous: index.pagination.previous,
      next: index.pagination.next,
      pageWord: index.pagination.page,
    },
    post: {
      crumbHome: post.crumbs.home,
      crumbBlog: post.crumbs.blog,
      writtenBy: post.meta.writtenBy,
      published: post.meta.published,
      updated: post.meta.updated,
      readTime: post.meta.readTime,
      minutes: post.meta.minutes,
      shareLabel: post.share.label,
      linkedin: post.share.linkedin,
      x: post.share.x,
      facebook: post.share.facebook,
      copy: post.share.copy,
      copied: post.share.copied,
      toc: post.toc,
      note: post.note,
      faq: post.faq,
      tableHint: post.tableHint,
      ctaTitle: post.cta.title,
      ctaLine: post.cta.line,
      ctaLabel: post.cta.form.label,
      ctaPlaceholder: post.cta.form.placeholder,
      ctaSubmit: post.cta.form.submit,
      ctaSuccess: post.cta.form.success,
      ctaFallback: post.cta.form.fallback,
      relatedTitle: post.related.title,
      relatedLine: post.related.line,
      relatedPrevious: post.related.previous,
      relatedNext: post.related.next,
      slide: post.related.slide,
      pending: post.pending,
    },
    close: {
      badge: close.badge,
      title: close.title,
      line: close.line,
      ctaLabel: close.cta.label,
      ctaHref: close.cta.href,
      scoreValue: close.score.value,
      scoreLabel: close.score.label,
      scoreName: close.score.name,
      chips: close.chips.map((chip) => ({ text: chip.text, tone: chip.tone })),
    },
  };
};

const row = (r: FeatureRowContent) =>
  defined({
    ...(r.eyebrow ? { eyebrow: r.eyebrow } : {}),
    title: r.title,
    text: r.text,
    ...(r.pointsTitle ? { pointsTitle: r.pointsTitle } : {}),
    ...(r.points?.length ? { points: r.points.map((text) => ({ text })) } : {}),
    ...(r.ctas?.length ? { ctas: r.ctas.map(cta) } : {}),
    ...(r.badge ? { badge: r.badge } : {}),
    ...(r.side ? { side: r.side } : {}),
    visual: shot(r.visual),
  });

const featurePage = (page: FeaturePageContent) =>
  defined({
    seo: seo(page.seo),
    hero: {
      title: page.hero.title,
      text: page.hero.text,
      ...(page.hero.points?.length ? { points: page.hero.points.map((text) => ({ text })) } : {}),
      ctas: page.hero.ctas.map(cta),
      visual: shot(page.hero.visual),
    },
    groups: page.groups.map((group) =>
      defined({
        anchor: group.id,
        ...(group.title ? { title: group.title } : {}),
        ...(group.intro ? { intro: group.intro } : {}),
        rows: group.rows.map(row),
      }),
    ),
    ...(page.flow
      ? {
          flow: defined({
            anchor: page.flow.id,
            title: page.flow.title,
            ...(page.flow.intro ? { intro: page.flow.intro } : {}),
            items: page.flow.items,
          }),
        }
      : {}),
    ...(page.how
      ? { how: defined({ title: page.how.title, ...(page.how.intro ? { intro: page.how.intro } : {}), steps: page.how.steps }) }
      : {}),
    why: { title: page.why.title, text: page.why.text, cta: cta(page.why.cta), reasons: page.why.reasons },
    faq: defined({
      title: page.faq.title,
      ...(page.faq.intro ? { intro: page.faq.intro } : {}),
      items: page.faq.items.map((item) => ({ question: item.q, answer: item.a })),
    }),
    close: { title: page.close.title, text: page.close.text, cta: cta(page.close.cta) },
  });

export const featureEntries = () =>
  features.flatMap((feature, order) => {
    const page = featurePages[feature.slug];
    if (!page) return [];
    return [defined({ slug: feature.slug, name: feature.name, summary: feature.summary, icon: feature.icon, live: feature.live, order, ...featurePage(page) })];
  });

export const aboutEntry = () => {
  const about = company.about;
  return {
    seo: seo(about.seo),
    eyebrow: about.eyebrow,
    title: about.title,
    intro: about.intro.map((text) => ({ text })),
    whatTitle: about.whatWeDo.title,
    whatLead: about.whatWeDo.lead,
    whatItems: about.whatWeDo.items,
    sections: about.sections.map((section) => ({ title: section.title, paragraphs: section.paragraphs.map((text) => ({ text })) })),
    ctaTitle: about.cta.title,
    ctaLine: about.cta.line,
    primary: about.cta.primary,
    secondary: about.cta.secondary,
  };
};

export const contactEntry = () => {
  const page = company.contact;
  return {
    seo: seo(page.seo),
    eyebrow: page.eyebrow,
    title: page.title,
    line: page.line,
    labels: page.labels,
    details: { email: contact.email, phone: contact.phone, phoneHref: contact.phoneHref, address: contact.address, website: contact.website },
    demo: page.demo,
    form: page.form,
  };
};

export const pricingEntry = () => ({
  seo: seo(company.pricing.seo),
  title: company.pricing.title,
  heading: company.pricing.heading,
  line: company.pricing.line,
  secondary: company.pricing.secondary,
});

const legalBlock = (b: LegalBlock): Record<string, unknown> => {
  if (b.kind === 'p') return defined({ __component: 'legal.paragraph', text: b.text, ...(b.requires ? { requires: b.requires } : {}) });
  if (b.kind === 'ul') return { __component: 'legal.list', items: b.items.map((text) => ({ text })) };
  if (b.kind === 'terms') return { __component: 'legal.terms', items: b.items };
  return { __component: 'legal.lines', items: b.items };
};

const legalSection = (section: LegalSection) =>
  defined({
    heading: section.heading,
    ...(section.headingWithout ? { headingWithout: section.headingWithout } : {}),
    ...(section.requires ? { requires: section.requires } : {}),
    blocks: section.blocks.map(legalBlock),
  });

export const legalEntry = () =>
  defined({
    seo: seo(legal.seo),
    eyebrow: legal.eyebrow,
    title: legal.title,
    tocLabel: legal.tocLabel,
    effectiveLabel: legal.effectiveLabel,
    updatedLabel: legal.updatedLabel,
    ...(legalEntity ? { legalEntity } : {}),
    ...(jurisdiction ? { jurisdiction } : {}),
    documents: legal.documents.map((doc) =>
      defined({
        anchor: doc.id,
        title: doc.title,
        ...(doc.effective ? { effective: doc.effective } : {}),
        ...(doc.updated ? { updated: doc.updated } : {}),
        sections: doc.sections.map(legalSection),
      }),
    ),
  });
