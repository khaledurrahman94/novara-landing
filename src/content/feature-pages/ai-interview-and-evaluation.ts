import type { Cta, FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number, ext: 'webp' | 'png' = 'webp') =>
  featureShot('ai-interview-platform', name, alt, width, height, ext);
const explore = '#why-novara';
const rowCtas: Cta[] = demoAndExplore(explore);

export const aiInterviewAndEvaluation: FeaturePageContent = {
  seo: {
    title: 'AI Interview Platform for Candidate Assessment | Novara',
    keyword: 'AI Interview Platform',
    description:
      'Streamline your hiring process with an AI interview platform. Automate candidate interviews, evaluate responses and make faster, data-driven hiring decisions.',
  },
  hero: {
    title: 'AI Interview Platform for Automated Candidate Evaluation and Scoring',
    text: "Novara is an AI interview platform specifically designed for recruiters and hiring teams. It performs structured interviews and provides uniform assessment of candidates. Novara's AI interview scoring offers evidence for each score, ensuring recruiters are in control of the hiring process.",
    points: ['Job-specific candidate interviews', 'Rubric-based AI interview scoring', 'Evaluation reports with interview recordings'],
    ctas: [
      { label: 'Book a Demo', href: DEMO_HREF },
      { label: 'Explore Platform Features', href: '#interview-workflow', variant: 'secondary' },
    ],
    visual: img('ai-interview-software', 'AI Interview Software with Automated Evaluation and Scoring', 767, 634, 'png'),
  },
  flow: {
    id: 'interview-workflow',
    title: 'From AI Interview Questions to Candidate Evaluation Reports',
    intro:
      'Novara schedules structured candidate interviews, assesses responses to a rubric, and provides scores and evaluation reports. Hiring teams can create interviews, generate job-specific questions, invite candidates, evaluate responses, review scores and recordings, and access evaluation reports in one central platform.',
    items: [
      { icon: 'file-plus', title: 'Create Interviews', text: 'Set up formal interviews based on the job requirements and evaluation criteria.' },
      { icon: 'sparkles', title: 'Generate Questions', text: 'Generate AI interview questions that align with the skill set and experience for the position.' },
      { icon: 'send', title: 'Invite Candidates', text: 'Send out invitations to candidates so they can take the interview online.' },
      { icon: 'chart', title: 'Evaluate Responses', text: 'The AI interviewer evaluates candidate responses against a defined scoring rubric.' },
      { icon: 'video', title: 'Review Scores and Recordings', text: 'Check AI interview scores and recordings to gain insight into how candidates performed.' },
      { icon: 'file-chart', title: 'Get Evaluation Reports', text: 'Access an AI interview evaluation report to compare candidates and make informed shortlisting decisions.' },
    ],
  },
  groups: [
    {
      id: 'create-interviews',
      rows: [
        {
          title: "Create Job-Specific AI Interviews in One Platform",
          text: "Create structured interviews by defining job requirements, skills, interview format and duration. Every candidate for the same role answers the same questions and is assessed against the same criteria. Save interview templates for recurring or high-volume hiring. Manage jobs, [resume screening](/features/ai-resume-screening-software/), interviews and candidate evaluations within one AI interview platform.",
          points: ["Role-specific interview", "Consistent interview structure", "All in one for AI interviews"],
          ctas: rowCtas,
          side: 'left',
          visual: img('create-job-specific-ai-interviews', 'Create Job-Specific AI Interviews in One Platform', 577, 433, 'png'),
        },
      ],
    },
    {
      id: 'interview-questions',
      rows: [
        {
          title: "Generate Interview Questions with AI or Add Your Own",
          text: "Generate role-based AI interview questions including behavioural and skills-based questions based on the job description, required skills and seniority level. Recruiters can view, edit, rearrange or delete questions and add their own.",
          points: ["Generate interview questions directly from the job description", "Edit AI-generated questions or write your own", "Align interview questions with evaluation criteria"],
          ctas: rowCtas,
          side: 'right',
          visual: img('interview-questions', 'AI question builder generating role-specific interview questions from the job description, with question categories and settings', 575, 431, 'png'),
        },
      ],
    },
    {
      id: 'invite-candidates',
      rows: [
        {
          title: "Invite Candidates to Complete AI-Powered Interviews",
          text: "Send out interview links to selected candidates in the hiring pipeline. They can take the asynchronous video interview, anytime they are convenient, regardless of their time zone.",
          points: ["Send interview invitations in a few clicks", "Let candidates complete interviews on their own time", "Track invitation status and interview completion"],
          ctas: rowCtas,
          side: 'left',
          visual: img('interview-schedule', 'Invite candidates to complete an AI-powered interview', 577, 433, 'png'),
        },
      ],
    },
    {
      id: 'evaluation-rubrics',
      rows: [
        {
          title: "Evaluate Candidate Interview Responses with AI-Powered Rubrics",
          text: "Novara evaluates candidate interview responses against scoring criteria tied to job-specific skills and competencies. Recruiters can define their own rubrics or edit AI-suggested criteria. Each AI interview score comes with supporting evidence.",
          points: ["Evaluation rubrics tied to job-specific skills", "Consistent scoring criteria for every candidate", "Supporting evidence behind each interview score"],
          ctas: rowCtas,
          side: 'right',
          visual: img('evaluation-rubrics', 'Evaluate Candidate Interview Responses with AI-Powered Rubrics', 579, 435, 'png'),
        },
      ],
    },
    {
      id: 'interview-scores',
      rows: [
        {
          title: "Understand Candidate Performance with AI Interview Scores",
          text: "Check out overall AI interview scores and criterion scores to get an understanding of candidate performance. Evaluate each candidate according to a common set of criteria and determine their strengths and skill gaps.",
          points: ["Overall and criterion-level AI interview scores", "Consistent candidate comparison for the same role", "Evidence-based scores to support human review"],
          ctas: rowCtas,
          side: 'left',
          visual: img('candidate-performance-scores', 'Understand Candidate Performance with AI Interview Scores', 577, 433, 'png'),
        },
      ],
    },
    {
      id: 'interview-recordings',
      rows: [
        {
          title: "Review Interview Recordings and Candidate Responses Together",
          text: "Review AI interview scores alongside the original candidate responses. Recruiters can validate the proof of each score, add comments and provide feedback to the hiring manager or interview panel.",
          points: ["Watch interview recordings or read response transcripts", "Review the evidence behind each interview score", "Share assessments and collaborate with the hiring team"],
          ctas: rowCtas,
          side: 'left',
          visual: img('interview-recordings-responses', 'Review Interview Recordings and Candidate Responses Together', 579, 435, 'png'),
        },
      ],
    },
    {
      id: 'evaluation-reports',
      rows: [
        {
          title: "Access AI Interview Evaluation Reports for Recruiter Review",
          text: "Novara generates an AI interview evaluation report for every completed interview. Each report includes a candidate summary, overall score, criterion-level scores, strengths, skill gaps and supporting evidence.",
          points: ["Individual evaluation report for every candidate", "Consistent reporting format across interviews", "Ready for recruiter and hiring manager review"],
          ctas: rowCtas,
          side: 'left',
          visual: img('evaluation-reports', 'Access AI Interview Evaluation Reports for Recruiter Review', 577, 433, 'png'),
        },
      ],
    },
    {
      id: 'hiring-decisions',
      rows: [
        {
          title: "Make More Informed Hiring Decisions with Interview Evidence",
          text: "Base hiring decisions on structured interview evidence rather than memory or personal impressions. Recruiters and hiring managers can review candidate evaluations before moving applicants to the next stage of the hiring pipeline.",
          points: ["Hiring decisions backed by interview evidence", "Consistent evaluation process across candidates", "Final hiring decisions remain with recruiters"],
          side: 'right',
          visual: img('hiring-decisions', 'Make More Informed Hiring Decisions with Interview Evidence', 577, 433, 'png'),
        },
      ],
    },
  ],
  why: {
    title: 'Why Choose Novara for AI Interviews and Candidate Evaluation?',
    text: 'Manage first-round interviews and candidate evaluations with less manual effort. Novara brings AI interviews into your existing hiring workflow while giving recruiters control over the evaluation process.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'layers', title: 'One Integrated Hiring Platform', text: 'Manage job creation, resume screening, AI interviews and candidate evaluations without switching between recruitment tools.' },
      { icon: 'scale', title: 'Rubric-Based Evaluation', text: 'Compare all candidates against clearly defined scale scores for the job. Customize evaluation rubrics based on the skills and competencies your hiring team needs.' },
      { icon: 'eye', title: 'Evidence Behind Every Score', text: 'Gain insight into the components of each AI interview score. Make shortlisting decisions based on supporting evidence in candidate responses.' },
      { icon: 'users', title: 'Recruiters Stay in Control', text: 'Check AI-generated evaluations and edit scores as needed. Your hiring team decides which candidates move forward.' },
      { icon: 'file-chart', title: 'Reports Your Hiring Team Can Use', text: 'Access structured evaluation reports with candidate scores, strengths and skill gaps. Share reports with hiring managers to simplify candidate handover.' },
      { icon: 'clock', title: 'Built for High-Volume Hiring', text: 'Conduct multiple AI interviews without scheduling individual screening calls. Candidates can complete interviews at their convenience across different time zones.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions About Novara Interview Platform',
    items: [
      { q: "What is an AI interview platform?", a: "An AI interview platform conducts structured interviews and evaluates candidate responses against predefined criteria. It provides scores and evaluation reports to help recruiters assess and shortlist candidates." },
      { q: "How can AI automate the interview process?", a: "AI can generate job-specific interview questions, conduct interviews, evaluate candidate responses and produce evaluation reports. This reduces manual screening and [interview scheduling](/features/interview-scheduling-software/)." },
      { q: "Can AI interview multiple candidates simultaneously?", a: "Yes, AI interview software can perform multiple interviews without requiring a recruiter to attend each session. This is particularly useful for high-volume hiring." },
      { q: "Can AI interviews integrate with existing ATS software?", a: "Yes, AI interview software can integrate with existing ATS software depending on the integration capabilities of the software. Novara has a built-in applicant tracking system (ATS) and supports importing candidate and job data from existing ATS platforms." },
      { q: "Does Novara help with AI hiring regulations?", a: "Novara supports responsible AI hiring through consistent evaluation criteria, explainable scoring and human oversight. However, employers remain responsible for meeting applicable AI hiring regulations." },
      { q: "Can candidates cheat with AI during interviews?", a: "Yes, candidates may use external AI tools to generate answers during interviews. Recruiters can review interview recordings and candidate responses to identify suspicious activity and conduct further assessments when necessary." },
    ],
  },
  close: {
    title: 'Conduct AI Interviews and Evaluate Candidates',
    text: 'Save time on screening calls, and improve selection by picking the right candidates. Let Novara manage interview questions, candidate invitations, AI interviews, rubric-based scoring and evaluation reports.',
    cta: { label: 'Book Now', href: DEMO_HREF },
  },
};
