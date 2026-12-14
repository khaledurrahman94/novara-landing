/**
 * Maps src/content/home.ts onto the home single type.
 * docs/implementation/05a-home-fields.md is the field table. Code-owned keys are not copied.
 */
type Copy = typeof import('../../src/content/home').home;

const anchorLabel = (copy: Copy, href: string): string => {
  const hit = copy.nav.anchors.find((a) => a.href === href);
  if (!hit) throw new Error(`copy.nav.anchors has no entry for ${href}`);
  return hit.label;
};

const tileKeys = ['dashboard', 'jobs', 'candidate', 'pipeline', 'scheduling', 'interviews', 'career', 'analytics'] as const;

export const homePayload = (copy: Copy) => ({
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
