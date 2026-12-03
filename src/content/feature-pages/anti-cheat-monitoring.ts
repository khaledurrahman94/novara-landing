import type { FeaturePageContent } from './types';
import { DEMO_HREF, demoAndExplore, featureShot } from './shared';

const img = (name: string, alt: string, width: number, height: number) => featureShot('anti-cheat-monitoring', name, alt, width, height);

export const antiCheatMonitoring: FeaturePageContent = {
  seo: {
    title: 'AI Interview Anti-Cheat Monitoring for Recruitment | Novara',
    keyword: 'Anti-Cheat Monitoring',
    description:
      'Prevent cheating in AI interviews with real-time anti-cheat monitoring. Detects tab switching, multiple faces, and suspicious activity to ensure fair hiring.',
  },
  hero: {
    // The doc has no hero heading for this page, so the existing one stays until the DM team supplies it.
    title: 'AI Interview Proctoring Software for Interview Integrity',
    text: "Anti-cheat monitoring tracks the candidate's activity while interacting with an AI interviewer during the interview. Novara's AI interview cheating detection flags activity which can suggest that someone is using an unauthorized AI tool, a second device or a proxy candidate. Each flag provides evidence for recruiter review, not automatic rejection.",
    ctas: demoAndExplore('#tab-switching'),
    visual: img('interview-monitoring', 'An AI interview under review: the candidate video with a session timeline beside integrity events such as tab switches and full-screen exits', 1528, 864),
  },
  groups: [
    {
      id: 'tab-switching',
      rows: [
        {
          title: 'Detect Tab Switching During AI Interviews',
          text: 'Novara employs Browser tab monitoring to identify when a candidate has exited the interview and is likely to be using AI tools or searching the web. Recruiters can review the frequency and duration of tab switches to distinguish accidental clicks from potentially suspicious activity.',
          points: ['Timestamped tab switching detection', 'Total tab switch count', 'Targeted review of flagged activity'],
          side: 'left',
          visual: img('tab-switching', 'Remote proctoring session with the candidate on webcam, live monitoring status and an activity log', 1600, 1230),
        },
      ],
    },
    {
      id: 'full-screen-exits',
      rows: [
        {
          title: 'Monitor Full-Screen Exits During Online Interviews',
          text: 'Full-screen mode keeps the interview in focus. Novara records exits that may indicate access to other applications or windows. Recruiters can review these exits alongside other signs of suspicious activity to assess potential unauthorized assistance.',
          points: ['Timestamped full-screen exit detection', 'Window focus review', 'Combined review with other online interview monitoring signals'],
          side: 'right',
          visual: img('fullscreen-exits', 'Full-screen mode timeline for an interview with one exit at 00:14:32, returned after 8 seconds', 1148, 482),
        },
      ],
    },
    {
      id: 'copy-paste',
      rows: [
        {
          title: 'Track Copy-and-Paste Activity During AI Interviews',
          text: 'Candidates may use ChatGPT or other generative AI tools to generate answers. Novara records when text is pasted into an answer field rather than typed.',
          points: ['Clipboard copy activity monitoring', 'Paste tracking for recruiter review', 'Compare flags with answer content'],
          side: 'left',
          visual: img('copy-paste', 'Interview review with the candidate video, alert logs and snapshots taken during the session', 1600, 1212),
        },
      ],
    },
    {
      id: 'camera-status',
      rows: [
        {
          title: 'Detect Camera Off or Blocked During Interviews',
          text: "Novara monitors the candidate's camera status to identify missing or obstructed video feeds. Technical problems may stop the webcam from working so recruiters can check flags on the camera before making a judgement.",
          points: ['Camera off detection', 'Device permission interruption alerts', 'Video evidence continuity monitoring'],
          side: 'right',
          visual: img('camera-status', 'Interview intelligence panel listing integrity signals such as tab changes, face out of view and multiple faces detected', 1600, 1183),
        },
      ],
    },
    {
      id: 'multiple-faces',
      rows: [
        {
          title: 'Detect Multiple Faces and Extra People in the Interview',
          text: 'Novara employs several face detection methods to mark frames captured by the webcam that contain more than one face. This helps recruiters identify potential cases of in-room coaching or impersonation during online interviews.',
          points: ['Extra person detection', 'Proxy candidate risk identification', 'Visual evidence of potential external assistance'],
          side: 'left',
          visual: img('multiple-faces', 'Interview video with candidate and device detection boxes, ID and photo verification, chat and alert logs', 1600, 1208),
        },
      ],
    },
    {
      id: 'focus-activity',
      rows: [
        {
          title: 'Track Eye Gaze and Looking-Away Behavior',
          text: 'Novara detects gaze shifts and highlights repeated gaze shifts on a candidate. Recruiters can review these patterns to distinguish natural eye movements from potential use of a second screen or external notes.',
          points: ['Gaze direction and head position monitoring', 'Possible second-screen usage', 'Potential reliance on notes or scripts'],
          ctas: [
            { label: 'Book a Demo', href: DEMO_HREF },
            { label: 'Explore Anti-Cheat Monitoring', href: '#how-it-works', variant: 'secondary' },
          ],
          side: 'right',
          visual: img('focus-looking-away', 'Focus summary for an interview: 92% on screen, looking away 3 times, and focus in 5-minute blocks', 1148, 462),
        },
      ],
    },
  ],
  how: {
    title: 'How Novara Anti-Cheat Monitoring Works?',
    intro:
      'The interview monitoring process runs alongside the AI interview without requiring constant supervision from the recruiter. Novara helps recruiters evaluate the integrity of the interview as well as candidate performance before shortlisting them.',
    steps: [
      { title: 'Start the AI Interview', text: 'Candidates join the interview after being informed about monitoring activities and providing consent.' },
      { title: 'Monitor Candidate Activity', text: 'Novara monitors browser tabs, full-screen exits, clipboard activity, camera status, visible faces and gaze direction.' },
      { title: 'Flag Suspicious Events', text: 'Detected events are flagged and logged with timestamps.' },
      { title: 'Review Interview Evidence', text: 'Recruiters access the interview report to examine flagged events in context.' },
      { title: 'Make a Hiring Decision', text: 'Recruiters decide whether to proceed, conduct another interview or follow up without automatic rejection.' },
    ],
  },
  why: {
    title: 'Why Hiring Teams Choose Novara for Interview Integrity?',
    text: 'Novara is an AI recruitment software integrated with interview integrity monitoring for secure AI interviewing. Hiring teams can maintain consistent evaluation standards with less manual supervision.',
    cta: { label: 'Book Now', href: DEMO_HREF },
    reasons: [
      { icon: 'shield', title: 'Built for AI Interviews', text: 'Built-in interview integrity software monitors candidate activity without requiring a human interviewer.' },
      { icon: 'eye', title: 'Evidence, Not Assumptions', text: 'Review flagged content and interview footage for evidence of misconduct and investigate flags and evidence.' },
      { icon: 'users', title: 'Recruiters Stay in Control', text: "Monitoring flags do not exclude candidates, they are used to aid the recruiter's decision making." },
      { icon: 'smile', title: 'Candidate-Friendly Monitoring', text: 'Keep candidates informed about monitoring activities before the interview begins.' },
      { icon: 'scale', title: 'Consistent Monitoring at Scale', text: 'Apply uniform anti-cheat checks across all candidates during high-volume hiring.' },
      { icon: 'lock', title: 'Candidate Data Privacy', text: 'Restrict access to sensitive interview records through role-based permissions.' },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions About Novara AI Anti Cheat Monitoring',
    items: [
      { q: 'Does Novara automatically reject flagged candidates?', a: 'No. Novara flags suspicious activity for recruiter review. Recruiters examine the evidence and decide whether to proceed with the candidate, request another interview or investigate further.' },
      { q: 'Can Novara detect someone else helping off-camera or a second device?', a: 'Yes, Novara flags repeated gaze shifts, unusual head movements and multiple visible faces that may indicate external assistance. Recruiters can review these signals to investigate potential off-camera coaching or second-device usage, even when the source is not directly visible.' },
      { q: 'What evidence does a recruiter see for each flag?', a: 'Recruiters will be able to see what activity was flagged, the flagged time and the related interview recording. This helps them understand the context in which the event occurred.' },
      { q: "Is Novara's monitoring compliant with privacy laws like GDPR?", a: 'Yes. Novara is GDPR compliant and follows data privacy requirements when processing candidate interview data. Role-based access control allows access of interview records and monitoring evidence to only authorized users.' },
      { q: 'What is an AI proctored interview?', a: "An AI proctored interview is an online interview session that uses software to track candidates' activity to detect signs of cheating. Suspicious events are recorded for recruiters to review." },
      { q: 'How does AI identify suspicious candidate behaviour?', a: 'AI interview monitoring detects browser tab switches, full-screen exits, copy-and-paste activity, camera interruptions, multiple faces and repeated gaze changes. These activities are identified as areas for concern but not evidence of cheating.' },
    ],
  },
  close: {
    title: 'Bring Greater Visibility to Every AI Interview',
    text: 'Assess candidates without manually monitoring every interview. Let Novara flag suspicious activity and provide the evidence your hiring team needs to make fair and informed hiring decisions.',
    cta: { label: 'Book a Demo', href: DEMO_HREF },
  },
};
