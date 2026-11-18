import type { Cta, FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('ai-interview-and-evaluation', name, alt, width, height);
const explore = '#why-novara';
const rowCtas: Cta[] = demoAndExplore(explore);

export const aiInterviewAndEvaluation: FeaturePageContent = {
  seo: {
    title: 'AI Interview Software with Automated Scoring | Novara',
    description:
      'Create AI interviews, invite candidates, score responses with AI-powered rubrics and review recordings and evaluation reports in one Novara platform.',
  },
  hero: {
    title: 'AI Interview Software with Automated Evaluation and Scoring',
    text: "Create AI interviews, assess candidate responses, review interview recordings, and access AI-generated scores and evaluation reports—all within Novara's recruitment platform.",
    ctas: [
      { label: 'Book a Demo', href: DEMO_HREF },
      { label: 'Explore Platform Features', href: '#interview-workflow', variant: 'secondary' },
    ],
    visual: img('ai-interview', 'An AI interview in progress with the candidate on video, AI video and workmap scores, a skills radar and the interview chat', 1224, 1066),
  },
  flow: {
    id: 'interview-workflow',
    title: 'From AI Interview Questions to Candidate Evaluation Reports',
    intro: 'Novara connects interview creation, candidate participation, and evaluation in one workflow.',
    items: [
      { icon: 'file-plus', title: 'Create Interview', text: 'Configure AI interviews for a job opening.' },
      { icon: 'sparkles', title: 'Prepare Questions', text: 'Use AI-generated or recruiter-added questions.' },
      { icon: 'send', title: 'Invite Candidates', text: 'Invite applicants to attend interviews.' },
      { icon: 'video', title: 'Conduct Interview', text: 'Candidates complete AI interviews.' },
      { icon: 'chart', title: 'Evaluate Responses', text: 'Review question-level and overall AI scores.' },
      { icon: 'file-chart', title: 'Review Results', text: 'Access recordings, responses and reports.' },
    ],
  },
  groups: [
    {
      id: 'create-interviews',
      rows: [
        {
          title: 'Create Job-Specific AI Interviews in One Platform',
          text: 'Configure AI interviews for recruitment positions and prepare interview questions that reflect the job requirements and hiring needs.',
          ctas: rowCtas,
          side: 'left',
          visual: img('create-interview', 'AI interview settings with duration, retake limit, cheat detection and language options beside the list of interview questions', 1234, 828),
        },
      ],
    },
    {
      id: 'interview-questions',
      rows: [
        {
          title: 'Generate Interview Questions with AI or Add Your Own',
          text: 'Prepare interviews using AI-generated questions, AI-generated multiple-choice questions, and recruiter-added questions to assess candidates for specific positions.',
          ctas: rowCtas,
          side: 'right',
          visual: img('interview-questions', 'AI question builder generating role-specific interview questions from the job description, with question categories and settings', 1600, 1192),
        },
      ],
    },
    {
      id: 'invite-candidates',
      rows: [
        {
          title: 'Invite Candidates to Complete AI-Powered Interviews',
          text: 'Send interview invitations to applicants and let candidates attend AI interviews through Novara, where they respond to the configured interview questions.',
          ctas: rowCtas,
          side: 'left',
          visual: img('invite-candidates', 'A candidate taking an AI interview on video, with scores and the interview chat alongside', 1218, 1074),
        },
      ],
    },
    {
      id: 'evaluation-rubrics',
      rows: [
        {
          title: 'Evaluate Candidate Interview Responses with AI-Powered Rubrics',
          text: 'Novara evaluates interview responses using an interview rubric and provides question-level and overall assessments to help recruiters understand candidate performance.',
          ctas: rowCtas,
          side: 'right',
          visual: img('evaluation-rubric', 'AI interview evaluation with communication, technical knowledge and cultural fit scores and an overall score of 8.3 out of 10', 1600, 1202),
        },
      ],
    },
    {
      id: 'interview-scores',
      rows: [
        {
          title: 'Understand Candidate Performance with AI Interview Scores',
          text: 'Review overall AI Interview Scores alongside individual question evaluations to understand how candidates performed during their interviews.',
          ctas: rowCtas,
          side: 'left',
          visual: img('interview-scores', 'Interview score of 66 out of 100 with the breakdown by technical knowledge, problem solving, communication and culture fit', 1600, 1202),
        },
      ],
    },
    {
      id: 'interview-recordings',
      rows: [
        {
          title: 'Review Interview Recordings and Candidate Responses Together',
          text: 'Access interview recordings, candidate responses, evaluation results, and scores from the interview results interface to support recruiter review.',
          ctas: rowCtas,
          side: 'left',
          visual: img('interview-recording', 'Interview recording with a timeline of highlights and timestamped reviewer notes on the candidate’s answers', 1198, 850),
        },
      ],
    },
    {
      id: 'evaluation-reports',
      rows: [
        {
          title: 'Access AI Interview Evaluation Reports for Recruiter Review',
          text: 'Bring together question-level evaluations, overall interview scores, and assessment results in an AI interview evaluation report to support hiring decisions.',
          ctas: rowCtas,
          side: 'left',
          visual: img('evaluation-report', 'Candidate interview results with AI scores, recording and report tabs, an overall AI score of 84 and scores for each question', 1148, 714),
        },
      ],
    },
    {
      id: 'hiring-decisions',
      rows: [
        {
          title: 'Make More Informed Hiring Decisions with Interview Evidence',
          text: 'Review AI-generated evaluation scores, interview recordings, candidate responses, and reports before deciding which applicants should progress to the next recruitment stage.',
          side: 'right',
          visual: img('hiring-decision', 'Candidate overview with an overall score of 86, trait scores, hiring history and active interviews by stage', 1600, 1191),
        },
      ],
    },
  ],
  why: {
    title: 'Why Choose Novara for AI Interviews and Candidate Evaluation?',
    text: 'Run structured AI interviews at any volume and get scores, recordings and reports your team can trust.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'scale', title: 'The same interview for every candidate', text: 'Structured questions and one rubric make comparisons fair.' },
      { icon: 'clock', title: 'Interview at any volume', text: 'Candidates take the interview when it suits them, so screening never waits on calendars.' },
      { icon: 'sparkles', title: 'Questions in minutes', text: 'Generate job-specific questions with AI, then edit or add your own.' },
      { icon: 'chart', title: 'Scores you can explain', text: 'Question-level scores show exactly how the overall score was reached.' },
      { icon: 'video', title: 'Evidence in one place', text: 'Recordings, responses and reports sit together for review.' },
      { icon: 'users', title: 'Your team decides', text: 'AI scores support recruiters; people make the hiring call.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'What is an AI interview?', a: 'An interview the candidate completes online, answering questions set for the job, which Novara then records and evaluates.' },
      { q: 'Can I write my own interview questions?', a: 'Yes. Use AI-generated questions, AI-generated multiple-choice questions, your own questions, or a mix of all three.' },
      { q: 'How are candidates scored?', a: 'Each response is evaluated against an interview rubric, giving question-level scores and an overall AI Interview Score.' },
      { q: 'Can I watch the interview recording?', a: 'Yes. Recordings, candidate responses and evaluation results are available together for recruiter review.' },
      { q: 'Does the AI decide who gets hired?', a: 'No. Scores and reports support your review; your team decides which candidates move forward.' },
    ],
  },
  close: {
    title: 'Conduct AI Interviews and Evaluate Candidates',
    text: 'Set up an interview once, let every candidate take it, and review scores, recordings and reports in one place.',
    cta: { label: 'Book Now', href: DEMO_HREF },
  },
};
