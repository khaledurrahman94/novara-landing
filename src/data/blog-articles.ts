import type { PostBlock } from '../lib/blog';
import { retainedRecruitment } from './articles/retained-recruitment';
import { recruitmentStrategies } from './articles/recruitment-strategies';
import { recruitmentMarketing } from './articles/recruitment-marketing';
import { applicantTrackingSystem } from './articles/applicant-tracking-system';
import { automatedResumeScreening } from './articles/automated-resume-screening';
import { aiRecruitingTrends } from './articles/ai-recruiting-trends';
import { customizableRecruitmentWorkflows } from './articles/customizable-recruitment-workflows';
import { recruitmentFunnel } from './articles/recruitment-funnel';
import { whatIsAiInRecruitment } from './articles/what-is-ai-in-recruitment';
import { whatIsSourcingInRecruitment } from './articles/what-is-sourcing-in-recruitment';

/**
 * PENDING CMS: article bodies keyed by post slug, one file per article in ./articles. In Strapi these become the
 * post's rich-text/blocks field; the block shapes are documented in src/lib/blog.ts (`PostBlock`).
 * Adding an article: create ./articles/<slug>.ts exporting PostBlock[], register it here, add the post to
 * blog-posts.ts. See docs/implementation/blog-content.md.
 */
export const blogArticles: Record<string, PostBlock[]> = {
  'retained-recruitment': retainedRecruitment,
  'recruitment-strategies': recruitmentStrategies,
  'recruitment-marketing': recruitmentMarketing,
  'automated-resume-screening': automatedResumeScreening,
  'applicant-tracking-system': applicantTrackingSystem,
  'ai-recruiting-trends': aiRecruitingTrends,
  'customizable-recruitment-workflows': customizableRecruitmentWorkflows,
  'what-is-sourcing-in-recruitment': whatIsSourcingInRecruitment,
  'recruitment-funnel': recruitmentFunnel,
  'what-is-ai-in-recruitment': whatIsAiInRecruitment,
};
