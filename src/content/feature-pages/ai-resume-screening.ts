import type { FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('ai-resume-screening', name, alt, width, height);
const explore = '#how-it-works';
const keyElements = 'The Key Elements Novara Highlights:';

export const aiResumeScreening: FeaturePageContent = {
  seo: {
    title: 'AI Resume Screening Software | Novara',
    description:
      'Parse resumes automatically, match candidates against job requirements and rank every applicant with explainable AI Job Fit Scores in Novara.',
  },
  hero: {
    title: 'AI Resume Screening Software to Identify Best-Fit Candidates',
    text: 'Novara is an AI resume screening software that reads resumes and portfolios and uses AI resume matching to match candidates with job requirements. Its automated resume screening produces match and fit scores, so recruiters review a ranked shortlist instead of every application and make final decisions.',
    ctas: [
      { label: 'Book Demo', href: DEMO_HREF },
      { label: 'Explore Features', href: '#resume-parsing', variant: 'secondary' },
    ],
    visual: img('talent-management', 'Novara Talent Management dashboard with resumes uploaded, successfully parsed, most popular skills and a talent overview table', 1600, 510),
  },
  groups: [
    {
      id: 'resume-parsing',
      rows: [
        {
          title: 'Extract Candidate Information with AI Resume Parsing',
          text: 'AI resume parsing in Novara helps you extract candidate details such as skills, experience, education, and more from resumes and organizes them into structured data for every candidate profile. The resume parser helps recruiters extract candidate information from supported file formats without manually entering every detail. So, the hiring team can easily see applications and compare them in the resume screening software.',
          ctas: demoAndExplore(explore),
          side: 'left',
          visual: img('resume-parsing', 'Resume upload, AI resume parsing and information extraction producing a structured candidate profile saved to the ATS talent pool', 1600, 1001),
        },
      ],
    },
    {
      id: 'job-matching',
      rows: [
        {
          title: 'Match Candidate Resumes with Job Requirements Using AI',
          text: "AI resume matching involves matching a candidate's resume to the job requirements in the job description. Novara uses semantic matching instead of basic keyword matching to identify related skills and experience, even when candidates use different terms. The final job match score helps recruiters identify relevant applicants while keeping shortlisting decisions in recruiters hands.",
          pointsTitle: keyElements,
          points: ['Requirement-based matching', 'Resume and portfolio analysis', 'Job Match Score', 'Required vs preferred qualifications'],
          ctas: demoAndExplore(explore),
          side: 'right',
          visual: img('job-match', 'A candidate resume matched against Senior Data Analyst job requirements, with matched and missing skills and an 86% AI match score', 1600, 1001),
        },
      ],
    },
    {
      id: 'job-fit-scores',
      rows: [
        {
          title: 'Evaluate Candidate Suitability with AI Job Fit Scores',
          text: 'The AI job fit score uses skills, experience, qualifications and portfolio evidence to assess the suitability of candidates to jobs. Its score breakdown highlights which criteria a candidate meets and where gaps remain. Recruiters use these insights for resume ranking and shortlisting during AI candidate screening.',
          pointsTitle: keyElements,
          points: ['Overall Job Fit Score', 'Matching criteria', 'Missing criteria'],
          side: 'left',
          visual: img('job-fit-score', 'Auto scheduling by Job Fit Score: a 50% threshold sends AI interview invitations automatically, lower scores join manual review', 1105, 445),
        },
      ],
    },
    {
      id: 'candidate-review',
      rows: [
        {
          title: 'Review Candidate Resumes, Scores, and Applications in One Place',
          text: "Access candidate resumes, portfolios, screening scores, and applications from one dashboard. Novara's Applicant Tracking System integrates AI candidate screening insights into a single view for convenient candidate review. The hiring funnel feature created during job creation and management can be used to monitor applicants across the hiring process.",
          pointsTitle: keyElements,
          points: ['Ranked candidate list', 'Resume and portfolio view', 'Application status', 'Shortlist and decide'],
          ctas: demoAndExplore(explore),
          side: 'right',
          visual: img('candidate-review', 'Candidate list ranked by AI score beside the selected candidate’s resume, AI score breakdown and application status', 1600, 1001),
        },
      ],
    },
  ],
  how: {
    title: 'How Novara AI Resume Screening Works?',
    intro:
      'From application submission to candidate evaluation, Novara connects resume parsing, job matching, and AI scoring in one resume screening process. Every step aids recruiters to evaluate candidates faster. Final review, short listing and hiring is done by the hiring team.',
    steps: [
      { title: 'Candidate Upload Resume', text: 'Candidates submit their resumes with job applications. They can also include portfolios to showcase relevant work.' },
      { title: 'AI Parses the Resume', text: 'AI resume parsing will identify skills, experience, and education, and provide it in a structured candidate profile.' },
      { title: 'AI Matches Job Requirements', text: "AI matches each applicant's skills with the job specifications and creates a Job Match Score." },
      { title: 'AI Generates a Job Fit Score', text: 'The Job Fit Score shows the matching and mis-matching criteria that allows recruiters to rank candidates for further evaluation.' },
      { title: 'Recruiter Reviews and Decides', text: 'Finally, recruiter review determines who moves forward. They evaluate candidate profiles, scores, and supporting evidence to shortlist suitable candidates for the next hiring stage.' },
    ],
  },
  why: {
    title: 'Why Should You Use Novara for AI Resume Screening?',
    text: "Large applicant pools make manual screening difficult. Novara's AI resume screening helps recruiters to compare candidates against job requirements and focus their attention on the most relevant applications.",
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'scale', title: 'Consistent Evaluation', text: 'Apply the same job-related criteria to every applicant for consistent screening, even during high-volume hiring.' },
      { icon: 'zap', title: 'Faster Shortlisting', text: 'AI automated resume screening reduces manual review and helps recruiters identify suitable candidates.' },
      { icon: 'target', title: 'Resume and Portfolio Matching', text: 'Compare and contrast relevant skills, experience, qualifications and portfolio evidence to get a complete picture of each candidate.' },
      { icon: 'eye', title: 'Transparent Scores', text: 'See matching and missing criteria in the Job Fit Score breakdown to understand what influenced each evaluation.' },
      { icon: 'users', title: 'Recruiter Stays in Control', text: 'AI-powered candidate scoring supports human oversight. Recruiters review the results and make the final shortlisting decisions.' },
      { icon: 'layers', title: 'Works with Your Hiring Flow', text: "Connect screening results to the hiring funnel created in Novara's application tracking system. Keep candidate evaluations and recruitment stages together." },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions About AI Resume Screening Software',
    items: [
      { q: 'What is AI resume screening software?', a: "AI resume screening software analyzes resumes and portfolios, comparing candidates' skills and experience with job requirements. It generates job match and job fit scores to help recruiters prioritize applications instead of manually screening every resume." },
      { q: 'Can AI resume screening replace recruiters?', a: 'No, automated resume screening can analyze qualifications, rank applicants, and support shortlisting. Recruiters still review the results, verify candidate information, and make the final hiring decisions.' },
      { q: 'Is AI resume screening biased?', a: 'AI resume screening can produce biased results if the data or evaluation criteria contain bias. Using job-related evaluation criteria and maintaining human oversight can reduce the risk of biased decisions.' },
      { q: 'What is a red flag on a resume?', a: 'A resume red flag is the information that needs verification, such as inconsistent employment dates, unsupported qualifications, or conflicting work experience. Employment gaps and career changes are not necessarily red flags. Recruiters should verify concerns before rejecting an applicant.' },
    ],
  },
  close: {
    title: 'Find Best-Fit Candidates with Novara AI Resume Screening',
    text: 'Spend less time reviewing every application. See how Novara uses AI resume matching and Job Fit Scores to help your hiring team identify qualified candidates for shortlisting.',
    cta: { label: 'Book Demo', href: DEMO_HREF },
  },
};
