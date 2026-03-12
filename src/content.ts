export const content = {
  name: "Devender Kumar",
  title: "Full Stack Developer",
  location: "Bengaluru",
  phone: "+91 8375069407",
  email: "devender00999@gmail.com",
  linkedin: "linkedin.com/in/devender00999",
  summary:
    "Full stack developer focused on building fast, scalable, and polished product experiences. I’ve shipped high-usage internal tools, led migrations, and love improving UX with thoughtful architecture, reliable APIs, and delightful UI details.",
  experience: [
    {
      role: "Lead Software Engineer",
      company: "Rubick.ai",
      start: "03/2025",
      end: "Present",
      bullets: [
        "Owned end-to-end development and continuous improvement of a high-usage module serving 100+ daily users, driving architectural updates and UI/UX refinements.",
        "Migrated 200+ users from a legacy system to a new scalable platform, improving usability and reducing manual steps by 30–40%.",
        "Refactored major UI components for clarity, responsiveness, and maintainability—reducing friction across workflows.",
        "Collaborated with designers and end-users to iterate on UX and deliver usability improvements aligned with business goals.",
        "Integrated an internal chatbot to explore the tool via natural language, executing embedded formulas and business logic."
      ]
    },
    {
      role: "SDE 2",
      company: "Rubick.ai",
      start: "07/2024",
      end: "02/2025",
      bullets: [
        "Built and improved core tools (Excel-like editor) and a single view with Auto-Save and Auto-Next navigation—reducing writer time and preventing data loss.",
        "Contributed to org-level features: persistent user configs, org switching, writer-editor workflow enhancements, and bin-level statistical insights.",
        "Delivered 12+ pixel-perfect UI components with 100% design accuracy."
      ]
    },
    {
      role: "SDE 1",
      company: "Rubick.ai",
      start: "01/2023",
      end: "06/2024",
      bullets: [
        "Automated report generation processes, reducing manual effort by 80%.",
        "Refactored frontend logic to improve caching speed; reduced render cycles via memoization.",
        "Built scalable components for multi-team internal tools."
      ]
    },
    {
      role: "Software Development Intern",
      company: "Rubick.ai (Text Mercato)",
      start: "07/2022",
      end: "12/2022",
      bullets: [
        "Improved search/filter flows, reduced redundant API calls, and removed unnecessary re-renders—enhancing task efficiency by 25–35%.",
        "Refined key UI components and optimized app performance to improve overall UX and speed."
      ]
    }
  ],
  skills: {
    frontend: ["React.js", "Next.js", "Redux", "TypeScript", "React Query", "Tailwind CSS", "SASS", "React Hook Form", "Zustand"],
    backend: ["Node.js", "Express.js", "NestJS", "MongoDB", "REST APIs"],
    testingAndTools: ["Git", "GitHub/Bitbucket", "Jest", "React Testing Library", "Docker", "AWS CloudFront", "AWS S3", "Postman"]
  },
  achievements: [
    "Migrated 200+ active users from the legacy platform to a newly built system.",
    "Received Star Performer Award for high-impact contributions."
  ]
} as const;

