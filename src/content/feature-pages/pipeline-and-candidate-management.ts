import type { FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('pipeline-and-candidate-management', name, alt, width, height);

export const pipelineAndCandidateManagement: FeaturePageContent = {
  seo: {
    title: 'Candidate Pipeline Management Software | Novara',
    description:
      'Move candidates through every hiring stage on a Kanban pipeline, with profiles, resumes, evaluation scores and application status in one Novara view.',
  },
  hero: {
    title: 'Candidate Pipeline Management Software to Streamline Hiring',
    text: "Manage candidates across every recruitment stage with Novara's Kanban pipeline. Track applications, review candidate profiles, monitor hiring status, and access evaluation scores from one centralized recruitment platform.",
    ctas: demoAndExplore('#kanban-pipeline'),
    visual: img('pipeline-board', 'Novara pipeline board with Applied, Screening and Interview columns, each holding candidate cards with role and match score', 1306, 1260),
  },
  groups: [
    {
      id: 'kanban-pipeline',
      rows: [
        {
          title: 'Visualize Your Entire Recruitment Pipeline with Kanban Boards',
          text: "Organize candidates across different hiring stages using Novara's visual recruitment pipeline, from initial application to final hiring decisions.",
          side: 'left',
          visual: img('kanban-board', 'Kanban board for a Senior Front-end Engineer role with candidates grouped by stage and an interview plan panel', 1600, 1244),
        },
      ],
    },
    {
      id: 'candidate-profiles',
      rows: [
        {
          title: 'Manage Candidate Profiles, Resumes, and Applications in One Place',
          text: 'Access candidate information, uploaded resumes, job applications, recruitment status, and evaluation scores through a centralized candidate management interface.',
          side: 'right',
          visual: img('candidate-profile', 'Candidate profile with contact details, application details, stage tabs and a match breakdown', 1444, 1174),
        },
      ],
    },
    {
      id: 'candidate-progress',
      rows: [
        {
          title: 'Track Candidate Progress Across Every Hiring Stage',
          text: 'Follow candidates through application, AI interview scheduling, interview completion, HR rounds, and final hiring outcomes with clear recruitment stage visibility.',
          side: 'left',
          visual: img('candidate-progress', "Candidate list showing each candidate's role, hiring stage, AI score, rating and applied date, with AI recommendations", 1600, 931),
        },
      ],
    },
    {
      id: 'job-filters',
      rows: [
        {
          title: 'Organize and Filter Candidates by Job Opening',
          text: 'View candidates associated with specific job openings and access their applications, resumes, recruitment stages, and evaluation scores to manage applicants more efficiently.',
          side: 'right',
          visual: img('job-filter', 'Candidate table filtered for one job opening, with location, skills and invitation status for each applicant', 1548, 1080),
        },
      ],
    },
    {
      id: 'evaluation-scores',
      rows: [
        {
          title: 'Review Candidate Evaluation Scores Alongside Hiring Status',
          text: 'Access candidate evaluation scores, application details, and recruitment stages in one place to support informed decisions about candidate progression.',
          side: 'left',
          visual: img('evaluation-scores', 'Candidate card with resume fit, AI interview and overall scores beside the current hiring stage and application details', 1148, 690),
        },
      ],
    },
    {
      id: 'application-status',
      rows: [
        {
          title: 'Keep Candidate Application Status Organized Throughout Recruitment',
          text: 'Monitor the current status of candidate applications and understand where each applicant stands in the recruitment process.',
          ctas: demoAndExplore('#how-it-works'),
          side: 'right',
          visual: img('application-status', 'Approval board with Applied, Screening, Interview and Offer columns and status tabs for pending and completed approvals', 1440, 1050),
        },
      ],
    },
  ],
  how: {
    title: 'How Novara Candidate Pipeline Management Software Works?',
    intro: 'Every candidate moves through the same clear path, from the moment they apply to the final decision.',
    steps: [
      { title: 'Candidate Applies', text: 'Candidate submits a job application.' },
      { title: 'Manage Candidate', text: 'Review profile, resume, and application details.' },
      { title: 'Track Progress', text: 'Follow interview and recruitment stages in the Kanban pipeline.' },
      { title: 'Review Outcome', text: 'Review scores and track final hiring status.' },
    ],
  },
  why: {
    title: 'Why Choose Novara for Candidate Pipeline Management?',
    text: 'See every candidate, every stage and every score in one place, so no applicant slips through the cracks.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'kanban', title: 'Your whole pipeline at a glance', text: 'See every candidate in every stage on one visual board.' },
      { icon: 'user', title: 'Profiles that tell the full story', text: 'Resume, application details, scores and status sit together.' },
      { icon: 'filter', title: 'Focus on one job at a time', text: 'Filter candidates by job opening to review the right people.' },
      { icon: 'gauge', title: 'Scores beside status', text: 'Evaluation scores and hiring stage in one view make decisions easier.' },
      { icon: 'eye', title: 'Nothing slips through', text: 'Clear status for every application means no candidate is forgotten.' },
      { icon: 'users', title: 'One source of truth for the team', text: 'Recruiters and hiring managers work from the same pipeline.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'What is a candidate pipeline?', a: 'It is the set of hiring stages your candidates move through for a job, from application to the final decision, shown as columns on a Kanban board.' },
      { q: 'Can I move candidates between stages?', a: 'Yes. Move a candidate to the next stage from the board or from their profile, and their status updates everywhere.' },
      { q: 'Can I see a candidate’s resume and scores together?', a: 'Yes. The candidate profile brings the resume, application details, evaluation scores and current stage into one view.' },
      { q: 'Can I filter candidates by job opening?', a: 'Yes. Pick a job to see only the candidates who applied to it, with their stages and scores.' },
    ],
  },
  close: {
    title: 'Manage Your Entire Candidate Pipeline with Novara',
    text: 'Move candidates through every stage on one board, with profiles, scores and status always a click away.',
    cta: { label: 'Book Demo', href: DEMO_HREF },
  },
};
