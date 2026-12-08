/**
 * JSON-LD for feature pages, from the marketing schema doc
 * (docs.google.com/document/d/1bO0KY_Sp13WxJZyNaRWabdzAWctT5HE8FMemEtaxNaQ).
 * Each entry is that page's whole graph. Feature pages pass it as jsonLd so nodes
 * that are not in the doc are not added.
 */
export const featureSchemas: Record<string, Record<string, unknown>[]> = {
  "job-management-software": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/job-management-software/#software",
      "name": "Novara Job Management Software",
      "url": "https://novara.my/features/job-management-software/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Recruitment Software",
      "operatingSystem": "Web browser",
      "description": "Novara is an AI-powered job management software for recruitment teams. Create and publish job posts, configure custom hiring funnels, manage open positions, screen resumes using AI match scores, and automate interview invitations and scheduling from one centralized recruitment platform.",
      "keywords": "job management software, recruitment job management software, job posting software, hiring workflow software, hiring pipeline management, recruitment automation, AI recruitment software, applicant tracking system",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, human resources departments, talent acquisition teams and hiring managers."
      },
      "featureList": [
        "Structured job creation: Add job titles, descriptions, locations, employment types, competencies and screening questions.",
        "Custom hiring funnels: Create job-specific hiring workflows or use existing hiring funnel templates.",
        "Job post publishing: Review, save as draft and publish job openings to the career page.",
        "Centralized job management dashboard: Monitor open positions and the status of published job posts in one place.",
        "AI-powered resume screening: Compare candidate resumes against job requirements and generate AI match scores.",
        "Candidate review queue: Rank applicants based on their job match scores to help recruiters prioritize suitable candidates.",
        "Automated interview invitations: Send interview invitations to selected candidates through email.",
        "Automated interview scheduling: Assign interview slots based on calendar availability and allow candidates to confirm or reschedule.",
        "Recruitment workflow automation: Connect job creation, candidate screening, shortlisting and interview scheduling in one workflow.",
        "Customizable hiring stages: Configure recruitment stages and automation settings according to individual job requirements."
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "Novara is an AI-powered recruitment platform that helps hiring teams manage job postings, screen candidates, conduct interviews and streamline recruitment workflows."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/job-management-software/#faq",
      "url": "https://novara.my/features/job-management-software/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is job management software in recruitment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Job management software helps recruiters create job posts and manage the recruitment process for each open position. It allows hiring teams to track applications, manage hiring stages and monitor candidate screening progress from application to interview."
          }
        },
        {
          "@type": "Question",
          "name": "How do I create a job post in Novara?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enter the job details and requirements, then set up your hiring funnel. Review the information and publish the job post. You can also save a job post as a draft and publish it later."
          }
        },
        {
          "@type": "Question",
          "name": "Can I customize the hiring funnel for each job?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can customize hiring stages and automation settings based on the requirements of each position. You can also use existing hiring funnel templates to avoid repeated workflow setup."
          }
        },
        {
          "@type": "Question",
          "name": "Can candidates schedule their own interviews?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, candidates can schedule their own interviews. Novara's built-in interview scheduling system automatically assigns interview slots based on calendar availability. Candidates receive an interview invitation via email and can confirm or reschedule their assigned slot."
          }
        },
        {
          "@type": "Question",
          "name": "How is Novara different from a traditional applicant tracking system?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A traditional applicant tracking system primarily manages job applications and tracks candidate progress. Novara uses AI resume screening to evaluate applicants against job requirements and automatically rank them with job match scores in the review queue. After candidate shortlisting, Novara sends interview invitations and assigns interview slots automatically based on calendar availability. This allows recruiters to focus on evaluating only qualified candidates."
          }
        }
      ]
    }
  ],
  "ai-resume-screening-software": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/ai-resume-screening-software/#software",
      "name": "AI Resume Screening Software for Recruiters",
      "url": "https://novara.my/features/ai-resume-screening-software/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "AI Recruitment Software",
      "operatingSystem": "Web browser",
      "description": "Simplify candidate shortlisting with AI resume screening software. Automate CV reviews, match skills to job requirements and identify top candidates faster.",
      "keywords": "AI resume screening software, automated resume screening, AI resume parsing, AI resume matching, candidate screening software, AI candidate screening, job match score, job fit score, resume ranking software, applicant screening software",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, human resources departments, talent acquisition teams and hiring managers."
      },
      "featureList": [
        "AI resume parsing: Extract candidate information, including skills, experience and education, from resumes and organize it into structured candidate profiles.",
        "Portfolio analysis: Analyze candidate portfolios alongside resumes to identify relevant skills, experience and supporting work evidence.",
        "Semantic resume matching: Match candidate skills and experience against job requirements using semantic matching rather than basic keyword matching.",
        "Requirement-based candidate matching: Compare candidate qualifications against required and preferred job criteria.",
        "Job Match Score: Generate job match scores to help recruiters identify relevant applicants based on job requirements.",
        "AI Job Fit Score: Evaluate candidate suitability using skills, experience, qualifications and portfolio evidence.",
        "Score breakdown: Highlight matching criteria and missing qualifications to help recruiters understand candidate evaluation results.",
        "Automated candidate ranking: Organize applicants into ranked candidate lists based on their job match and fit scores.",
        "Centralized candidate dashboard: Review candidate resumes, portfolios, screening scores and application statuses from one dashboard.",
        "Candidate shortlisting: Help recruiters prioritize suitable applicants for further evaluation and the next hiring stage.",
        "Hiring funnel integration: Connect candidate screening results with recruitment stages and monitor applicants throughout the hiring process.",
        "Human-led hiring decisions: Keep recruiters in control of candidate reviews, shortlisting and final hiring decisions."
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "AI recruiting software built for HR teams. Automate candidate sourcing, resume screening, and interview scheduling in one platform. Get started today."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/ai-resume-screening-software/#faq",
      "url": "https://novara.my/features/ai-resume-screening-software/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is AI resume screening software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI resume screening software analyzes resumes and portfolios, comparing candidates' skills and experience with job requirements. It generates job match and job fit scores to help recruiters prioritize applications instead of manually screening every resume."
          }
        },
        {
          "@type": "Question",
          "name": "Can AI resume screening replace recruiters?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No, automated resume screening can analyze qualifications, rank applicants and support shortlisting. Recruiters still review the results, verify candidate information and make the final hiring decisions."
          }
        },
        {
          "@type": "Question",
          "name": "Is AI resume screening biased?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI resume screening can produce biased results if the data or evaluation criteria contain bias. Using job-related evaluation criteria and maintaining human oversight can reduce the risk of biased decisions."
          }
        },
        {
          "@type": "Question",
          "name": "What is a red flag on a resume?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A resume red flag is information that needs verification, such as inconsistent employment dates, unsupported qualifications or conflicting work experience. Employment gaps and career changes are not necessarily red flags. Recruiters should verify concerns before rejecting an applicant."
          }
        }
      ]
    }
  ],
  "ai-interview-platform": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/ai-interview-platform/#software",
      "name": "AI Interview Platform for Candidate Assessment | Novara",
      "url": "https://novara.my/features/ai-interview-platform/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "AI Recruitment Software",
      "operatingSystem": "Web browser",
      "description": "Streamline your hiring process with an AI interview platform. Automate candidate interviews, evaluate responses and make faster, data-driven hiring decisions.",
      "keywords": "AI interview platform, AI interview software, automated interview software, AI candidate assessment, AI interview scoring, asynchronous video interview, AI interview questions, interview evaluation software, candidate evaluation software, automated candidate interviews",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, human resources departments, talent acquisition teams and hiring managers."
      },
      "featureList": [
        "Structured AI interviews: Create formal interviews based on job requirements, skills and evaluation criteria.",
        "Job-specific interview questions: Generate AI interview questions based on job descriptions, required skills and candidate experience.",
        "Custom interview questions: Edit, rearrange or delete AI-generated questions and add custom questions.",
        "Interview templates: Save structured interview templates for recurring and high-volume recruitment.",
        "Automated candidate invitations: Send interview links to shortlisted candidates through the hiring pipeline.",
        "Asynchronous video interviews: Allow candidates to complete interviews at their convenience across different time zones.",
        "Automated interview evaluation: Assess candidate responses against predefined scoring rubrics and job-specific competencies.",
        "Customizable evaluation rubrics: Create custom scoring criteria or edit AI-suggested evaluation criteria.",
        "Evidence-based AI interview scoring: Provide supporting evidence behind interview scores to help recruiters understand candidate performance.",
        "Overall and criterion-level scores: Review overall interview scores and individual competency scores to identify candidate strengths and skill gaps.",
        "Interview recordings and transcripts: Review recorded interviews and candidate responses alongside AI-generated scores.",
        "Recruiter comments and feedback: Add comments and share candidate assessments with hiring managers and interview panels.",
        "AI interview evaluation reports: Generate structured reports containing candidate summaries, overall scores, criterion-level scores, strengths, skill gaps and supporting evidence.",
        "Candidate comparison: Compare candidates for the same position using consistent interview questions and evaluation criteria.",
        "Human-led hiring decisions: Allow recruiters to review AI-generated evaluations, edit scores and make final hiring decisions.",
        "Integrated recruitment workflow: Manage job creation, resume screening, AI interviews and candidate evaluations within one recruitment platform.",
        "High-volume interview management: Conduct multiple asynchronous AI interviews without requiring recruiters to attend every interview individually."
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "AI recruiting software built for HR teams. Automate candidate sourcing, resume screening, and interview scheduling in one platform. Get started today."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/ai-interview-platform/#faq",
      "url": "https://novara.my/features/ai-interview-platform/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is an AI interview platform?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An AI interview platform conducts structured interviews and evaluates candidate responses against predefined criteria. It provides scores and evaluation reports to help recruiters assess and shortlist candidates."
          }
        },
        {
          "@type": "Question",
          "name": "How can AI automate the interview process?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI can generate job-specific interview questions, conduct interviews, evaluate candidate responses and produce evaluation reports. This reduces manual screening and interview scheduling."
          }
        },
        {
          "@type": "Question",
          "name": "Can AI interview multiple candidates simultaneously?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, AI interview software can perform multiple interviews without requiring a recruiter to attend each session. This is particularly useful for high-volume hiring."
          }
        },
        {
          "@type": "Question",
          "name": "Can AI interviews integrate with existing ATS software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, AI interview software can integrate with existing ATS software depending on the integration capabilities of the software. Novara has a built-in applicant tracking system (ATS) and supports importing candidate and job data from existing ATS platforms."
          }
        },
        {
          "@type": "Question",
          "name": "Does Novara help with AI hiring regulations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Novara supports responsible AI hiring through consistent evaluation criteria, explainable scoring and human oversight. However, employers remain responsible for meeting applicable AI hiring regulations."
          }
        },
        {
          "@type": "Question",
          "name": "Can candidates cheat with AI during interviews?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, candidates may use external AI tools to generate answers during interviews. Recruiters can review interview recordings and candidate responses to identify suspicious activity and conduct further assessments when necessary."
          }
        }
      ]
    }
  ],
  "anti-cheat-monitoring": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/anti-cheat-monitoring/#software",
      "name": "AI Interview Anti-Cheat Monitoring for Recruitment | Novara",
      "url": "https://novara.my/features/anti-cheat-monitoring/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "AI Interview Proctoring Software",
      "operatingSystem": "Web browser",
      "description": "Prevent cheating in AI interviews with real-time anti-cheat monitoring. Detects tab switching, multiple faces, and suspicious activity to ensure fair hiring.",
      "keywords": "AI interview proctoring software, anti-cheat monitoring software, AI interview cheating detection, interview integrity software, online interview monitoring, candidate monitoring software, interview fraud detection, AI interview monitoring, tab switching detection, multiple face detection, candidate assessment integrity",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, human resources departments, talent acquisition teams, hiring managers and recruitment agencies."
      },
      "featureList": [
        "Browser tab switching detection: Monitor when candidates leave the interview browser tab and record the frequency and duration of tab switches.",
        "Timestamped tab activity: Maintain timestamped records of tab switching events for targeted recruiter review.",
        "Full-screen exit monitoring: Detect and record when candidates exit full-screen interview mode.",
        "Window focus monitoring: Track focus changes and review potential access to other applications or browser windows.",
        "Copy-and-paste activity tracking: Record when candidates paste text into interview answer fields instead of typing responses.",
        "Clipboard activity monitoring: Identify copy-and-paste events and provide activity logs for recruiter investigation.",
        "Camera status monitoring: Detect when a candidate's camera is turned off, blocked or disconnected during an interview.",
        "Camera permission alerts: Identify interruptions caused by device or browser camera permission changes.",
        "Multiple-face detection: Identify interview frames containing more than one visible face to help detect potential impersonation or external assistance.",
        "Extra person detection: Flag potential in-room coaching or unauthorized assistance during online interviews.",
        "Eye-gaze monitoring: Track gaze direction and repeated looking-away behaviour during candidate interviews.",
        "Head position monitoring: Highlight unusual head movements and gaze patterns that may indicate potential use of external notes or a second screen.",
        "Suspicious activity alerts: Flag potentially concerning interview events and record them with timestamps.",
        "Interview evidence review: Allow recruiters to examine flagged activities alongside related interview recordings.",
        "Centralized interview integrity reports: Present monitoring events and supporting evidence in an organized interview report.",
        "Candidate consent and transparency: Inform candidates about monitoring activities before interviews and obtain consent.",
        "Human-led integrity decisions: Allow recruiters to review suspicious events in context and decide whether to proceed, investigate further or request another interview.",
        "Role-based access control: Restrict access to sensitive interview records and monitoring evidence to authorized users.",
        "Consistent monitoring at scale: Apply consistent interview integrity checks across candidates during high-volume recruitment."
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "Novara is an AI recruiting software that combines an applicant tracking system, resume screening, candidate matching, and AI interviews."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/anti-cheat-monitoring/#faq",
      "url": "https://novara.my/features/anti-cheat-monitoring/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does Novara automatically reject flagged candidates?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Novara flags suspicious activity for recruiter review. Recruiters examine the evidence and decide whether to proceed with the candidate, request another interview or investigate further."
          }
        },
        {
          "@type": "Question",
          "name": "Can Novara detect someone else helping off-camera or a second device?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Novara flags repeated gaze shifts, unusual head movements and multiple visible faces that may indicate external assistance. Recruiters can review these signals to investigate potential off-camera coaching or second-device usage, even when the source is not directly visible."
          }
        },
        {
          "@type": "Question",
          "name": "What evidence does a recruiter see for each flag?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Recruiters can see what activity was flagged, the flagged time and the related interview recording. This helps them understand the context in which the event occurred."
          }
        },
        {
          "@type": "Question",
          "name": "Is Novara's monitoring compliant with privacy laws like GDPR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Novara is GDPR compliant and follows data privacy requirements when processing candidate interview data. Role-based access control allows access to interview records and monitoring evidence only for authorized users."
          }
        },
        {
          "@type": "Question",
          "name": "What is an AI proctored interview?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "An AI proctored interview is an online interview session that uses software to track candidates' activity to detect signs of cheating. Suspicious events are recorded for recruiters to review."
          }
        },
        {
          "@type": "Question",
          "name": "How does AI identify suspicious candidate behaviour?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI interview monitoring detects browser tab switches, full-screen exits, copy-and-paste activity, camera interruptions, multiple faces and repeated gaze changes. These activities are identified as areas for concern but are not evidence of cheating."
          }
        }
      ]
    }
  ],
  "interview-scheduling-software": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/interview-scheduling-software/#software",
      "name": "Interview Scheduling Software to Automate Hiring | Novara",
      "url": "https://novara.my/features/interview-scheduling-software/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Recruitment Software",
      "operatingSystem": "Web browser",
      "description": "Manage interview bookings, recruiter availability and candidate schedules with interview scheduling software designed to simplify coordination and streamline hiring.",
      "keywords": "interview scheduling software, automated interview scheduling, recruitment scheduling software, candidate interview scheduling, interview management software, interview scheduling system, automated interview invitations, candidate scheduling software, recruitment automation",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, human resources departments, talent acquisition teams and hiring managers."
      },
      "featureList": [
        "Automated interview scheduling: Assign interview slots based on interviewer and candidate calendar availability.",
        "Automated interview invitations: Send interview invitations to shortlisted candidates through email.",
        "Candidate interview scheduling: Allow candidates to confirm or reschedule their assigned interview slots.",
        "Calendar availability coordination: Use calendar availability to help identify suitable interview times.",
        "Interview scheduling automation: Reduce manual communication and coordination between recruiters, candidates and interviewers.",
        "Candidate notifications: Notify candidates about their scheduled interviews and provide relevant interview details.",
        "Interview rescheduling: Allow candidates to request or select alternative interview times when their availability changes.",
        "Centralized interview management: Manage interview schedules and candidate information within the recruitment platform.",
        "Recruitment pipeline integration: Connect interview scheduling with candidate shortlisting and the wider hiring workflow.",
        "Multiple interview management: Support interview coordination for multiple candidates during recruitment.",
        "Time zone coordination: Help coordinate interview availability for candidates and recruiters working across different time zones.",
        "Recruiter-controlled scheduling: Allow recruiters to manage interview assignments and coordinate the interview process."
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "Novara is an AI-powered recruitment platform that helps hiring teams manage job postings, screen candidates, conduct interviews and streamline recruitment workflows."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/interview-scheduling-software/#faq",
      "url": "https://novara.my/features/interview-scheduling-software/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is interview scheduling software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Interview scheduling software helps recruiters coordinate interviews by managing candidate availability, assigning interview slots and sending interview invitations. It reduces manual scheduling tasks and helps hiring teams organize interviews more efficiently."
          }
        },
        {
          "@type": "Question",
          "name": "How does automated interview scheduling work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Automated interview scheduling uses calendar availability to identify suitable interview times. Recruiters can assign interview slots, send invitations to candidates and allow them to confirm or reschedule their interviews."
          }
        },
        {
          "@type": "Question",
          "name": "Can candidates reschedule their interviews?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Candidates can reschedule their assigned interview slots when their availability changes, helping recruiters reduce scheduling conflicts and unnecessary back-and-forth communication."
          }
        },
        {
          "@type": "Question",
          "name": "How does interview scheduling software help recruiters?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Interview scheduling software reduces manual coordination, automates interview invitations and helps recruiters manage candidate availability. This allows hiring teams to spend less time arranging interviews and more time evaluating candidates."
          }
        },
        {
          "@type": "Question",
          "name": "Can interview scheduling software support remote recruitment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Interview scheduling software helps coordinate interviews between recruiters and candidates in different locations. Calendar availability and time zone coordination make it easier to arrange interviews for distributed hiring teams."
          }
        },
        {
          "@type": "Question",
          "name": "Can interview scheduling be integrated into an applicant tracking system?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Integrating interview scheduling into an applicant tracking system connects interview coordination with candidate records and recruitment stages, allowing recruiters to manage the hiring process from one platform."
          }
        }
      ]
    }
  ],
  "candidate-experience-software": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/candidate-experience-software/#software",
      "name": "Candidate Experience Software to Engage Top Talent | Novara",
      "url": "https://novara.my/features/candidate-experience-software/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Recruitment Software",
      "operatingSystem": "Web browser",
      "description": "Improve every stage of hiring with candidate experience software. Simplify applications, keep candidates informed and create a smoother recruitment journey.",
      "keywords": "candidate experience software, candidate experience platform, candidate portal software, candidate engagement software, recruitment candidate portal, applicant experience software, candidate application tracking, candidate self-service portal, recruitment software, applicant tracking system",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, human resources departments, talent acquisition teams, hiring managers and recruitment agencies."
      },
      "featureList": [
        "Candidate self-registration: Allow candidates to register accounts using basic personal information and complete onboarding independently.",
        "Candidate account management: Provide secure candidate login and a personalized account for managing recruitment activities.",
        "Job search and discovery: Allow candidates to browse available job openings and search for relevant opportunities.",
        "Job details and requirements: Enable candidates to review job descriptions and requirements before submitting applications.",
        "Personalized job recommendations: Recommend relevant job opportunities based on candidate profiles and skills.",
        "Candidate profile management: Allow applicants to maintain and reuse their existing candidate profiles when applying for different positions.",
        "Reusable resume uploads: Enable candidates to apply using previously uploaded resumes without repeatedly entering the same information.",
        "Online job applications: Provide a centralized application portal where candidates can submit applications for multiple open positions.",
        "Application history: Allow candidates to access and review their previously submitted job applications.",
        "Application status tracking: Display the current status of each application so candidates can follow their recruitment progress without contacting recruiters.",
        "Candidate notifications: Keep candidates informed about important recruitment updates and interview invitations.",
        "Interview invitation management: Allow candidates to receive interview notifications and view interview details directly from their accounts.",
        "Interview rescheduling access: Provide access to interview invitation details and available rescheduling options.",
        "Centralized candidate dashboard: Bring recommended jobs, submitted applications and interview invitations together in one dashboard.",
        "Recruitment workflow visibility: Connect candidate-facing application updates with the recruiter's applicant tracking workflow.",
        "Reduced recruiter follow-ups: Reduce repetitive application status enquiries through self-service candidate tracking.",
        "Candidate engagement management: Improve communication and visibility throughout the recruitment journey."
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "Novara is an AI-powered recruitment platform that helps hiring teams manage job postings, screen candidates, conduct interviews and streamline recruitment workflows."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/candidate-experience-software/#faq",
      "url": "https://novara.my/features/candidate-experience-software/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is candidate experience software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Candidate experience software helps businesses manage how candidates interact with their recruitment process. It provides a dedicated portal where candidates can find jobs, submit applications, track their application status and receive interview invitations."
          }
        },
        {
          "@type": "Question",
          "name": "Why is candidate experience important in recruitment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A positive candidate experience helps businesses attract and retain qualified applicants throughout the hiring process. Clear communication and easier job applications can reduce candidate drop-offs and improve employer reputation."
          }
        },
        {
          "@type": "Question",
          "name": "What is a candidate portal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A candidate portal is an online self-service platform where candidates can manage their profiles, browse job opportunities and submit applications. They can also access application updates and interview details through their accounts."
          }
        },
        {
          "@type": "Question",
          "name": "Can candidates track their application status?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Candidates can view the current status of each job application directly from their candidate dashboard. They do not need to contact recruiters for regular application updates."
          }
        },
        {
          "@type": "Question",
          "name": "How do candidates receive interview invitations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "When recruiters send an interview invitation, candidates receive a notification. Candidates can open their own dashboard to view the invitation and relevant interview details."
          }
        },
        {
          "@type": "Question",
          "name": "Is candidate experience software the same as an applicant tracking system?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. An applicant tracking system (ATS) helps recruiters manage job applications and candidate progress. Candidate experience software is designed to optimize the user experience of the applicants. Novara connects both functions within a single recruitment platform."
          }
        }
      ]
    }
  ],
  "recruitment-pipeline-management-software": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/recruitment-pipeline-management-software/#software",
      "name": "Recruitment Pipeline Management Software",
      "url": "https://novara.my/features/recruitment-pipeline-management-software/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Recruitment Pipeline Management Software",
      "operatingSystem": "Web browser",
      "description": "Candidate pipeline management software helps recruiters organize and track candidates across every hiring stage. Hiring teams can view the candidate's position in the recruitment pipeline, identify pending actions and prevent missed follow-ups.",
      "keywords": "recruitment pipeline management software, candidate pipeline management, candidate management, hiring pipeline, Kanban boards, candidate profiles, candidate resumes, candidate applications, candidate evaluation scores, recruitment dashboard",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, HR teams and hiring managers."
      },
      "featureList": [
        "Visualize Your Entire Recruitment Pipeline with Kanban Boards",
        "Drag and drop cards between stages.",
        "Spot bottlenecks at a glance.",
        "Keep recruiters and hiring managers aligned.",
        "Manage Candidate Profiles, Resumes, and Applications in One Place",
        "Access uploaded resumes.",
        "Review job application details.",
        "Check candidate evaluation scores.",
        "Track Candidate Progress Across Every Hiring Stage",
        "Track AI interview requests.",
        "Review prescheduled interviews.",
        "Monitor completed interviews.",
        "Organize and Filter Candidates by Job Opening",
        "Switch between job openings.",
        "Compare applicants against role requirements.",
        "Reduce unnecessary scrolling.",
        "Review Candidate Evaluation Scores Alongside Hiring Status",
        "Review assessment evidence before advancing candidates.",
        "Identify candidates needing further assessment.",
        "Discuss borderline scores with hiring managers.",
        "Keep Candidate Application Status Organized Throughout Recruitment",
        "Prioritize pending application reviews.",
        "Avoid duplicate follow-ups.",
        "Keep candidates informed.",
        "Set Up a Job Opening and Hiring Stages",
        "Bring Candidates and Applications into the Pipeline",
        "Review Resumes and Evaluate Candidates",
        "Move Candidates Through Each Stage",
        "Track Progress and Make Hiring Decisions",
        "Visual Hiring Pipeline",
        "Complete Candidate Profiles",
        "Clear Progress Tracking",
        "Job-Based Organization",
        "Scores and Status Together",
        "Organized Application Status"
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "Resume screening, AI interviews and your hiring pipeline in one platform."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/recruitment-pipeline-management-software/#faq",
      "url": "https://novara.my/features/recruitment-pipeline-management-software/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is candidate pipeline management?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Candidate pipeline management is the process of organizing, tracking and managing candidates throughout recruitment. It helps recruiters to keep track of applications, track the applicant's progression and ensure applicants are not overlooked during the hiring process."
          }
        },
        {
          "@type": "Question",
          "name": "What are the stages of a candidate pipeline?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A typical candidate pipeline includes application, resume screening, shortlisting, interviews, candidate evaluation, job offer and hiring. Recruiters can set the stages of hiring to suit the needs of the job and the recruitment process."
          }
        },
        {
          "@type": "Question",
          "name": "How can recruiters track candidates at each hiring stage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Recruiters can use a visual Kanban board and recruitment dashboard to track candidate progress. Novara displays candidate profiles, application status, evaluation scores and current hiring stages within a centralized platform."
          }
        },
        {
          "@type": "Question",
          "name": "How can recruiters automate candidate pipeline management?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Recruiters can automate resume screening, interview scheduling and candidate evaluation using recruitment pipeline management software like Novara. This reduces manual work while keeping recruiters in control of candidate progression and hiring decisions."
          }
        },
        {
          "@type": "Question",
          "name": "How can you identify and fix recruitment pipeline bottlenecks?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Track the number of candidates on each stage of the hiring process to find out where the applications are slowing down. Review the causes of delays, such as pending resume reviews or unscheduled interviews. Prioritize those tasks to keep candidates moving through the recruitment pipeline."
          }
        },
        {
          "@type": "Question",
          "name": "How can AI improve candidate pipeline visibility and efficiency?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI-powered recruitment software helps recruiters evaluate resumes, conduct interviews and generate candidate evaluation scores. Novara brings these results into the candidate pipeline, helping hiring teams identify suitable applicants and make hiring decisions without reviewing every application manually."
          }
        }
      ]
    }
  ],
  "career-page-builder": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/career-page-builder/#software",
      "name": "Career Page Builder for Engaging Candidate Experiences | Novara",
      "url": "https://novara.my/features/career-page-builder/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Recruitment Software",
      "operatingSystem": "Web browser",
      "description": "A career page builder helps recruiters and small hiring teams to create a branded career page and publish job listings without a developer. It ensures a consistent employer brand throughout your careers site, shared career links and recruitment emails.",
      "keywords": "career page builder, recruitment career page, branded career page, career site builder, employer branding, recruitment branding, job application links, recruitment email templates, career page software, recruitment software",
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruiters, small hiring teams and HR managers."
      },
      "featureList": [
        "Create a Branded Career Page With No Coding Required",
        "Customize your logo, brand colors and banner image.",
        "Add your company description and job listings.",
        "Keep the page mobile-friendly.",
        "Embed Your Career Page on Your Website With a Simple Code Snippet",
        "Copy the career page embed code.",
        "Paste the snippet to create a careers landing page.",
        "Keep job listings automatically updated.",
        "Share Job Openings with Direct Application Links",
        "Open the job and copy its URL.",
        "Share via email, social media, messaging apps or employee referrals.",
        "Receive applications directly through Novara.",
        "Customize Recruitment Emails with Editable Templates",
        "Personalize recruitment email templates.",
        "Customize the wording to match your brand's tone of voice.",
        "Reuse templates for recurring candidate communications.",
        "Manage Candidate and Team Invitations Through Email",
        "Send interview invitations with relevant instructions.",
        "Let candidates access their interview details.",
        "Invite recruiters and hiring managers via email.",
        "Set Up Your Career Page Branding",
        "Set up your logo, company colours and company details in the career page settings to represent your employer brand.",
        "Add and Publish Your Job Openings",
        "Create and publish job openings so that candidates can see available positions on your career page.",
        "Embed the Page or Share Job Links",
        "Include the embed code on your company's website or share the direct application links to attract potential candidates.",
        "Send Recruitment Emails and Invite Your Team",
        "Customize email templates and manage invitations to keep candidates and hiring team members connected.",
        "No Developer Needed",
        "Build and update your career page without coding or technical assistance.",
        "Consistent Employer Branding",
        "Maintain your brand identity across career pages and recruitment emails.",
        "Flexible Job Sharing",
        "Embed your career page on your website or share direct application links.",
        "Editable Recruitment Email Templates",
        "Personalize reusable email templates to match your company's tone of voice.",
        "Easy Team Invitations",
        "Invite hiring managers and team members to collaborate through email.",
        "Built for Small Hiring Teams",
        "Manage career pages and recruitment communications without jumping between multiple tools."
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "Resume screening, AI interviews and your hiring pipeline in one platform."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/career-page-builder/#faq",
      "url": "https://novara.my/features/career-page-builder/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a career page builder, and how does it differ from a general website builder?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A career page builder is a solution for building a company career site, posting job opportunities and accepting candidate applications. Unlike a general website builder, it is specifically designed for candidate recruitment and employer branding."
          }
        },
        {
          "@type": "Question",
          "name": "How does a career page builder support employer branding?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A career page builder allows companies to customize their logo, brand colors, imagery and company description. It helps candidates understand the company's identity, culture and work environment before applying."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a career page builder, an ATS, and a job board?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A career page builder creates a dedicated recruitment page for your company. An applicant tracking system (ATS) manages applications and candidate progress throughout the hiring process. A job board helps to advertise job vacancies to a larger audience of individuals looking for employment."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to launch a basic branded career page?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The setup time for a basic branded career page depends on your branding materials and job listings. With a no-code career page builder like Novara, recruiters can easily build and publish a career page without waiting for a developer."
          }
        },
        {
          "@type": "Question",
          "name": "What should a small business put on its career page?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A small business should include its company introduction, workplace culture, employee benefits, open positions and clear application instructions. The career page should also be mobile-friendly and easy to navigate."
          }
        },
        {
          "@type": "Question",
          "name": "Is the career page included in my Novara plan?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Check your Novara subscription details or contact the sales team to confirm career page builder availability under your plan."
          }
        }
      ]
    }
  ],
  "secure-recruitment-platform": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/features/secure-recruitment-platform/#software",
      "name": "Secure Recruitment Platform with Team and Access Controls | Novara",
      "url": "https://novara.my/features/secure-recruitment-platform/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Recruitment Software",
      "operatingSystem": "Web browser",
      "description": "Novara is a secure recruitment platform where you decide who joins your recruitment team and what each person sees. Role-based permissions control is managed from a single admin dashboard. The candidate information for each company remains isolated from the other accounts.",
      "keywords": [
        "secure recruitment platform",
        "recruitment platform access control",
        "role-based access control",
        "recruitment team management",
        "multi-tenant recruitment platform",
        "recruitment software security",
        "company data isolation",
        "AI provider configuration"
      ],
      "audience": {
        "@type": "Audience",
        "audienceType": "Recruitment agencies, employers, recruiters, hiring managers and platform administrators"
      },
      "featureList": [
        "Set Up Company Profiles and Recruitment Settings in One Place",
        "Keep company information up to date.",
        "Configure company-specific recruitment settings.",
        "Maintain separate company configurations.",
        "Invite and Manage Your Recruitment Team in One Place",
        "Send and manage team invitations.",
        "Track individual user status.",
        "Deactivate access when employees leave.",
        "Control Recruitment Platform Access with Role-Based Permissions",
        "Assign permissions based on job responsibilities.",
        "Apply the principle of least privilege.",
        "Prevent unauthorized access to recruitment data.",
        "Multi-Tenant Recruitment Platform: Keep Each Company's Data Isolated",
        "Separate candidate pools",
        "Private hiring pipelines",
        "Isolated resumes and files",
        "No cross-company search",
        "Configure Your Preferred AI Provider and Model",
        "Avoid dependency on a single AI provider.",
        "Select AI models based on recruitment needs.",
        "Align AI configuration with security policies.",
        "Oversee Companies, Users and Settings from a Central Admin Panel",
        "Oversee company configurations.",
        "Manage team access and role-based permissions.",
        "Review AI provider and model configurations.",
        "Secure Employer Registration and Account Login",
        "Verification at sign-up",
        "Encrypted password storage",
        "Self-service password reset",
        "Automatic session timeout",
        "Register Your Company Account",
        "Set Up Your Company Profile and Settings",
        "Invite Your Recruitment Team",
        "Assign Roles and Permissions",
        "Configure Your AI Provider",
        "Work in an Isolated Company Workspace"
      ],
      "publisher": {
        "@type": "Organization",
        "name": "Novara",
        "url": "https://novara.my/",
        "description": "Resume screening, AI interviews and your hiring pipeline in one platform."
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/features/secure-recruitment-platform/#faq",
      "url": "https://novara.my/features/secure-recruitment-platform/",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What makes a recruitment platform secure?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A secure recruitment platform controls who gets in and what each user can see. It also separates each company's candidate data from the others, ensuring that no company can see another company's candidate records. Novara does this with authenticated login, team invitations, role-based permissions and data isolation."
          }
        },
        {
          "@type": "Question",
          "name": "What is role-based access control in recruitment software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Role-based access control (RBAC) gives users permissions based on their role, not one by one. A recruiter and a hiring manager can each see different modules. When someone's job changes, their role is updated instead of editing every setting."
          }
        },
        {
          "@type": "Question",
          "name": "Can I control what each recruiter or hiring manager can see?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Admins use a permission matrix to decide what each role can view, create, edit or manage. After assigning a role, the assigned person will only see the different modules that are available in the role."
          }
        },
        {
          "@type": "Question",
          "name": "Can I choose which AI provider and model my team uses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can keep the default AI configuration or connect your own provider, such as OpenAI, Anthropic, Mistral or xAI, with your API key. Admins set the provider and model from AI Configuration Settings."
          }
        },
        {
          "@type": "Question",
          "name": "Does Novara offer company-specific file storage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Resumes and other files uploaded by a company stay inside that company's workspace. They're not accessible to users from other companies."
          }
        },
        {
          "@type": "Question",
          "name": "How do I get started with Novara?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Register your employer account, then set up your company profile and recruitment settings. Next, invite your team and assign their roles. If you want to see the setup first, book a demo."
          }
        },
        {
          "@type": "Question",
          "name": "How does Novara keep each company's data separate?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Companies are all tenants of the platform. Each candidate record, job, and file is associated with one company workspace, and access to them is validated for every request. A user in one company cannot access the data of another company."
          }
        }
      ]
    }
  ]
};
