import { ONBOARDING_HREF, SIGN_IN_HREF } from '../home';
import type { Cta, FeaturePageContent } from './types';
import { DEMO_HREF, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('team-security-and-platform', name, alt, width, height, 'png');
const explore = (href: string): Cta => ({ label: 'Explore Platform Features', href, variant: 'secondary' });

export const teamSecurityAndPlatform: FeaturePageContent = {
  seo: {
    title: 'Secure Recruitment Platform with Team and Access Controls | Novara',
    description:
      'Novara is a secure recruitment platform where you decide who joins your recruitment team and what each person sees.',
  },
  hero: {
    title: 'Secure Recruitment Platform with Team and Access Controls',
    text: 'Novara is a secure recruitment platform where you decide who joins your recruitment team and what each person sees. Role-based permissions control is managed from a single admin dashboard. The candidate information for each company remains isolated from the other accounts.',
    ctas: [{ label: 'Book a Demo', href: DEMO_HREF }, explore('#company-settings')],
    visual: img('hiring-team-roles', 'Roles and permissions for a CompanyAdmin role, with access across job, candidate, interview, and dashboard modules', 579, 435),
  },
  groups: [
    {
      id: 'company-settings',
      rows: [
        {
          title: 'Set Up Company Profiles and Recruitment Settings in One Place',
          text: 'An admin sets up each agency or employer account as a company space, so each permission and candidate record is owned by a particular company. The admin then manages the company profile and recruitment settings.',
          points: ['Keep company information up to date.', 'Configure company-specific recruitment settings.', 'Maintain separate company configurations.'],
          side: 'left',
          visual: img('company-settings', 'Company A profile and recruitment preferences for interview duration, application review, AI resume screening, and auto-reply emails', 577, 433),
        },
      ],
    },
    {
      id: 'team-management',
      rows: [
        {
          title: 'Invite and Manage Your Recruitment Team in One Place',
          text: 'Admins invite recruiters and hiring managers through a team invitation link and assign roles before they join. If a person leaves, their account is disabled from user management and they will no longer have access to their candidate data.',
          points: ['Send and manage team invitations.', 'Track individual user status.', 'Deactivate access when employees leave.'],
          side: 'right',
          visual: img('user-management', 'Recruitment team list with invite by email, accepted and pending members, and options to edit, resend, or remove an invitation', 577, 433),
        },
      ],
    },
    {
      id: 'role-permissions',
      rows: [
        {
          title: 'Control Recruitment Platform Access with Role-Based Permissions',
          text: 'Role-based access control (RBAC) assigns permissions by role, not by person. In the Permission matrix, admins determine what each role is able to view, create, edit or manage. Thus, recruiters only get the access according to their job needs.',
          points: ['Assign permissions based on job responsibilities.', 'Apply the principle of least privilege.', 'Prevent unauthorized access to recruitment data.'],
          side: 'left',
          visual: img('permission-matrix', 'Roles and permissions for a CompanyAdmin role, with access across job, candidate, interview, and dashboard modules', 579, 435),
        },
      ],
    },
    {
      id: 'data-isolation',
      rows: [
        {
          title: "Multi-Tenant Recruitment Platform: Keep Each Company's Data Isolated",
          text: 'Multi-tenant recruitment platforms operate by each company being a different tenant within a single software. Each candidate record is associated with one company workspace and validated on each request.',
          points: ['Separate candidate pools', 'Private hiring pipelines', 'Isolated resumes and files', 'No cross-company search'],
          side: 'right',
          visual: img('data-isolation', 'Company A workspace with its own jobs, candidates, and interviews, while Company B and Company C stay locked', 577, 433),
        },
      ],
    },
    {
      id: 'ai-configuration',
      rows: [
        {
          title: 'Configure Your Preferred AI Provider and Model',
          text: 'Use the default AI configuration, or plug-in own AI provider (OpenAI, Anthropic etc.) by API key. You choose the AI model for recruitment tasks and the provider to handle the data of candidates.',
          points: ['Avoid dependency on a single AI provider.', 'Select AI models based on recruitment needs.', 'Align AI configuration with security policies.'],
          ctas: [explore('#how-it-works')],
          side: 'left',
          visual: img('ai-providers', 'AI configuration with a chosen provider, model, and verified API key', 577, 433),
        },
      ],
    },
    {
      id: 'platform-admin',
      rows: [
        {
          title: 'Oversee Companies, Users and Settings from a Central Admin Panel',
          text: 'The central admin panel offers a super admin a single view of all companies for platform administration. With this recruitment admin dashboard, you can see pending invites, or even outdated settings without changing accounts.',
          points: ['Oversee company configurations.', 'Manage team access and role-based permissions.', 'Review AI provider and model configurations.'],
          side: 'right',
          visual: img('admin-roles', 'Platform admin console with companies, users and roles, plans and billing, audit logs, and system status', 577, 433),
        },
      ],
    },
    {
      id: 'employer-accounts',
      rows: [
        {
          title: 'Secure Employer Registration and Account Login',
          text: "Employer registration takes an email and your company name, and creates a separate employer account. Returning users authenticate at each recruitment platform login and land in their own company's workspace.",
          points: ['Verification at sign-up', 'Encrypted password storage', 'Self-service password reset', 'Automatic session timeout'],
          ctas: [
            { label: 'Sign In', href: SIGN_IN_HREF },
            { label: 'Sign up', href: ONBOARDING_HREF, variant: 'secondary' },
          ],
          side: 'left',
          visual: img('employer-login', 'Novara sign-in with email and password, plus Google, LinkedIn, and a link to sign up', 579, 435),
        },
      ],
    },
  ],
  how: {
    title: "How Novara's Team, Access and Data Controls Work",
    intro: "Here's how Novara recruitment platform access control works during onboarding, from registering your company to hiring in your own workspace.",
    steps: [
      { title: 'Register Your Company Account', text: 'Create your employer account with an email and your company name.' },
      { title: 'Set Up Your Company Profile and Settings', text: 'Add company information and the process your team will use for recruiting.' },
      { title: 'Invite Your Recruitment Team', text: 'Send invitation links to recruiters and hiring managers you want on board.' },
      { title: 'Assign Roles and Permissions', text: 'Set module-level permissions for each role, so access matches the job.' },
      { title: 'Configure Your AI Provider', text: 'Keep the default AI setup or connect your preferred provider and model.' },
      { title: 'Work in an Isolated Company Workspace', text: "Your team hires inside a workspace other companies can't see or access." },
    ],
  },
  why: {
    title: 'Why Choose Novara as Your Secure Recruitment Platform?',
    text: 'Novara is a secure recruitment software solution that gives admins control over who joins the platform and what each user can access. As a recruitment platform for agencies, it keeps clients recruitment data in a separate workspace to prevent unauthorized access across multiple company accounts.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'key', title: 'Role-Based Permissions', text: 'Every team member works with access set by their role.' },
      { icon: 'shield', title: 'Separated Company Data', text: "Candidate records from one company never appear in another's workspace." },
      { icon: 'grid', title: 'One Dashboard for Teams and Settings', text: 'Manage team invitations and company settings from the same admin panel.' },
      { icon: 'cpu', title: 'Flexible AI Provider Choice', text: 'Run recruitment AI on the provider and model your team prefers.' },
      { icon: 'users', title: 'Faster Team Onboarding', text: 'Invite new team members with their role already assigned.' },
      { icon: 'building', title: 'Clear Admin Control', text: 'Admins deactivate departing users, and monitor the status of all accounts.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    items: [
      {
        q: 'What makes a recruitment platform secure?',
        a: "A secure recruitment platform controls who gets in and what each user can see. It also separates each company's candidate data from the others, ensuring that no company can see another company's candidate records. Novara does this with authenticated login, team invitations, role-based permissions and data isolation.",
      },
      {
        q: 'What is role-based access control in recruitment software?',
        a: "Role-based access control (RBAC) gives users permissions based on their role, not one by one. A recruiter and a hiring manager can each see different modules. When someone's job changes, their role is updated instead of editing every setting.",
      },
      {
        q: 'Can I control what each recruiter or hiring manager can see?',
        a: 'Yes. Admins use a permission matrix to decide what each role can view, create, edit or manage. After assigning a role, the assigned person will only see the different modules that are available in the role.',
      },
      {
        q: 'Can I choose which AI provider and model my team uses?',
        a: 'Yes. You can keep the default AI configuration or connect your own provider, such as OpenAI, Anthropic, Mistral or xAI, with your API key. Admins set the provider and model from AI Configuration Settings.',
      },
      {
        q: 'Does Novara offer company-specific file storage?',
        a: "Yes. Resumes and other files uploaded by a company stay inside that company's workspace. They're not accessible to users from other companies.",
      },
      {
        q: 'How do I get started with Novara?',
        a: 'Register your employer account, then set up your company profile and recruitment settings. Next, invite your team and assign their roles. If you want to see the setup first, book a demo.',
      },
      {
        q: 'How does Novara keep each company\'s data separate?',
        a: 'Companies are all tenants of the platform. Each candidate record, job, and file is associated with one company workspace, and access to them is validated for every request. A user in one company cannot access the data of another company.',
      },
    ],
  },
  close: {
    title: 'Manage Your Recruitment Team, Data and AI from One Platform',
    text: "Control who joins your recruitment team and what each person can access, while every company's data stays in its own workspace. Request a demo to see how the setup fits your hiring process.",
    cta: { label: 'Book a Demo', href: DEMO_HREF },
  },
};
