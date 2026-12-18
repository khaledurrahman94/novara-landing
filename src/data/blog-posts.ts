import { readingMinutes, type BlogPost } from '../lib/blog';
import { blogArticles } from './blog-articles';

/**
 * PENDING CMS: placeholder posts until the Strapi blog collection exists. The shape matches `BlogPost`
 * (src/lib/blog.ts), so moving to Strapi only changes where this array comes from.
 */
const team = {
  novara: { name: 'Novara Team', initials: 'NT' },
};

/** A post as written here: `readMinutes` only for posts without a body (it is computed from the body otherwise). */
type PostSeed = Omit<BlogPost, 'readMinutes' | 'body'> & { readMinutes?: number };

const posts: PostSeed[] = [
  {
    slug: 'retained-recruitment',
    title: 'Retained Recruitment: How It Works, Benefits and Cost',
    keywords: 'retained recruitment',
    excerpt: 'Learn how retained recruitment works, what agencies charge, and when to choose it over contingency hiring.',
    category: 'Hiring strategy', author: team.novara, date: '2026-12-18',
    image: { src: '/blog/retained-recruitment/retained-recruitment-how-it-works-benefits-and-cost.webp', alt: 'Retained recruitment how it works, benefits and cost: a candidate search card with a +38% quality hires badge and a role filled check', width: 1920, height: 1080 },
    cover: { icon: 'briefcase', label: 'Typical fee', value: '25–35%' }, tags: ['retained recruitment', 'executive search'],
  },
  {
    slug: 'recruitment-strategies',
    title: 'Recruitment Strategies to Attract and Hire Top Talent',
    keywords: 'recruitment strategies',
    excerpt: 'Learn practical recruitment strategies to attract qualified applicants, improve candidate quality, and make better hiring decisions.',
    category: 'Hiring strategy', author: team.novara, date: '2026-12-17',
    image: { src: '/blog/recruitment-strategies/recruitment-strategies-to-attract-and-hire-top-talent.webp', alt: 'Recruitment strategies to attract and hire top talent: a 98% match candidate profile marked shortlisted, beside a strategies card', width: 1920, height: 1080 },
    cover: { icon: 'briefcase', label: 'Strategy parts', value: '6' }, tags: ['recruitment strategy', 'hiring plan'],
  },
  {
    slug: 'recruitment-marketing',
    title: 'Recruitment Marketing: Funnel, Strategy and ROI',
    keywords: 'recruitment marketing',
    excerpt: 'Learn how recruitment marketing attracts candidates before they apply, how the funnel works, and how to measure ROI.',
    category: 'Hiring strategy', author: team.novara, date: '2026-12-14',
    image: { src: '/blog/recruitment-marketing/recruitment-marketing-funnel-strategy-and-roi.webp', alt: 'Recruitment marketing funnel, strategy and ROI: a channel strategy card, a megaphone, 12.4k reach, 56 candidates, and a 3.4x recruitment ROI', width: 1920, height: 1080 },
    cover: { icon: 'target', label: 'Funnel stages', value: '5' }, tags: ['recruitment marketing', 'employer brand'],
  },
  {
    slug: 'automated-resume-screening',
    title: 'Automated Resume Screening: A Complete Guide [2026]',
    keywords: 'automated resume screening',
    excerpt: 'Learn how automated resume screening parses and ranks applications, where keyword and AI matching differ, and what still needs a person.',
    category: 'Resume screening', author: team.novara, date: '2026-12-12',
    image: { src: '/blog/automated-resume-screening/understanding-automated-resume-screening.webp', alt: 'Understanding automated resume screening: a Senior QA Engineer resume parsed in 2 seconds, checked against job requirements, with a 92% AI match and marked auto-shortlisted', width: 1920, height: 1080 },
    cover: { icon: 'filter', label: 'Match score', value: '0–100' }, tags: ['resume screening', 'ai screening'],
  },
  {
    slug: 'applicant-tracking-system',
    title: 'Applicant Tracking System: How It Works and Key Benefits',
    keywords: 'applicant tracking system',
    excerpt: 'Learn how an applicant tracking system (ATS) helps businesses manage job applications, screen candidates, organise hiring workflows and improve recruitment efficiency.',
    category: 'HR operations', author: team.novara, date: '2026-12-09',
    image: { src: '/blog/applicant-tracking-system/applicant-tracking-system.webp', alt: 'Understanding an application tracking system: a Senior QA Engineer candidate card with a 92% AI match, marked moved to interview', width: 1920, height: 1080 },
    cover: { icon: 'kanban', label: 'Hiring stages', value: '7' }, tags: ['applicant tracking system', 'hiring software'],
  },
  {
    slug: 'ai-recruiting-trends',
    title: 'AI Recruiting Trends Every Recruiter Should Know [2026]',
    keywords: 'AI recruiting trends',
    excerpt: 'Learn the 2026 AI recruiting trends, from agentic workflows and skills-based hiring to bias audits, and how to protect candidate trust.',
    category: 'AI in recruiting', author: team.novara, date: '2026-12-08',
    image: { src: '/blog/ai-recruiting-trends/ai-recruiting-trends-every-recruiter-should-know.webp', alt: 'AI recruiting trends every recruiter should know: a recruiter at a laptop beside hiring efficiency growth and key recruiting trend icons', width: 1920, height: 1080 },
    cover: { icon: 'chart', label: 'Plan agentic AI', value: '82%' }, tags: ['ai recruiting', 'talent trends'],
  },
  {
    slug: 'customizable-recruitment-workflows',
    title: 'Customizable Recruitment Workflows Guide 2026',
    keywords: 'customizable recruitment workflows',
    excerpt: 'Learn how to tailor recruitment workflows by role, automate routine hiring tasks, and tell real customization from a renamed pipeline.',
    category: 'Hiring strategy', author: team.novara, date: '2026-12-07',
    image: { src: '/blog/customizable-recruitment-workflows/customizable-recruitment-workflows.webp', alt: 'Customizable recruitment workflows: a hiring workflow with stages for AI interview, resume screening, technical interview, and offered or rejected', width: 1920, height: 1080 },
    cover: { icon: 'kanban', label: 'Stages per role', value: '3 to 8' }, tags: ['recruitment workflow', 'hiring automation'],
  },
  {
    slug: 'what-is-sourcing-in-recruitment',
    title: 'What Is Sourcing in Recruitment? Process, Types & Strategy',
    keywords: 'sourcing in recruitment',
    excerpt: 'Learn what sourcing in recruitment means, the types and five-step process, and how to measure which channels produce hires.',
    category: 'Hiring strategy', author: team.novara, date: '2026-12-04',
    image: { src: '/blog/what-is-sourcing-in-recruitment/what-is-sourcing-in-recruitment.webp', alt: 'What is sourcing in recruitment: a search for a Senior React Developer showing a 92% match candidate', width: 1920, height: 1080 },
    cover: { icon: 'search', label: 'Outbound share', value: '35%' }, tags: ['sourcing', 'talent pipeline'],
  },
  {
    slug: 'recruitment-funnel',
    title: 'Recruitment Funnel: Stages & Metrics Explained',
    keywords: 'recruitment funnel',
    excerpt: 'Learn the seven recruitment funnel stages, the metrics and formulas to track at each one, and how to find and fix the stage where candidates drop out.',
    category: 'Hiring strategy', author: team.novara, date: '2026-12-03',
    image: { src: '/blog/recruitment-funnel/build-an-effective-recruitment-funnel-for-better-hiring.webp', alt: 'Build an effective recruitment funnel for better hiring', width: 1920, height: 1080 },
    cover: { icon: 'filter', label: 'Applicants per hire', value: '40' }, tags: ['recruitment funnel', 'hiring metrics'],
  },
  {
    slug: 'what-is-ai-in-recruitment',
    title: 'What Is AI in Recruitment?',
    seoTitle: 'AI in Recruitment: How It Works, Uses, Benefits & Risk 2026',
    keywords: 'AI in Recruitment',
    excerpt: 'Learn about AI in recruitment, including how it works, common applications, key benefits, limitations, and ways it improves the hiring process.',
    category: 'AI in recruiting', author: team.novara, date: '2026-11-27',
    image: { src: '/blog/what-is-ai-in-recruitment/ai-in-recruitment.webp', width: 1920, height: 1080 },
    cover: { icon: 'sparkles', label: 'Top candidate', value: '98% match' }, tags: ['ai interview', 'resume screening'],
  },
];

/** Posts with their article body attached (when one exists) and the read time computed from it. */
const allPosts: BlogPost[] = posts.map((p) => {
  const body = blogArticles[p.slug];
  return body ? { ...p, body, readMinutes: readingMinutes(body) } : { ...p, readMinutes: p.readMinutes ?? 1 };
});

/** Unpublished posts (`live: false`) stay on the dev server and are omitted from the production build. */
export const blogPosts: BlogPost[] = allPosts.filter((p) => p.live !== false || import.meta.env.DEV);
