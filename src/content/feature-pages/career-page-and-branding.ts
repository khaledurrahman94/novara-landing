import type { FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('career-page-and-branding', name, alt, width, height, 'png');

export const careerPageAndBranding: FeaturePageContent = {
  seo: {
    title: 'Career Page Builder for Engaging Candidate Experiences | Novara',
    description:
      'A career page builder helps recruiters and small hiring teams to create a branded career page and publish job listings without a developer.',
  },
  hero: {
    title: 'Career Page Builder for Engaging Candidate Experiences',
    text: 'A career page builder helps recruiters and small hiring teams to create a branded career page and publish job listings without a developer. It ensures a consistent employer brand throughout your careers site, shared career links and recruitment emails.',
    ctas: demoAndExplore('#branded-career-page'),
    visual: img('career-page', 'Career page setup with open roles for Automation QA Engineer and QA Engineer in Gaming, and options to add the page to a custom site, WordPress or Wix', 765, 632),
  },
  groups: [
    {
      id: 'branded-career-page',
      rows: [
        {
          title: 'Create a Branded Career Page With No Coding Required',
          text: 'The career page builder allows you to present your company and open positions on a branded career page. It can be created and maintained by recruiters without any developer knowledge through the no-code career page builder.',
          points: ['Customize your logo, brand colors and banner image.', 'Add your company description and job listings.', 'Keep the page mobile-friendly.'],
          side: 'left',
          visual: img('branded-career-page', 'Branded career page for Company A with a brand style panel for colors and logo, and open roles for Senior QA Engineer and Automation Engineer', 577, 433),
        },
      ],
    },
    {
      id: 'embed-career-page',
      rows: [
        {
          title: 'Embed Your Career Page on Your Website With a Simple Code Snippet',
          text: 'Anyone with access to edit your company website can use the career site landing page builder. No website? Share your career page link instead.',
          points: ['Copy the career page embed code.', 'Paste the snippet to create a careers landing page.', 'Keep job listings automatically updated.'],
          side: 'right',
          visual: img('embed-code', 'Embed code snippet pasted into a company website, showing open positions embedded by Novara', 577, 433),
        },
      ],
    },
    {
      id: 'job-links',
      rows: [
        {
          title: 'Share Job Openings with Direct Application Links',
          text: "A direct job application link leads candidates directly to a job's application page. Post job openings on several platforms and assist applicants with job applications without searching through job listings.",
          points: ['Open the job and copy its URL.', 'Share via email, social media, messaging apps or employee referrals.', 'Receive applications directly through Novara.'],
          side: 'left',
          visual: img('share-job-link', 'Direct application link for a Senior QA Engineer role, with copy link, share options and link activity', 577, 433),
        },
      ],
    },
    {
      id: 'email-templates',
      rows: [
        {
          title: 'Customize Recruitment Emails with Editable Templates',
          text: 'Maintain a consistent employer brand across your career page and candidate communication. Editable email templates can help recruiters save time from writing the same emails for each candidate.',
          points: ['Personalize recruitment email templates.', "Customize the wording to match your brand's tone of voice.", 'Reuse templates for recurring candidate communications.'],
          side: 'right',
          visual: img('email-template', 'Editable interview invite email template with merge variables for candidate name, job title and interview date', 577, 433),
        },
      ],
    },
    {
      id: 'email-invitations',
      rows: [
        {
          title: 'Manage Candidate and Team Invitations Through Email',
          text: 'Send interview invitations to shortlisted candidates and invite team members to collaborate on hiring. Interview details are available on each candidate invitation email.',
          points: ['Send interview invitations with relevant instructions.', 'Let candidates access their interview details.', 'Invite recruiters and hiring managers via email.'],
          ctas: demoAndExplore('#how-it-works'),
          side: 'left',
          visual: img('invitation-email', 'Invitation form to email a recruiter or candidate, with a list of accepted, pending and expired invitations', 577, 433),
        },
      ],
    },
  ],
  how: {
    title: 'How Novara Career Page and Branding Features Work?',
    intro: "The career site landing page builder allows recruiters to create and manage their careers site without coding. Here's how to build a career page and manage your recruitment communications.",
    steps: [
      { title: 'Set Up Your Career Page Branding', text: 'Set up your logo, company colours and company details in the career page settings to represent your employer brand.' },
      { title: 'Add and Publish Your Job Openings', text: 'Create and publish job openings so that candidates can see available positions on your career page.' },
      { title: 'Embed the Page or Share Job Links', text: "Include the embed code on your company's website or share the direct application links to attract potential candidates." },
      { title: 'Send Recruitment Emails and Invite Your Team', text: 'Customize email templates and manage invitations to keep candidates and hiring team members connected.' },
    ],
  },
  why: {
    title: 'Why Choose Novara for Career Page and Recruitment Branding?',
    text: 'Novara offers a career page builder that gives recruiters and HR managers control over their career page and recruitment communications. Small hiring teams can maintain brand consistency without relying on a dedicated web team.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'code', title: 'No Developer Needed', text: 'Build and update your career page without coding or technical assistance.' },
      { icon: 'palette', title: 'Consistent Employer Branding', text: 'Maintain your brand identity across career pages and recruitment emails.' },
      { icon: 'link', title: 'Flexible Job Sharing', text: 'Embed your career page on your website or share direct application links.' },
      { icon: 'mail', title: 'Editable Recruitment Email Templates', text: "Personalize reusable email templates to match your company's tone of voice." },
      { icon: 'users', title: 'Easy Team Invitations', text: 'Invite hiring managers and team members to collaborate through email.' },
      { icon: 'layers', title: 'Built for Small Hiring Teams', text: 'Manage career pages and recruitment communications without jumping between multiple tools.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      { q: 'What is a career page builder, and how does it differ from a general website builder?', a: 'A career page builder is a solution for building a company career site, posting job opportunities and accepting candidate applications. Unlike a general website builder, it is specifically designed for candidate recruitment and employer branding.' },
      { q: 'How does a career page builder support employer branding?', a: "A career page builder allows companies to customize their logo, brand colors, imagery and company description. It helps candidates understand the company's identity, culture and work environment before applying." },
      { q: 'What is the difference between a career page builder, an ATS, and a job board?', a: 'A career page builder creates a dedicated recruitment page for your company. An applicant tracking system (ATS) manages applications and candidate progress throughout the hiring process. A job board helps to advertise job vacancies to a larger audience of individuals looking for employment.' },
      { q: 'How long does it take to launch a basic branded career page?', a: 'The setup time for a basic branded career page depends on your branding materials and job listings. With a no-code career page builder like Novara, recruiters can easily build and publish a career page without waiting for a developer.' },
      { q: 'What should a small business put on its career page?', a: 'A small business should include its company introduction, workplace culture, employee benefits, open positions and clear application instructions. The career page should also be mobile-friendly and easy to navigate.' },
      { q: 'Is the career page included in my Novara plan?', a: 'Check your Novara subscription details or contact the sales team to confirm career page builder availability under your plan.' },
    ],
  },
  close: {
    title: 'Ready to Build Your Branded Career Page with Novara?',
    text: 'Create a branded career page, share job application links and personalize recruitment emails from one platform. Schedule a demo to experience the career page builder in your recruitment workflow.',
    cta: { label: 'Book Demo', href: DEMO_HREF },
  },
};
