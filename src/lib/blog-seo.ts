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

/** JSON-LD for a post: BlogPosting, plus FAQPage when the body has FAQ blocks. */
export function postSchemas(post: BlogPost, blocks: readonly PostBlock[], site: URL | string): Record<string, unknown>[] {
  const url = new URL(postHref(post.slug), site).href;
  const faq = faqItems(blocks);
  return [
    {
      '@type': 'BlogPosting',
      headline: postDisplayTitle(post),
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      author: { '@type': post.author.name.endsWith('Team') ? 'Organization' : 'Person', name: post.author.name },
      articleSection: post.category,
      mainEntityOfPage: url,
      ...(post.image ? { image: new URL(post.image.src, url).href } : {}),
    },
    ...(faq.length > 0
      ? [{
          '@type': 'FAQPage',
          mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
        }]
      : []),
  ];
}
