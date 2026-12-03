import type { FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('interview-scheduling-software', name, alt, width, height);

export const interviewDashboard: FeaturePageContent = {
  seo: {
    title: 'Interview Scheduling Software to Automate Hiring | Novara',
    keyword: 'Interview Scheduling Software',
    description:
      'Manage interview bookings, recruiter availability and candidate schedules with interview scheduling software designed to simplify coordination and streamline hiring.',
  },
  hero: {
    title: 'Automated Interview Scheduling Software with a Centralized Dashboard',
    text: 'Novara helps in automated interview scheduling to schedule candidate interviews and bring them into one interview dashboard. Recruiters retain control over interview time slots and track interview status. They access interview history without the hassle of multiple emails.',
    ctas: demoAndExplore('#interview-requests'),
    visual: img('interview-calendar', 'Novara Interviews week view with a mini calendar, today’s interviews and scheduled sessions for each day', 1528, 962),
  },
  groups: [
    {
      id: 'interview-requests',
      rows: [
        {
          title: 'Manage Candidate Interview Scheduling Requests in One Place',
          text: 'Send interview scheduling requests directly to candidates. Recruiters can track every request from a centralized interview dashboard. Recruiters can also manage candidate responses and monitor pending or confirmed interview requests, eliminating email threads.',
          points: ['Create & preschedule candidate interviews.', 'Track interview requests & confirmation status.', 'Edit, reschedule interviews from the dashboard.'],
          side: 'left',
          visual: img('interview-requests', 'Interview requests list with times and statuses, and a menu to edit the event, create a new link or cancel', 1310, 800),
        },
      ],
    },
    {
      id: 'time-slots',
      rows: [
        {
          title: 'Configure Interview Time Slots for Candidate Scheduling',
          text: "Recruiters can set interview time slots based on their team's availability. Candidates can only select from the available time slots shared with them. Novara makes scheduling interviews easy and eliminates the need to call each candidate to confirm a time for an interview.",
          points: ['Configure interview dates & time slots.', 'Manage time slot availability.', 'Align schedules with team availability.'],
          side: 'right',
          visual: img('time-slots', 'Interview slot picker with an April calendar and a list of available times', 1600, 1197),
        },
      ],
    },
    {
      id: 'candidate-slots',
      rows: [
        {
          title: 'Let Candidates Choose Their Preferred Interview Time Slots',
          text: "Novara makes appointment scheduling for interviews easy through the candidate portal where candidates can select their preferred interview time. Once a candidate chooses a slot the interview is automatically confirmed. Recruiters don't need to make individual appointments with candidates for confirmed interviews.",
          points: ['Schedule interviews based on candidate availability.', 'Receive automatic interview confirmation.', 'View confirmed interview appointments from the dashboard.'],
          side: 'left',
          visual: img('choose-slot', 'Candidate choosing 9:30 am on 28 April from the available interview times', 1600, 1196),
        },
      ],
    },
    {
      id: 'rescheduling',
      rows: [
        {
          title: 'Reschedule Candidate Interviews Without Losing Previous Records',
          text: 'Reschedule interviews or change interview time if there are scheduling discrepancies. Novara updates the current appointment while preserving earlier time slots in the interview history. Recruiters can access previous interview records and check the latest interview status without maintaining separate records manually.',
          points: ['Update interview dates & time slots.', 'Retain previous interview scheduling records.', 'Review rescheduling history.'],
          side: 'left',
          visual: img('reschedule', 'Rescheduling an interview: a date and time picker with planned interviews and the history of earlier interview times', 1556, 1120),
        },
      ],
    },
    {
      id: 'all-jobs',
      rows: [
        {
          title: 'Track Scheduled Interviews Across All Jobs from One Dashboard',
          text: "From a single dashboard, recruiters and hiring managers can view all their scheduled interviews. This eliminates the need to review each job's individual candidate pipeline for scheduling changes.",
          points: ['View scheduled interviews', 'Filter interviews by date & status.', 'Monitor interview appointments and time slots.'],
          side: 'left',
          visual: img('all-jobs-calendar', 'Interview calendar for April with job filters and interviews for every open role', 1148, 1014),
        },
      ],
    },
    {
      id: 'schedule-filters',
      rows: [
        {
          title: 'Organize Interview Schedules with Date and Status Filters',
          text: 'Locate specific interview dates without scrolling the entire interview calendar. Recruiters can use interview date filters to review schedules for a particular period. This interview status filters separate upcoming, completed or rescheduled interviews.',
          points: ['Filter interviews by date range.', 'Find interviews based on their current status.', 'Review filtered interview schedules.'],
          ctas: demoAndExplore('#how-it-works'),
          side: 'left',
          visual: img('interview-list', 'Interview scheduler list showing candidates, roles, interview stage, date and time, interviewers and mode', 1396, 1220),
        },
      ],
    },
  ],
  how: {
    title: 'How Novara Interview Scheduling Software Works?',
    intro:
      'Novara connects automated interview scheduling with your existing recruitment workflow. Recruiters can manage the entire process from the interview dashboard. All the steps from setting up the time slots to tracking appointments are visible.',
    steps: [
      { title: 'Recruiter Configures Time Slots', text: "Recruiters set interview time slots based on the hiring team's availability." },
      { title: 'Candidate Receives the Scheduling Request', text: 'Send interview invitations with available dates and time slots to candidates from the top-ranked shortlist.' },
      { title: 'Candidate Chooses a Time Slot', text: 'Candidates choose their preferred interview time from available slots without manual coordination from recruiters.' },
      { title: 'Interview Appears on the Dashboard', text: 'Interviews are automatically confirmed upon time slot selection and displayed on the interview dashboard.' },
      { title: 'Reschedule if Needed', text: 'Reschedule interviews if there is a conflict while preserving the previous scheduling history.' },
      { title: 'Track and Filter Interviews', text: 'Filter interview records by date and status to find upcoming, completed or rescheduled interviews.' },
    ],
  },
  why: {
    title: 'Why Choose Novara for Interview Scheduling and Management?',
    text: 'Novara introduces the centralized Interview management to your recruitment pipeline. It minimizes manual coordination and keeps the recruiters and hiring managers up to date throughout the hiring process.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'mail', title: 'Less Scheduling Back-and-Forth', text: 'Send scheduling requests without exchanging multiple emails to set a time for an interview.' },
      { icon: 'calendar', title: 'Flexible Time Slot Selection', text: 'Candidates can choose a convenient interview time from the options set by recruiters.' },
      { icon: 'history', title: 'Rescheduling with Complete History', text: 'Reschedule interviews as needed while keeping previous scheduling records accessible.' },
      { icon: 'layers', title: 'One Dashboard Across All Jobs', text: 'Manage and review scheduled interviews across all job listings from a single dashboard.' },
      { icon: 'filter', title: 'Easy Filtering by Date and Status', text: 'Use date and status filters to quickly find upcoming, completed or rescheduled interviews.' },
      { icon: 'users', title: 'Full Recruiter Control', text: 'Automate interview scheduling while giving recruiters full control over time slots and scheduling changes.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'What is interview scheduling software?', a: 'Interview scheduling software automates the process of arranging candidate interviews. Recruiters can send scheduling requests, configure available time slots, manage interview appointments and track interview status from a centralized dashboard.' },
      { q: 'Are previous interview records retained after rescheduling?', a: 'Yes. Novara updates the interview date and time without removing previous scheduling records. Recruiters can access earlier appointments and review changes in the interview history.' },
      { q: 'Can recruiters view scheduled interviews across multiple job listings?', a: 'Yes. Recruiters and hiring managers can view all scheduled interviews from a single interview dashboard. They do not need to open individual job listings to check interview schedules.' },
      { q: 'Can recruiters filter interviews by date and status?', a: 'Yes. Recruiters can filter interviews by specific dates or date ranges. Interview status filters help them find upcoming, completed or rescheduled interviews.' },
      { q: 'How can interview scheduling software reduce recruitment workload?', a: 'An interview scheduling software automates scheduling requests and interview confirmations. Candidates select from available time slots, reducing the need for manual calls, repeated emails and individual scheduling arrangements.' },
      { q: 'Can I track interview status across multiple job openings?', a: 'Yes. Novara allows recruiters to monitor interview status across multiple job openings. This helps them identify pending scheduling requests and confirmed interviews that require further action.' },
      { q: 'Can interview scheduling software integrate with an applicant tracking system (ATS)?', a: 'Yes. Interview scheduling software can integrate with an ATS to connect candidate applications with interview schedules. Integration depends on the software and the ATS it supports. With Novara, recruiters can manage both processes within a single recruitment platform.' },
      { q: 'Why do companies need interview scheduling software?', a: 'Manual interview scheduling becomes difficult when companies recruit for multiple positions simultaneously. Interview scheduling software reduces coordination delays, simplifies calendar management and helps hiring teams maintain accurate interview records.' },
    ],
  },
  close: {
    title: 'Simplify Interview Scheduling with Novara',
    text: 'Let Novara automate interview scheduling while you focus on evaluating candidates. Manage interview appointments across all job openings without repeated calls or emails.',
    cta: { label: 'Book Demo', href: DEMO_HREF },
  },
};
