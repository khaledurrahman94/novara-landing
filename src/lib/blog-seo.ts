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
  'customizable-recruitment-workflows': {
    description: 'Customizable recruitment workflows help businesses build a hiring process around the actual work. Learn how to customize, build, and automate recruitment workflows for different hiring needs.',
    caption: 'Customizable Recruitment Workflows',
    sections: ['What Are Customizable Recruitment Workflows?', "Why One Pipeline Breaks When You're Hiring for More Than One Kind of Role?", 'What You Should Be Able to Change in a Recruitment Workflow?', 'How Do Customizable Recruitment Workflows Improve Your Hiring Process?', 'How to Build Recruitment Workflows for Different Hiring Needs?', 'When Customizable Recruitment Workflows Go Too Far?', 'How Can You Automate Recruitment Tasks to Save Time?', 'How Does Recruitment Automation Improve Hiring Results?', 'How to Evaluate Recruitment Platforms for Workflow Automation?', 'Essential Integrations for Recruitment Workflow Automation', 'Build a More Flexible and Efficient Recruitment Process', 'Frequently Asked Questions'],
    keywords: ['customizable recruitment workflows', 'recruitment workflows', 'customizable hiring workflows', 'recruitment workflow automation', 'recruitment automation', 'recruitment process', 'ATS workflow customization', 'hiring workflow', 'recruitment workflow management', 'recruitment platform', 'automated recruitment tasks', 'recruitment workflow integrations'],
    minutes: 16,
  },
  'ai-recruiting-trends': {
    description: 'Explore the top AI recruiting trends for 2026, including agentic AI, generative AI, skills-based hiring, interview intelligence, predictive analytics, AI governance and the changing role of human recruiters.',
    caption: 'AI recruiting trends every recruiter should know',
    sections: ['What Are the Top AI Recruiting Trends?', 'Agentic AI Automating End-to-End Recruiting Workflows', 'Generative AI for Job Descriptions and Outreach', 'Skills Based Hiring Powered by AI Skills Taxonomy', 'AI Interview Intelligence and Adaptive Screening', 'Predictive Analytics for Quality of Hire and Retention', 'Talent Intelligence Platforms Replacing Point Solutions', 'Talent Intelligence Platforms Are Replacing Fragmented Tools', 'AI Governance, Bias Audits & Compliance Mandates', 'The Human Recruiter Renaissance', 'Why the Candidate Trust Gap Could Be Your Biggest AI Recruiting Risk?', 'Summing Up'],
    keywords: ['AI recruiting trends', 'AI recruitment trends 2026', 'AI in recruitment', 'agentic AI in recruitment', 'generative AI recruiting', 'AI powered skills based hiring', 'AI interview intelligence', 'predictive talent analytics', 'talent intelligence platforms', 'AI recruitment automation', 'AI recruitment governance', 'AI hiring bias', 'candidate trust', 'AI recruiting software', 'future of recruitment'],
    minutes: 12,
  },
  'applicant-tracking-system': {
    description: 'An applicant tracking system (ATS) helps recruiters and employers collect applications, manage candidate information and organise the hiring process. Learn how ATS software works, its benefits, limitations, features and how to choose the right system.',
    caption: 'Understanding an applicant tracking system',
    sections: ['What Is an Applicant Tracking System?', 'Why Companies Started Using ATS Software?', 'How Does an Applicant Tracking System Work?', 'Does an ATS Automatically Reject Resumes?', 'Who Uses an Applicant Tracking System?', 'What Are the Benefits of an Applicant Tracking System (ATS)?', 'What Are the Limitations and Risks of an ATS?', 'What Are Application Tracking System Audits?', 'What Are the Features Every ATS Software Must Have?', 'How to Choose an Applicant Tracking System?', 'The Future of Applicant Tracking Systems', 'Frequently Asked Questions'],
    keywords: ['Applicant Tracking System', 'ATS', 'Applicant Tracking Software', 'ATS software', 'Application Tracking System', 'ATS Audit', 'ATS Features', 'Applicant Tracking System Benefits', 'Applicant Tracking System Software'],
    minutes: 14,
  },
  'automated-resume-screening': {
    description: 'Learn how automated resume screening works, including resume parsing, AI-powered candidate matching, scoring, benefits, limitations, compliance requirements and how to choose resume screening software.',
    caption: 'Understanding automated resume screening',
    sections: ['What Is Resume Screening?', 'How Automated Resume Screening Works?', 'Keyword Screening vs. AI Resume Screening: What Actually Differs?', 'What Are the Types of Automated Resume Screening?', 'How to Set Up Effective Resume Screening Criteria?', 'What Are the Benefits of Automated Resume Screening?', 'Where Automated Resume Screening Goes Wrong?', 'What Are the Compliance Requirements for Resume Screening?', 'How to Choose Automated Resume Screening Software?', 'Conclusion', 'Frequently Asked Questions'],
    keywords: ['Automated Resume Screening', 'AI Resume Screening', 'Resume Screening Software', 'Automated CV Screening', 'AI-Powered Resume Screening', 'Resume Screening Process', 'Resume Parsing', 'Candidate Screening', 'Applicant Tracking System', 'ATS Resume Screening', 'Resume Screening Criteria', 'AI Recruitment Software'],
    minutes: 12,
  },
  'recruitment-marketing': {
    description: 'Learn what recruitment marketing is, how the recruitment marketing funnel works, proven strategies to attract talent, marketing automation workflows, and how to measure recruitment marketing performance and ROI.',
    caption: 'Recruitment marketing funnel, strategy and ROI',
    sections: ['What Is Recruitment Marketing?', 'Recruitment Marketing vs. Traditional Recruiting vs. Employer Branding', 'Why Is Recruitment Marketing Important?', 'How Does the Recruitment Marketing Funnel Work?', 'How to Attract Talent With Recruitment Marketing?', 'How to Build a Recruitment Marketing Strategy?', 'How to Build a Marketing Automation Workflow?', 'How to Improve Recruitment Marketing Performance and ROI?', 'The Future of Recruitment Marketing', 'Summing Up', 'Frequently Asked Questions'],
    keywords: ['Recruitment Marketing', 'Recruitment Marketing Strategy', 'Recruitment Marketing Funnel', 'Recruitment Marketing Automation', 'Recruitment Marketing Campaigns', 'Recruitment Marketing ROI', 'Talent Acquisition', 'Employer Branding', 'Candidate Engagement', 'Talent Pipeline', 'Candidate Experience', 'Recruitment Marketing Tools'],
    minutes: 11,
  },
  'recruitment-strategies': {
    description: 'Learn practical recruitment strategies to attract qualified applicants, improve candidate quality, manage application volume and make better hiring decisions. Explore recruitment methods, successful hiring strategies, high-volume recruiting, AI in recruitment and key recruitment metrics.',
    caption: 'Recruitment strategies to attract and hire top talent',
    sections: ['What Is a Recruitment Strategy?', 'What Are the Different Recruitment Strategies?', 'What Makes a Recruiting Strategy Successful?', 'How to Build a Recruitment Strategy Step by Step?', 'What Are the High-Volume Recruiting Strategies?', 'How Can AI Improve Your Recruitment Strategy, and Where Should Humans Decide?', 'How to Measure Recruitment Strategy Success?', 'Turning Your Recruitment Strategy into a Repeatable Hiring System'],
    keywords: ['Recruitment Strategies', 'Recruitment Strategy', 'Recruiting Strategies', 'Talent Acquisition Strategy', 'Effective Recruitment Strategies', 'Hiring Strategies', 'Recruitment Methods', 'Candidate Sourcing', 'Employee Referrals', 'Employer Branding', 'High-Volume Recruiting', 'AI in Recruitment', 'Recruitment Automation', 'Recruitment Process', 'Recruitment Metrics', 'Candidate Experience', 'Talent Acquisition', 'Recruitment Software'],
    minutes: 10,
  },
};

/** JSON-LD nodes for a post. The post page passes these as its whole graph, so nodes that are not in the marketing doc are not added. */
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
