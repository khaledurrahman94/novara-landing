import type { FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('pipeline-and-candidate-management', name, alt, width, height, 'png');

export const pipelineAndCandidateManagement: FeaturePageContent = {
  seo: {
    title: 'Recruitment Pipeline Management Software | Novara',
    description:
      'Candidate pipeline management software helps recruiters organize and track candidates across every hiring stage and prevent missed follow-ups.',
  },
  hero: {
    title: 'Recruitment Pipeline Management Software',
    text: "Candidate pipeline management software helps recruiters organize and track candidates across every hiring stage. Hiring teams can view the candidate's position in the recruitment pipeline, identify pending actions and prevent missed follow-ups.",
    ctas: demoAndExplore('#kanban-pipeline'),
    visual: img('pipeline-board', 'Candidate pipeline for a QA Engineer role, with shortlisted, interview and offered columns, a hiring-stages summary and an 18-day average time to hire', 767, 634),
  },
  groups: [
    {
      id: 'kanban-pipeline',
      rows: [
        {
          title: 'Visualize Your Entire Recruitment Pipeline with Kanban Boards',
          text: 'When candidate lists are spread out, it can be difficult to identify stalled applications. The Kanban board shows the candidate pipeline with each column signifying a stage in the hiring process and each card a candidate.',
          points: ['Drag and drop cards between stages.', 'Spot bottlenecks at a glance.', 'Keep recruiters and hiring managers aligned.'],
          side: 'left',
          visual: img('kanban-board', 'Kanban cards for screening and interview stages, with a candidate being dropped into the interview column and a hiring-stages count', 577, 433),
        },
      ],
    },
    {
      id: 'candidate-profiles',
      rows: [
        {
          title: 'Manage Candidate Profiles, Resumes, and Applications in One Place',
          text: 'Scattered emails, spreadsheets and chats complicate candidate management. Candidate pipeline management puts information into individual candidate profiles. Recruiters can view profiles directly from the candidate pipeline which saves recruiters time in searching for candidates and supports faster decisions.',
          points: ['Access uploaded resumes.', 'Review job application details.', 'Check candidate evaluation scores.'],
          side: 'right',
          visual: img('candidate-profile', 'Candidate list with profile, experience, extracted skills and source for 173 candidates', 577, 433),
        },
      ],
    },
    {
      id: 'candidate-progress',
      rows: [
        {
          title: 'Track Candidate Progress Across Every Hiring Stage',
          text: 'How many candidates are in each stage, and where are they getting stuck? Candidate pipeline management shows numbers of stages on the hiring pipeline dashboard. Utilize candidate pipeline information for sourcing and follow-ups.',
          points: ['Track AI interview requests.', 'Review prescheduled interviews.', 'Monitor completed interviews.'],
          side: 'left',
          visual: img('candidate-progress', 'Candidate stage timeline from applied to hired, with interview in progress, 57 percent stage progress and the next assessment', 577, 433),
        },
      ],
    },
    {
      id: 'job-filters',
      rows: [
        {
          title: 'Organize and Filter Candidates by Job Opening',
          text: 'Resumes and applications can get mixed up across multiple roles. With Novara, recruiters can narrow down the candidate pipeline based on job opening and view the relevant resumes. This simplifies shortlisting and handovers to hiring managers.',
          points: ['Switch between job openings.', 'Compare applicants against role requirements.', 'Reduce unnecessary scrolling.'],
          side: 'right',
          visual: img('job-filter', 'Job opening filter set to QA Engineer, with the matching candidates and their AI scores', 577, 433),
        },
      ],
    },
    {
      id: 'evaluation-scores',
      rows: [
        {
          title: 'Review Candidate Evaluation Scores Alongside Hiring Status',
          text: 'Using separate tools for scores, applications and hiring status makes decisions more complex. A candidate pipeline management solution displays all three on one candidate pipeline page, allowing consistent comparisons without switching screens.',
          points: ['Review assessment evidence before advancing candidates.', 'Identify candidates needing further assessment.', 'Discuss borderline scores with hiring managers.'],
          side: 'left',
          visual: img('evaluation-scores', 'Score comparison of AI score and interview score, with a candidate marked as a strong fit and offered', 577, 433),
        },
      ],
    },
    {
      id: 'application-status',
      rows: [
        {
          title: 'Keep Candidate Application Status Organized Throughout Recruitment',
          text: 'The recruitment pipeline management software keeps application statuses such as Applied and Scheduled up to date as candidates move through the recruitment pipeline. With centralized candidate pipeline management, recruiters can easily identify pending actions and avoid missed follow-ups.',
          points: ['Prioritize pending application reviews.', 'Avoid duplicate follow-ups.', 'Keep candidates informed.'],
          ctas: demoAndExplore('#how-it-works'),
          side: 'right',
          visual: img('application-status', 'Applications list with status filters, a status menu, and confirmation that a candidate moved to interview', 577, 433),
        },
      ],
    },
  ],
  how: {
    title: 'How Novara Candidate Pipeline Management Software Works?',
    intro: 'Novara breaks down the recruitment process into five easy-to-follow steps, from job openings to hiring decisions. Recruiters can manage applications, evaluate candidates and control their movement through the hiring pipeline.',
    steps: [
      { title: 'Set Up a Job Opening and Hiring Stages', text: 'Create a job opening and define hiring stages based on your recruitment process.' },
      { title: 'Bring Candidates and Applications into the Pipeline', text: 'Gather applications and group candidates by their job postings.' },
      { title: 'Review Resumes and Evaluate Candidates', text: 'Review resumes, application details and evaluation scores to identify suitable candidates.' },
      { title: 'Move Candidates Through Each Stage', text: 'Drag and drop candidate cards across hiring stages on the Kanban board.' },
      { title: 'Track Progress and Make Hiring Decisions', text: 'Monitor candidate performance through the dashboard and make informed hiring decisions.' },
    ],
  },
  why: {
    title: 'Why Choose Novara for Candidate Pipeline Management?',
    text: 'Novara recruitment pipeline management software is designed for recruiters, HR teams and hiring managers. It replaces scattered spreadsheets and manual tracking with a [centralized candidate management system](/features/candidate-experience-software/).',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'kanban', title: 'Visual Hiring Pipeline', text: "Identify candidates' status and track their progress on an interactive Kanban board." },
      { icon: 'user', title: 'Complete Candidate Profiles', text: 'Access relevant candidate information without searching through multiple files and email conversations.' },
      { icon: 'eye', title: 'Clear Progress Tracking', text: 'Recognize any delays in hiring and decide on the areas to focus on.' },
      { icon: 'filter', title: 'Job-Based Organization', text: 'Organize applicants by job opening to simplify dealing with multiple job openings.' },
      { icon: 'gauge', title: 'Scores and Status Together', text: 'Make more informed shortlisting decisions by comparing candidate performance to hiring status.' },
      { icon: 'users', title: 'Organized Application Status', text: 'Keep a record of applications to ensure that candidates are not missed in recruitment.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'What is candidate pipeline management?', a: "Candidate pipeline management is the process of organizing, tracking and managing candidates throughout recruitment. It helps recruiters to keep track of applications, track the applicant's progression and ensure applicants are not overlooked during the hiring process." },
      { q: 'What are the stages of a candidate pipeline?', a: 'A typical candidate pipeline includes application, resume screening, shortlisting, interviews, candidate evaluation, job offer and hiring. Recruiters can set the stages of hiring to suit the needs of the job and the recruitment process.' },
      { q: 'How can recruiters track candidates at each hiring stage?', a: 'Recruiters can use a visual Kanban board and recruitment dashboard to track candidate progress. Novara displays candidate profiles, application status, evaluation scores and current hiring stages within a centralized platform.' },
      { q: 'How can recruiters automate candidate pipeline management?', a: 'Recruiters can automate resume screening, interview scheduling and candidate evaluation using recruitment pipeline management software like Novara. This reduces manual work while keeping recruiters in control of candidate progression and hiring decisions.' },
      { q: 'How can you identify and fix recruitment pipeline bottlenecks?', a: 'Track the number of candidates on each stage of the hiring process to find out where the applications are slowing down. Review the causes of delays, such as pending resume reviews or unscheduled interviews. Prioritize those tasks to keep candidates moving through the recruitment pipeline.' },
      { q: 'How can AI improve candidate pipeline visibility and efficiency?', a: 'AI-powered recruitment software helps recruiters evaluate resumes, conduct interviews and generate candidate evaluation scores. Novara brings these results into the candidate pipeline, helping hiring teams identify suitable applicants and make hiring decisions without reviewing every application manually.' },
    ],
  },
  close: {
    title: 'Manage Your Entire Candidate Pipeline with Novara',
    text: "Simplify candidate pipeline management by keeping every candidate and hiring stage organized in one place. Request a demo and experience Novara in your team's recruitment workflow.",
    cta: { label: 'Book Demo', href: DEMO_HREF },
  },
};
