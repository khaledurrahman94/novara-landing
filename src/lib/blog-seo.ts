/**
 * SEO for blog posts, shared by the post page and the build's page checks so both see the same meta.
 * Server only (uses the Zod schema); browser code imports src/lib/blog.ts instead.
 */
import { faqItems, imageAlt, postHref, type BlogImage, type BlogPost, type PostBlock } from './blog';
import { seoMetaSchema, type Media, type SeoMeta } from './schemas';

const MIME: Record<string, string> = { webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' };

/** A /public image in the shape Seo expects for `ogImage`. */
export function imageMedia(img: BlogImage): Media {
  const ext = img.src.split('.').pop()?.toLowerCase() ?? '';
  return {
    url: img.src,
    alternativeText: imageAlt(img),
    mime: MIME[ext] ?? 'image/jpeg',
    ...(img.width ? { width: img.width } : {}),
    ...(img.height ? { height: img.height } : {}),
  };
}

/** The post's displayed title: the SEO title when set (so the <title> tag and the H1 read the same), else the plain title. */
export const postDisplayTitle = (post: BlogPost): string => post.seoTitle ?? post.title;

/** `seo.meta` for a post: SEO title (or the H1), the excerpt as description, the feature image for sharing. */
export function postSeoMeta(post: BlogPost): SeoMeta {
  return seoMetaSchema.parse({
    metaTitle: postDisplayTitle(post),
    metaDescription: post.excerpt,
    ...(post.title.length <= 40 ? { breadcrumbLabel: post.title } : {}),
    ...(post.image ? { ogImage: imageMedia(post.image) } : {}),
    ...(post.keywords ? { keywords: post.keywords } : {}),
  });
}

/**
 * Marketing copy for the JSON-LD graph that is not the same as the page title, excerpt, or headings.
 * From the blog schema doc (docs.google.com/document/d/1r1uTV5j93MC9g9dXmflHoB8yWx5LrS61ak8ex-xo0vA).
 */
const schemaCopy: Record<string, { description: string; caption: string; sections: string[]; keywords: string[]; minutes: number }> = {
  'what-is-ai-in-recruitment': {
    description: 'Learn about AI in recruitment, including how it works, common applications, key benefits, limitations, and ways it improves the hiring process.',
    caption: 'AI in Recruitment',
    sections: ['AI in Recruitment', 'AI Recruitment Process', 'AI Recruitment Use Cases', 'AI Recruitment Tools', 'Benefits of AI in Recruitment', 'Risks and Challenges of AI in Recruitment', 'AI Hiring Laws and Compliance', 'Future of AI in Recruitment'],
    keywords: ['AI in recruitment', 'AI recruitment', 'artificial intelligence in recruitment', 'AI in talent acquisition'],
    minutes: 23,
  },
  'recruitment-funnel': {
    description: 'Learn the seven recruitment funnel stages, key hiring metrics, conversion rates and strategies to measure and improve your recruitment process.',
    caption: 'Build an Effective Recruitment Funnel for Better Hiring',
    sections: ['Recruitment Funnel', 'Recruitment Funnel Stages', 'Recruitment Funnel Metrics', 'Recruitment Funnel Effectiveness', 'Building a Recruitment Funnel', 'Improving the Recruitment Funnel', 'High-Volume Recruitment', 'AI and Recruitment Software'],
    keywords: ['recruitment funnel', 'hiring funnel', 'candidate funnel', 'recruitment funnel stages', 'recruitment funnel metrics', 'talent acquisition funnel'],
    minutes: 18,
  },
  'what-is-sourcing-in-recruitment': {
    description: 'Learn what recruitment sourcing is, its different types, processes and strategies, automation methods, key metrics and candidate data protection practices.',
    caption: 'What Is Sourcing in Recruitment',
    sections: ['What Does Sourcing Mean in Recruitment?', 'Difference Between Sourcing and Recruiting', 'Difference Between Sourcing and Screening', 'Types of Sourcing in Recruitment', 'The Sourcing Process in Recruitment', 'Building an Effective Sourcing Strategy', 'Automated Sourcing in Recruiting', 'Measuring Source Effectiveness', 'Candidate Data Protection', 'Frequently Asked Questions'],
    keywords: ['sourcing in recruitment', 'recruitment sourcing', 'candidate sourcing', 'talent sourcing', 'recruitment sourcing strategy', 'types of sourcing in recruitment', 'candidate sourcing process', 'automated sourcing', 'talent acquisition', 'sourcing metrics'],
    minutes: 14,
  },
};

/** JSON-LD nodes for a post, added to the page graph. Shape from the blog schema doc. */
export function postSchemas(post: BlogPost, blocks: readonly PostBlock[], site: URL | string): Record<string, unknown>[] {
  const origin = new URL(site).origin;
  const page = new URL(postHref(post.slug), site).href;
  const id = (hash: string) => `${page}#${hash}`;
  const copy = schemaCopy[post.slug];
  const headline = postDisplayTitle(post);
  const description = copy?.description ?? post.excerpt;
  const sections = copy?.sections ?? blocks.flatMap((b) => (b.type === 'heading' && (b.level ?? 2) === 2 ? [b.text] : []));
  const keywords = copy?.keywords ?? (post.keywords ? post.keywords.split(',').map((k) => k.trim()).filter(Boolean) : []);
  const minutes = copy?.minutes ?? post.readMinutes;
  const image = post.image ? new URL(post.image.src, site).href : undefined;
  const caption = copy?.caption ?? (post.image ? imageAlt(post.image) : undefined);
  const faq = faqItems(blocks);
  return [
    { '@type': 'WebSite', '@id': `${origin}/#website`, url: `${origin}/`, name: 'Novara', publisher: { '@id': `${origin}/#organization` } },
    { '@type': 'Organization', '@id': `${origin}/#organization`, name: 'Novara', url: `${origin}/` },
    {
      '@type': 'WebPage',
      '@id': id('webpage'),
      url: page,
      name: headline,
      isPartOf: { '@id': `${origin}/#website` },
      ...(image ? { primaryImageOfPage: { '@id': id('primaryimage') } } : {}),
      inLanguage: 'en',
    },
    ...(image ? [{ '@type': 'ImageObject', '@id': id('primaryimage'), url: image, ...(caption ? { caption } : {}) }] : []),
    {
      '@type': 'BlogPosting',
      '@id': id('article'),
      mainEntityOfPage: { '@id': id('webpage') },
      headline,
      description,
      ...(image ? { image: { '@id': id('primaryimage') } } : {}),
      datePublished: `${post.date}T00:00:00+00:00`,
      author: { '@type': post.author.name.endsWith('Team') ? 'Organization' : 'Person', name: post.author.name },
      publisher: { '@id': `${origin}/#organization` },
      timeRequired: `PT${minutes}M`,
      inLanguage: 'en',
      ...(sections.length > 0 ? { articleSection: sections } : {}),
      ...(keywords.length > 0 ? { keywords } : {}),
    },
    ...(faq.length > 0
      ? [{
          '@type': 'FAQPage',
          '@id': id('faq'),
          isPartOf: { '@id': id('webpage') },
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
        }]
      : []),
  ];
}
