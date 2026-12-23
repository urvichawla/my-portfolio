import { awards, education } from "./site";

export const resume = {
  experience: [
    {
      role: "Software Development Engineer 1",
      company: "CloudHire",
      place: "Hybrid",
      dates: "Mar 2026 – Present",
      points: [
        "Developed a complete Kanban-style hiring pipeline system enabling recruiters to move candidates seamlessly across stages with automated email workflows triggered at each transition.",
        "Integrated third-party services for email, inbox, and chat functionality to streamline recruiter-candidate communication and improve collaboration workflows.",
        "Built a Chrome notetaker used by 50 people that records Google Meet from the user’s tab and returns a transcript plus AI summary, improving post-call note-taking efficiency by ~70%.",
      ],
    },
    {
      role: "Software Development Engineer Intern",
      company: "CloudHire",
      place: "Onsite",
      dates: "Aug 2025 – Feb 2026",
      points: [
        "Designed and developed scalable dashboards and backend systems leveraging the MERN stack (MongoDB, Express, React, Node.js), PostgreSQL, and Redis for caching and performance optimization.",
        "Built dashboards for Customer Success and Sales teams to simplify student search, track application stages, and manage subscriptions, improving operational efficiency.",
      ],
    },
  ],
  projects: [
    {
      name: "debuggd",
      links: [
        { label: "Live website", href: "https://debuggd.vercel.app" },
      ],
      points: [
        "Built a production bug-reporting product with a Chrome extension, web dashboard, and API, so QA can pin any element on a live site, draw on the page, and file a bug with the screenshot, console logs, failed API calls, and a voice note that Whisper transcribes into text.",
        "Built an AI reporting pipeline that writes a summary, likely cause, and expected versus actual for each capture, then grouped bugs into projects with roles and invite links so a team can track them from one dashboard.",
        "Connected the dashboard to Cursor, VS Code, and Claude so a developer can pull a full bug into the editor and fix it without re-reading a ticket.",
      ],
      tools: "Chrome Extension (Manifest V3), Preact, Next.js, React, Tailwind CSS, Express, Prisma, PostgreSQL, Better Auth, Gemini 3.8 Flash (bug-report LLM), Whisper, Backblaze B2, Model Context Protocol",
    },
    {
      name: "Panelly",
      links: [
        { label: "Live website", href: "https://panelly.vercel.app" },
        { label: "GitHub", href: "https://github.com/urvichawla/Panelly" },
      ],
      points: [
        "Developed a full-stack interview platform with real-time video calls, code collaboration, scheduling, and feedback.",
        "Integrated Clerk.dev for seamless authentication and user role management (Interviewer/Candidate), supporting dynamic routing and access control.",
      ],
      tools: "Next.js, React.js, Clerk.dev, Convex.dev, Tailwind CSS, Stream.io",
    },
  ],
  skills: [
    { label: "Languages", items: "C++, Python, JavaScript, SQL" },
    { label: "Frameworks", items: "React.js, Node.js, MongoDB, Generative AI (GenAI), LLM Integration, Elasticsearch" },
    { label: "Tools", items: "Visual Studio Code, IntelliJ, JIRA, GitHub" },
  ],
  education: {
    ...education,
    coursework: "Data Structure & Algorithms, Machine Learning, Data Science, Operating Systems, DBMS",
  },
  achievements: [
    {
      text: "Received Certificate of Appreciation for our project, selected among 150 entries in the Google AI Fest conducted by GDSC club at our campus.",
      href: awards[0].href,
      link: "View certificate",
    },
    {
      text: "Received letter of appreciation for excelling in first semester and being in the top 5% of college.",
      href: awards[1].href,
      link: "View letter",
    },
  ],
};
