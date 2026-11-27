import { BLOG_CATEGORIES } from '../lib/blog';

/** Blog hub copy. Layout per "Novara pages layout blog page reference" (docx) and the Claude Design canvas. */

export const blog = {
  seo: {
    title: 'Novara Blog: Recruitment Tips, Ideas and Insights',
    description:
      'Explore the Novara blog for AI hiring tips, ideas and insights. Learn how to screen faster, interview fairly and shortlist the right candidates with confidence.',
  },
  hero: {
    eyebrow: 'Novara blog',
    title: 'Recruitment Resources to Improve Your Hiring',
    line: 'Explore practical recruitment guides, expert insights, and proven strategies to streamline your hiring process and make better talent acquisition decisions.',
    form: {
      label: 'Work email',
      placeholder: 'Enter your work email',
      submit: 'Subscribe',
      success: 'Thanks. You are on the list.',
      fallback: 'Subscriptions open soon. Please check back.',
    },
    note: 'We care about your data. Read our',
    privacy: { label: 'privacy policy', href: '/terms-policies' },
    shotCaption: 'Novara dashboard: open jobs, things to do, the jobs overview chart and recent activity.',
  },
  index: {
    title: 'Resources and Insights',
    line: 'Tips, ideas and insights to help you hire smarter with AI.',
    search: 'Search articles',
    sortLabel: 'Sort articles',
    sort: { latest: 'Latest', popular: 'Most read' },
    categoriesLabel: 'Blog categories',
    all: 'All categories',
    tagsLabel: 'Popular tags',
    tags: ['skills-based hiring', 'ATS', 'job description', 'interview rubric', 'time to hire', 'bias'],
    subscribe: { title: 'One email, every new article', line: 'No spam. Unsubscribe anytime.', cta: 'Subscribe', href: '#blog-subscribe-email' },
    featured: 'Featured',
    readMore: 'Read article',
    latest: 'Latest articles',
    popular: 'Most read articles',
    empty: { title: 'No articles match that search', line: 'Try another word or pick a different category.', reset: 'Clear filters' },
    pagination: { label: 'Pagination', previous: 'Previous', next: 'Next', page: 'Page' },
    pageSize: 6,
  },
  /** Single post (/blog/[slug]). Layout per "Novara pages layout single blog post" (docx). */
  post: {
    crumbs: { home: 'Home', blog: 'Blog' },
    meta: { writtenBy: 'Written by', published: 'Published on', updated: 'Updated on', readTime: 'Time to read', minutes: 'min' },
    share: { label: 'Share', linkedin: 'Share on LinkedIn', x: 'Share on X', facebook: 'Share on Facebook', copy: 'Copy link', copied: 'Copied' },
    toc: 'Table of contents',
    note: 'Note',
    faq: 'Frequently asked questions',
    tableHint: 'Swipe the table to see all columns →',
    cta: {
      title: 'Hiring Trends You Can Act On',
      line: 'Explore key data and practical insights to improve your next hiring decision.',
      form: { label: 'Work email', placeholder: 'Enter your email', submit: 'Get started', success: 'Thanks. The report is on its way.', fallback: 'The report opens soon. Please check back.' },
    },
    related: { title: 'Explore More Hiring Insights', line: 'Smarter ways to screen, interview and shortlist talent.', previous: 'Previous posts', next: 'Next posts', slide: 'Go to slide' },
    pending: 'The full article is on its way. Subscribe to get it when it is published.',
  },
  /** The fixed category list lives in src/lib/blog.ts so posts are type-checked against it. */
  categories: BLOG_CATEGORIES,
  close: {
    badge: 'Hire with evidence, not guesswork',
    title: 'Ready to Make Hiring Smarter?',
    line: 'See how Novara screens, interviews and ranks candidates for your next open role.',
    cta: { label: 'Hire the best team', href: '/contact' },
    /** Decorative product chips around the heading (hidden on phones). */
    chips: [
      { text: 'Interview scheduled · Tue 10:30', tone: 'warning' },
      { text: 'Offer accepted', tone: 'success' },
      { text: '1,200 resumes screened', tone: 'blue' },
    ],
    score: { value: '92', label: 'Job Fit Score', name: 'Amara Okafor' },
  },
} as const;
