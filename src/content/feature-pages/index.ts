import type { FeaturePageContent } from './types';
import { aiInterviewAndEvaluation } from './ai-interview-and-evaluation';
import { aiResumeScreening } from './ai-resume-screening';
import { antiCheatMonitoring } from './anti-cheat-monitoring';
import { candidateExperience } from './candidate-experience';
import { careerPageAndBranding } from './career-page-and-branding';
import { interviewDashboard } from './interview-dashboard';
import { jobCreationAndManagement } from './job-creation-and-management';
import { pipelineAndCandidateManagement } from './pipeline-and-candidate-management';
import { teamSecurityAndPlatform } from './team-security-and-platform';

export type { FeaturePageContent } from './types';

export const featurePages: Partial<Record<string, FeaturePageContent>> = {
  'job-management-software': jobCreationAndManagement,
  'ai-resume-screening-software': aiResumeScreening,
  'ai-interview-platform': aiInterviewAndEvaluation,
  'anti-cheat-monitoring': antiCheatMonitoring,
  'interview-scheduling-software': interviewDashboard,
  'recruitment-pipeline-management-software': pipelineAndCandidateManagement,
  'candidate-experience-software': candidateExperience,
  'career-page-builder': careerPageAndBranding,
  'secure-recruitment-platform': teamSecurityAndPlatform,
};
