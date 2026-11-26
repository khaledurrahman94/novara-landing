import type { FeaturePageContent } from './types';
import { DEMO_HREF, featureShot } from './shared';

const img = (name: string, alt: string, height: number) => featureShot('job-creation-and-management', name, alt, 1600, height);

export const jobCreationAndManagement: FeaturePageContent = {
  seo: {
    title: 'Job Management Software for Recruitment | Novara',
    description:
      'Create and publish job posts, build a hiring funnel for every role and manage your whole hiring pipeline in one place with Novara job management software.',
  },
  hero: {
    title: 'Job Management Software for Recruitment',
    text: 'Create and publish job posts with the built-in job management software in Novara. Novara AI recruitment platform gives your hiring team a clear view of open positions and candidate progress. Manage the entire hiring pipeline without switching between tools.',
    ctas: [{ label: 'Explore Features', href: '#create-job-post' }],
    visual: img('jobs-list', 'Novara Jobs page listing total, active, draft and expired jobs with applicants, shortlist and status for each role', 832),
  },
  groups: [
    {
      id: 'create-job-post',
      title: 'Structured Job Creation for Faster Hiring',
      intro: 'There are three steps involved with creating jobs on the Novara job posting software. Fill in your job information, configure your hiring funnel, review and publish your job post. With consistent structured job data from the beginning, your hiring team can engage an interview schedule and screening process.',
      rows: [
        {
          eyebrow: 'Step 01',
          title: 'Add Job Details and Requirements for AI Resume Screening',
          text: "Enter the job title and job description along with the location and employment type. Job posting software allows you to define the key competencies, and include screening questions in the application form. These requirements are used to match up AI resume screening and the relevance of each candidate's resume to the job.",
          side: 'left',
          visual: img('add-job-details', 'Step 1 of posting a job: the Add job details form with job title, job type, workplace, location, experience, deadline and salary', 825),
        },
        {
          eyebrow: 'Step 02',
          title: 'Build a Custom Hiring Funnel and Pipeline for Every Job',
          text: 'Create a hiring funnel for every specific job requirement or choose from a hiring funnel template. The hiring workflow software allows you to specify hiring stages and configure recruiting automation within the workflow. This simplifies hiring pipeline management and helps recruiters and hiring managers follow the same evaluation process.',
          side: 'right',
          visual: img('hiring-funnel', 'Step 2 of posting a job: the hiring funnel with AI interview settings, qualification criteria and interview access mode', 761),
        },
        {
          eyebrow: 'Step 03',
          title: 'Review, Publish and Manage Job Posts in One Place',
          text: 'Review all the details of the job and hiring process in the job posting software before the position goes live. Draft or post job openings to your career page to share on job boards. Monitor the job status of each live job directly from the job management dashboard.',
          ctas: [
            { label: 'Explore Features', href: '#how-it-works' },
            { label: 'Book Demo', href: DEMO_HREF, variant: 'secondary' },
          ],
          side: 'left',
          visual: img('review-and-publish', 'Step 3 of posting a job: a summary of every field beside a preview of the post as candidates will see it', 749),
        },
      ],
    },
  ],
  how: {
    title: 'How Does Job Management Software Make Your Work Easier?',
    intro: 'Novara connects every stage of the hiring workflow, from application to confirmed interview. AI scoring aids in prioritizing candidates in the review queue for recruiters. Automated interview invitations and scheduling reduce the need for back-and-forth emails.',
    steps: [
      { title: 'Candidate Applies', text: 'The applicant tracking system records each candidate application and resume submitted through a job post.' },
      { title: 'AI Scores Resume', text: 'AI resume screening compares each resume to the requirements of the job and assigns a match score.' },
      { title: 'Candidate Joins Review Queue', text: 'The candidate screening software ranks applicants by score in the review queue, helping recruiters prioritize suitable candidates.' },
      { title: 'Auto Invitation Sent', text: 'Selected candidates automatically receive an interview invitation via email; no manual follow-up from the recruiter.' },
      { title: 'Slot Auto Assigned', text: 'The system allocates an interview time slot depending on availability in the calendar. The candidate confirms or reschedules it.' },
    ],
  },
  why: {
    title: 'Why Choose Novara for AI Job Creation and Management?',
    text: 'Manage open job roles, candidate progress - all in one place with Novara! Its AI-powered recruitment tools help hiring teams reduce manual work and maintain a consistent hiring process.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'sparkles', title: 'AI-Powered Screening', text: 'Review and assess resumes to specific job requirements. Instead of reviewing all the resumes manually, recruiters can prioritize candidates based on AI match scores.' },
      { icon: 'layers', title: 'Structured Job Creation', text: 'Outline job requirements and hiring stages before posting a job. Ensure screening processes are uniform, from the job posting to final selection.' },
      { icon: 'zap', title: 'Faster Time to Hire', text: 'Avoid delays between candidate screening and interviews through recruitment automation. This helps improve both time to hire and time to fill.' },
      { icon: 'clock', title: 'Automated Interview Scheduling', text: 'Send out interview invitations and schedule interviews automatically based on calendar availability. Candidates will confirm or reschedule without extensive email communication.' },
      { icon: 'grid', title: 'One Centralized Workflow', text: 'Manage job postings and candidate status in a single job management platform. Keep track of multiple open positions as your recruitment needs grow.' },
      { icon: 'smile', title: 'Easy to Get Started', text: 'Utilize a pre-made hiring funnel template, customize the stages according to your recruitment needs. Establish new jobs without having to create a workflow.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions About Novara Job Management Software',
    items: [
      { q: 'What is job management software in recruitment?', a: 'Job management software helps recruiters create job posts and manage the recruitment process for each open position. It allows hiring teams to track applications, manage hiring stages and monitor candidate screening progress from application to interview.' },
      { q: 'How do I create a job post in Novara?', a: 'Enter the job details and requirements, then set up your hiring funnel. Review the information and publish the job post. You can also save a job post as a draft and publish it later.' },
      { q: 'Can I customize the hiring funnel for each job?', a: 'Yes. You can customize hiring stages and automation settings based on the requirements of each position. You can also use existing hiring funnel templates to avoid repeated workflow setup.' },
      { q: 'Can candidates schedule their own interviews?', a: 'Yes, candidates can schedule their own interviews. The built-in interview scheduling system of Novara automatically assigns interview slots based on calendar availability. Candidates receive an interview invitation via email and can confirm or reschedule their assigned slot.' },
      { q: 'How is Novara different from a traditional applicant tracking system?', a: 'A traditional applicant tracking system (ATS) primarily manages job applications and tracks candidate progress. Novara uses AI resume screening to evaluate applicants against job requirements and automatically rank them with job match scores in the review queue. After candidate shortlisting, Novara sends interview invitations and assigns interview slots automatically based on calendar availability. This allows recruiters to focus on evaluating only qualified candidates.' },
    ],
  },
  close: {
    title: 'Simplify Hiring with Novara Job Management Software',
    text: 'Manage your open job positions with built-in AI screening and recruitment automation in Novara. Identify candidates who match your job requirements and make faster shortlisting decisions.',
    cta: { label: 'Book Demo', href: DEMO_HREF },
  },
};
