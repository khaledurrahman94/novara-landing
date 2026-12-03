import type { FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('candidate-experience-software', name, alt, width, height);
const overview = (alt: string) => img('candidate-overview', alt, 1200, 1048);

export const candidateExperience: FeaturePageContent = {
  seo: {
    title: 'Candidate Experience Software to Engage Top Talent | Novara',
    keyword: 'Candidate Experience Software',
    description:
      'Improve every stage of hiring with candidate experience software. Simplify applications, keep candidates informed and create a smoother recruitment journey.',
  },
  hero: {
    title: 'Candidate Experience Software for a Smoother Hiring Journey',
    text: 'Give candidates a dedicated portal to register, find jobs and submit applications. Novara offers a candidate portal that allows candidates to view recommended jobs, track application status and receive interview invitations. This reduces follow-up questions for recruiters and improves the candidate experience.',
    ctas: demoAndExplore('#registration'),
    visual: overview('Candidate overview with an applications summary, an interview invitation, deadlines and recommended jobs'),
  },
  groups: [
    {
      id: 'registration',
      rows: [
        {
          title: 'Simplify Candidate Registration and Account Onboarding',
          text: 'A candidate self-service portal allows to simplify the registration process and account onboarding for its candidates. Candidates can register their accounts and use the job application and interview facilities without the help of the recruiters.',
          points: ['Register with basic personal information.', 'Log in to the candidate account.', 'Complete onboarding to start applying for jobs.'],
          side: 'left',
          visual: img('registration', 'Create account form for candidates with LinkedIn and Google sign-up, name, username, email and password', 1214, 1008),
        },
      ],
    },
    {
      id: 'job-discovery',
      rows: [
        {
          title: 'Help Candidates to Find Relevant Job Opportunities',
          text: 'Simplify the process of finding jobs for candidates by having access to multiple job openings in one place. The candidate portal allows candidates to explore job listings and find suitable positions directly from their candidate accounts.',
          points: ['Browse available job openings.', 'Search for relevant job opportunities.', 'View job details and requirements before applying.'],
          side: 'right',
          visual: img('job-search', 'Job search with filters for salary, job type, location and experience beside a grid of open roles', 1474, 890),
        },
      ],
    },
    {
      id: 'job-applications',
      rows: [
        {
          title: 'Make Job Applications Easier with an Online Candidate Portal',
          text: 'Designed as enterprise candidate experience software, Novara provides a single job application portal across multiple open roles and recruiting teams. Candidates may apply for jobs with their existing profile and CV without re-entering the same data again.',
          points: ['Apply using the existing candidate profile.', 'Reuse uploaded resumes.', 'Access submitted job applications.'],
          side: 'left',
          visual: img('job-application', 'Two steps of an online job application: a referral question and a cover letter with CV upload', 1064, 884),
        },
      ],
    },
    {
      id: 'recommended-jobs',
      rows: [
        {
          title: 'Show Candidates Recommended Job Opportunities',
          text: 'Guide candidates to find the most suitable positions that match their candidate profiles. Personalized job recommendations for candidates push them to consider other positions where they might fit without having to search through every job listing.',
          points: ['View recommended jobs.', 'Discover relevant open positions.', 'Explore additional job opportunities.'],
          side: 'right',
          visual: img('recommended-jobs', 'Candidate dashboard with job matches, application stats, recommended jobs and an application tracker', 1336, 1248),
        },
      ],
    },
    {
      id: 'application-status',
      rows: [
        {
          title: 'Candidates Track Their Job Application Status',
          text: "Provide candidates with visibility of the status of each job application without contacting recruiters. Novara's built-in job application status tracking keeps candidates informed about their application progress and reduces repetitive status enquiries to recruiters.",
          points: ['View all submitted job applications.', 'Check the current application status.', 'Follow hiring progress through ATS.'],
          side: 'left',
          visual: img('application-status', 'Applied jobs list showing each role, the date applied and its current status', 1236, 1234),
        },
      ],
    },
    {
      id: 'interview-invitations',
      rows: [
        {
          title: 'Keep Candidates Informed with Interview Invitations',
          text: 'Maintain clear communication with candidates during the process. Invitations sent through the interview scheduling software appear in the candidate portal, reducing the need for individual follow-ups from recruiters.',
          points: ['Receive candidate notifications for interview invitations.', 'View interview details directly from the account.', 'Access interview invitations in one place.'],
          side: 'right',
          visual: img('interview-invitation', "Interview invitation showing the candidate's stage progress, a welcome message and the interview time with interviewers", 1124, 728),
        },
      ],
    },
    {
      id: 'candidate-dashboard',
      rows: [
        {
          title: 'Manage Job Applications and Interviews from One Candidate Dashboard',
          text: 'Novara brings recommended jobs, job applications and interview invitations all in a single dashboard. By tracking the rate of application status inquiries, candidate feedback, and survey scores, recruiters can measure candidate experience.',
          points: ['Discover recommended jobs.', 'Track submitted applications.', 'View interview invitations and details.'],
          side: 'left',
          visual: overview('Candidate dashboard bringing together applications, an interview invitation and recommended jobs'),
        },
      ],
    },
  ],
  how: {
    title: 'How Novara Candidate Experience Platform Works?',
    intro:
      'Novara provides candidates with a personalized account for job hunting, applying, and tracking their recruitment status. Recruiters can access the same applications on their side, keeping both parties informed throughout the hiring journey.',
    steps: [
      { title: 'Candidate Registers an Account', text: 'Complete candidate registration and set up a candidate account.' },
      { title: 'Candidate Finds a Job', text: 'Browse recommended jobs or use the job search to find suitable positions.' },
      { title: 'Candidate Applies Through the Portal', text: 'Submit job applications using the existing candidate profile and resume.' },
      { title: 'Candidate Tracks the Application', text: 'Keep checking the status of your application from the candidate dashboard.' },
      { title: 'Candidate Receives an Interview Invitation', text: 'Receive interview invitations and view the associated interview details.' },
      { title: 'Candidate Manages Everything in One Dashboard', text: 'Access recommended jobs, submitted applications and interview invitations from the candidate dashboard.' },
    ],
  },
  why: {
    title: 'Why Choose Novara for Candidate Experience Management?',
    text: 'Novara combines a candidate experience platform with candidate engagement software to simplify the candidate journey. Recruiters can keep communication clear without processing each application enquiry manually.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'user', title: 'Simple registration', text: 'Candidates can create an account and complete onboarding independently.' },
      { icon: 'search', title: 'One portal for jobs and applications', text: 'Applicants can discover suitable roles and apply through their existing profiles.' },
      { icon: 'eye', title: 'Application status visibility', text: 'Candidates can check their hiring progress without contacting recruiters.' },
      { icon: 'mail', title: 'Clear interview invitations', text: 'Candidates receive and view interview information straight from their accounts.' },
      { icon: 'grid', title: 'Centralized candidate dashboard', text: 'Recommended jobs, applications and interview invitations remain accessible in one place.' },
      { icon: 'message', title: 'Fewer status questions for recruiters', text: 'Self-service application tracking reduces routine follow-up enquiries.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'What is candidate experience software?', a: 'Candidate experience software helps businesses manage how candidates interact with their recruitment process. It provides a dedicated portal where candidates can find jobs, submit applications, track their application status and receive interview invitations.' },
      { q: 'Why is candidate experience important in recruitment?', a: 'A positive candidate experience helps businesses attract and retain qualified applicants throughout the hiring process. Clear communication and easier job applications can reduce candidate drop-offs and improve employer reputation.' },
      { q: 'What is a candidate portal?', a: 'A candidate portal is an online self-service platform where candidates can manage their profiles, browse job opportunities and submit applications. They can also access application updates and interview details through their accounts.' },
      { q: 'Can candidates track their application status?', a: 'Yes. Candidates can view the current status of each job application directly from their candidate dashboard. They do not need to contact recruiters for regular application updates.' },
      { q: 'How do candidates receive interview invitations?', a: 'When recruiters send an interview invitation, candidates receive a notification. Candidates will open their own dashboard to view the invitation and relevant interview details.' },
      { q: 'Is candidate experience software the same as an applicant tracking system?', a: 'No. An applicant tracking system (ATS) helps recruiters manage job applications and candidate progress. Candidate experience software is designed to optimize the user experience of the applicants. Novara connects both functions within a single recruitment platform.' },
    ],
  },
  close: {
    title: 'Create a Smoother Candidate Journey with Novara',
    text: 'Improve the hiring experience for candidates and eliminate unnecessary follow-up calls from recruiters. Book a demo to see how Novara simplifies the candidate experience.',
    cta: { label: 'Book Now', href: DEMO_HREF },
  },
};
