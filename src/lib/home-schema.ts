/**
 * JSON-LD for the home page only (`/`). Seo.astro uses it in place of the default graph, so the home page has one
 * Organization, one SoftwareApplication and one FAQPage. Feature pages use their own graph. Other pages keep the default graph from Seo.astro.
 */
export const homeSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://novara.my/#organization",
      "name": "Novara",
      "legalName": "Novara",
      "alternateName": "AI Recruiting Software to Automate Your Hiring",
      "url": "https://novara.my/",
      "logo": {
        "@id": "https://novara.my/brand/novara-full.svg#logo"
      },
      "image": {
        "@id": "https://novara.my/brand/novara-full.svg#logo"
      },
      "description": "Hire the right talent faster with AI recruiting software. Automate resume screening, interviews, candidate evaluation, and hiring workflows with Novara AI.",
      "slogan": "Resume screening, AI interviews and your hiring pipeline in one platform.",
      "foundingDate": "2026-11-17T13:42:00+05:45",
      "email": "dinno@novara.my",
      "telephone": "+601162677447",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "A-26-30, Neu Suites, 3rd Avenue",
        "addressLocality": "Kuala Lumpur, Malaysia",
        "addressRegion": "Selangor",
        "postalCode": "55000",
        "addressCountry": "MY"
      },
      "areaServed": "Worldwide",
      "brand": {
        "@type": "Brand",
        "@id": "https://novara.my/#brand",
        "name": "Novara",
        "logo": {
          "@id": "https://novara.my/brand/novara-full.svg#logo"
        }
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "sales",
          "email": "dinno@novara.my",
          "availableLanguage": [
            "English"
          ]
        },
        {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "dinno@novara.my",
          "availableLanguage": [
            "English"
          ]
        }
      ],
      "knowsAbout": [
        "AI recruiting software",
        "AI recruiting platform",
        "AI Recruitment automation"
      ]
    },
    {
      "@type": "ImageObject",
      "@id": "https://novara.my/brand/novara-full.svg#logo",
      "url": "https://novara.my/brand/novara-full.svg",
      "contentUrl": "https://novara.my/brand/novara-full.svg",
      "caption": "AI Recruitment Software"
    },
    {
      "@type": "WebSite",
      "@id": "https://novara.my/#website",
      "url": "https://novara.my/",
      "name": "Novara",
      "description": "AI recruiting software for sourcing, screening, and scheduling candidates.",
      "inLanguage": "en",
      "publisher": {
        "@id": "https://novara.my/#organization"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://novara.my/#webpage",
      "url": "https://novara.my/",
      "name": "AI Recruiting Software to Hire Top Talent Faster | Novara",
      "description": "Automate sourcing, screening, and scheduling with AI recruiting software. Cut time-to-hire and find the best candidates faster.",
      "inLanguage": "en",
      "isPartOf": {
        "@id": "https://novara.my/#website"
      },
      "about": {
        "@id": "https://novara.my/#software"
      },
      "primaryImageOfPage": {
        "@id": "https://novara.my/brand/novara-full.svg#logo"
      },
      "publisher": {
        "@id": "https://novara.my/#organization"
      },
      "dateModified": "2026-11-17T13:42:00+05:45"
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://novara.my/#software",
      "name": "Novara AI Recruiting Software",
      "alternateName": "Novara",
      "description": "Novara is web-based AI recruiting software that helps recruiters and HR teams automate candidate sourcing, resume screening, and interview scheduling.",
      "url": "https://novara.my/",
      "applicationCategory": "BusinessApplication",
      "applicationSubCategory": "Recruiting software",
      "operatingSystem": "Web-based",
      "inLanguage": "en",
      "keywords": "AI recruiting software, AI recruitment, resume screening, candidate sourcing, interview scheduling, talent acquisition software",
      "featureList": [
        "Authentication",
        "Company management",
        "User management",
        "Roles and permissions",
        "Job management",
        "Job activation",
        "AI job description",
        "Resume management",
        "Job Fit Score",
        "Candidate application",
        "Candidate dashboard",
        "Candidate management",
        "AI interview",
        "Recruiter-created MCQs",
        "Scenario / case questions",
        "Image-based questions",
        "Evaluation and scoring",
        "Interview scheduling",
        "Anti-cheat monitoring",
        "Recording and results",
        "Interview dashboard",
        "Pipeline and Kanban",
        "Career page",
        "Job sharing",
        "Email templates and invitations",
        "Admin panel",
        "AI configuration",
        "Multi-tenant data",
        "Client-wise storage",
        "Subscription management"
      ],
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Recruiters, HR teams, talent acquisition teams, and hiring managers"
      },
      "publisher": {
        "@id": "https://novara.my/#organization"
      },
      "provider": {
        "@id": "https://novara.my/#organization"
      },
      "creator": {
        "@id": "https://novara.my/#organization"
      },
      "mainEntityOfPage": {
        "@id": "https://novara.my/#webpage"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://novara.my/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How is Novara different from other AI recruiting software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Novara combines AI resume screening, Job Fit Scores, AI interviews, and anti-cheat monitoring in one platform. Instead of managing separate screening and assessment processes, recruiters can compare candidate suitability and interview performance in one place."
          }
        },
        {
          "@type": "Question",
          "name": "Does Novara decide who gets hired?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Novara does not decide who gets hired. Your hiring team always makes the final decision. Novara uses Job Fit Scores and AI interview evaluations to help recruiters assess candidates against job requirements. You review the results, conduct any additional interviews, and decide who gets hired."
          }
        },
        {
          "@type": "Question",
          "name": "How does Novara handle high-volume hiring?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Novara's applicant tracking system keeps every application organized. AI resume screening matches CVs against job requirements, while Job Fit Scores help prioritize suitable applicants. Then recruiters use AI interviews to assess selected candidates and narrow the shortlist. This helps recruiters identify suitable candidates and manage large applicant pools efficiently."
          }
        },
        {
          "@type": "Question",
          "name": "How long does it take to set up?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Novara's initial setup takes approximately 5–10 minutes, depending on your hiring requirements and the number of hiring stages. Simply create a job or upload a job description, and Novara automatically fills in the relevant fields. Review the job requirements, configure your hiring stages, and you're ready to publish your vacancy."
          }
        },
        {
          "@type": "Question",
          "name": "Can I integrate with job boards, calendars or our existing ATS?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Novara integrates with job boards like LinkedIn and Indeed to publish vacancies and manage applications in one place. Connect Google Calendar or Microsoft 365 to sync interview schedules, and use Zapier to connect other recruitment tools. You can also import candidate and job data from your existing ATS to make switching easier."
          }
        },
        {
          "@type": "Question",
          "name": "Is Novara suitable for a small team with no dedicated recruiter?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. With Novara, small businesses don't need a dedicated recruiter to manage hiring. Its applicant tracking system keeps applications organized. The AI resume screening and AI interviews reduce manual work. You can review candidate assessments and make hiring decisions without managing every step manually."
          }
        },
        {
          "@type": "Question",
          "name": "How much of my screening work will the AI take over?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Novara automates almost everything involved in initial candidate screening. AI resume screening matches CVs against job requirements and generates Job Fit Scores. AI interviews further reduce manual assessment to find qualified candidates. Thus, your recruiting team does the shortlisting and final hiring decisions."
          }
        },
        {
          "@type": "Question",
          "name": "Is our candidate data secure, private, and separate from other companies?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Novara protects candidate data through role-based access controls and security measures designed to prevent unauthorized access. The system allows you to control who can view applications and interview results. Our data security policies prohibit unauthorized access to another company's information. Our privacy policies also govern how candidate information is used, shared, and retained."
          }
        },
        {
          "@type": "Question",
          "name": "Can my whole hiring team use it?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. HR managers and recruiters can use Novara's applicant tracking system to review candidate assessments and track applicants in one hiring pipeline. Role-based access controls what each team member can view and collaborate on hiring decisions while protecting sensitive candidate information."
          }
        }
      ]
    }
  ]
};
