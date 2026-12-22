export const site = {
  name: "Urvi Chawla",
  title: "Full-stack developer",
  email: "urvichawla21@gmail.com",
  intro: "Full-stack developer. I build tools people use at work.",
  description:
    "Urvi Chawla is a full-stack developer at CloudHire and the maker of debuggd, Purged, Promptr and Panelly.",
  resume: "/urvi-chawla-resume.pdf",
};

export const pages = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
];

export type Flow = {
  actors: { id: string; label: string; tech: string }[];
  messages: { from: string; to: string; label: string; step: number; reply?: boolean }[];
  steps: { title: string; text: string }[];
};

export type Made = { title: string; text: string; tools?: string[]; points?: string[]; flow?: Flow };

export const work: {
  company: string;
  role: string;
  dates: string;
  type: string;
  current: boolean;
  tools: string[];
  text: string;
  made: Made[];
}[] = [
  {
    company: "CloudHire",
    role: "Software Development Engineer 1",
    dates: "Mar 2026 – Present",
    type: "Full-time",
    current: true,
    tools: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Redis", "AWS", "Chrome extension", "Whisper"],
    text: "Tools for recruiters: the hiring pipeline, messaging with candidates, and a notetaker for calls.",
    made: [
      {
        title: "Meeting notetaker",
        text: "A Chrome extension that records a Google Meet and gives back a transcript with speaker names and a summary. 50 people use it, and notes after a call take about 70% less effort.",
        tools: ["Chrome extension", "Node.js", "AWS", "Whisper", "PostgreSQL"],
        flow: {
          actors: [
            { id: "ext", label: "Extension", tech: "Chrome" },
            { id: "s3", label: "Storage", tech: "S3" },
            { id: "sqs", label: "Queue", tech: "SQS" },
            { id: "worker", label: "Worker", tech: "Node.js" },
            { id: "gpu", label: "WhisperX", tech: "GPU server" },
            { id: "out", label: "Dashboard", tech: "+ CRM" },
          ],
          messages: [
            { from: "ext", to: "s3", label: "upload audio chunks", step: 1 },
            { from: "ext", to: "sqs", label: "add job", step: 1 },
            { from: "sqs", to: "worker", label: "deliver job", step: 2 },
            { from: "worker", to: "s3", label: "fetch audio", step: 2 },
            { from: "worker", to: "gpu", label: "transcribe", step: 3 },
            { from: "gpu", to: "worker", label: "text + timings", step: 3, reply: true },
            { from: "worker", to: "out", label: "transcript, summary, webhook", step: 4 },
          ],
          steps: [
            {
              title: "Record",
              text: "The extension records the Meet tab and reads the live captions to know who is talking. Audio goes to S3 in small chunks and a job is added to SQS.",
            },
            {
              title: "Queue",
              text: "A worker takes the job off the queue, so a two-hour meeting never slows the extension down and a failed job can simply run again.",
            },
            {
              title: "Transcribe",
              text: "The audio goes to a WhisperX server on a GPU. Caption timings are matched to the transcript to put the right name on each line.",
            },
            {
              title: "Deliver",
              text: "An LLM writes the summary. The transcript and summary appear in the dashboard and are sent on to the CRM.",
            },
          ],
        },
      },
      {
        title: "Hiring pipeline",
        text: "A board where recruiters move candidates from stage to stage. Each move sends the right email from the recruiter’s own Gmail.",
        tools: ["React", "Node.js", "Express", "PostgreSQL", "Redis"],
        flow: {
          actors: [
            { id: "board", label: "Board", tech: "React" },
            { id: "api", label: "API", tech: "Express" },
            { id: "db", label: "Database", tech: "PostgreSQL" },
            { id: "limit", label: "Send limits", tech: "Redis" },
            { id: "gmail", label: "Gmail", tech: "recruiter’s inbox" },
          ],
          messages: [
            { from: "board", to: "api", label: "move candidate", step: 1 },
            { from: "api", to: "db", label: "save stage + history", step: 1 },
            { from: "api", to: "limit", label: "reserve a slot", step: 2 },
            { from: "limit", to: "api", label: "ok · wait · over cap", step: 2, reply: true },
            { from: "api", to: "gmail", label: "send stage email", step: 3 },
            { from: "api", to: "board", label: "card updated", step: 3, reply: true },
          ],
          steps: [
            {
              title: "Move",
              text: "A recruiter drags a candidate to a new stage. The API saves the move and its history in PostgreSQL.",
            },
            {
              title: "Check",
              text: "Before an email goes out, the API asks the send limits for a slot, so stage emails share one daily budget with outreach.",
            },
            {
              title: "Send",
              text: "The email for that stage goes out from the recruiter’s Gmail. If today’s cap is used up the move is stopped; if it’s only too soon after the last email, it waits its turn.",
            },
          ],
        },
      },
      {
        title: "Outreach service",
        text: "A service that runs outreach campaigns: sequences of emails, WhatsApp messages and follow-ups, sent at a safe pace from each mailbox.",
        tools: ["Node.js", "Express", "Redis", "PostgreSQL"],
        points: [
          "Every mailbox has a daily cap and a minimum gap between emails, so accounts stay healthy.",
          "Contacts and templates are cached in Redis, so big campaigns don’t hit the database for every message.",
          "Follow-ups stop on their own when someone unsubscribes, bounces or applies.",
        ],
        flow: {
          actors: [
            { id: "builder", label: "Campaign", tech: "builder" },
            { id: "svc", label: "Service", tech: "Express" },
            { id: "cache", label: "Cache", tech: "Redis" },
            { id: "queue", label: "Queue", tech: "Redis" },
            { id: "limit", label: "Rate limiter", tech: "Redis" },
            { id: "send", label: "Channels", tech: "Gmail · WhatsApp" },
          ],
          messages: [
            { from: "builder", to: "svc", label: "start sequence", step: 1 },
            { from: "svc", to: "cache", label: "load contacts, templates", step: 2 },
            { from: "svc", to: "queue", label: "schedule every step", step: 2 },
            { from: "queue", to: "svc", label: "step is due", step: 3, reply: true },
            { from: "svc", to: "limit", label: "check cap + gap", step: 3 },
            { from: "limit", to: "svc", label: "send now · wait", step: 3, reply: true },
            { from: "svc", to: "send", label: "email or WhatsApp", step: 3 },
            { from: "send", to: "svc", label: "unsubscribed · bounced · applied", step: 4, reply: true },
          ],
          steps: [
            {
              title: "Build",
              text: "A recruiter picks who to reach and a sequence, for example an email, a WhatsApp message and two follow-ups a few days apart.",
            },
            {
              title: "Schedule",
              text: "The service puts every step on a Redis queue with its send time and caches the contacts and templates it will need.",
            },
            {
              title: "Send",
              text: "When a step is due, the rate limiter checks the mailbox’s daily cap and the gap since its last email, then sends by email or WhatsApp. Anything over the limit waits for the next free slot.",
            },
            {
              title: "Stop",
              text: "If someone unsubscribes, bounces or applies, the remaining follow-ups for that person are cancelled.",
            },
          ],
        },
      },
    ],
  },
  {
    company: "CloudHire",
    role: "Software Development Engineer Intern",
    dates: "Aug 2025 – Feb 2026",
    type: "Internship",
    current: false,
    tools: ["React", "Node.js", "Express", "MongoDB", "PostgreSQL", "Redis"],
    text: "Dashboards for the Customer Success and Sales teams, and the backend behind them.",
    made: [
      {
        title: "Team dashboards",
        text: "Customer Success and Sales use them to search students, follow applications and manage subscriptions.",
      },
      {
        title: "The backend",
        text: "Built with Node, Express, MongoDB and PostgreSQL, with Redis caching to keep it quick.",
      },
    ],
  },
];

export const about = [
  "I’m someone who enjoys understanding how things work and figuring out how to make them better. I like solving problems, learning by building, and exploring ideas that challenge me.",
  "There’s always something new to learn, and that’s probably what keeps me interested in software development.",
]

export const education = {
  school: "Bennett University",
  degree: "B.Tech in Computer Science",
  dates: "2022 – 2026",
  text: "GPA 8.8 out of 10",
};

export const skills = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "C++", "SQL"] },
  { label: "Web", items: ["React", "Next.js", "Node.js", "Express"] },
  { label: "Data", items: ["PostgreSQL", "MongoDB", "Supabase", "Redis", "Elasticsearch"] },
  { label: "Cloud & tools", items: ["AWS", "Docker", "Vercel", "Git", "GitHub Actions"] },
  { label: "AI", items: ["LLM integration", "Whisper", "MCP"] },
];

export const hobbies = [
  { label: "Side projects", items: "always building little tools — debuggd, Purged, Promptr, Panelly" },
  { label: "Music", items: "there’s a playlist on whenever I’m coding" },
  { label: "Design", items: "I like making things look soft and tidy, like this site" },
  { label: "Reading", items: "a mix of fiction and things people write about building" },
];

export const awards = [
  {
    title: "Google AI Fest",
    text: "certificate for a project picked from 150 entries",
    href: "https://drive.google.com/file/d/12wnl5-9IybPBCdoQex6q75CfWtDDor57/view",
  },
  {
    title: "Top 5% of college",
    text: "first semester, 9.5 SGPA",
    href: "https://drive.google.com/file/d/1kd-JgZFBSPhyietK7Ke1su7win_mPkkI/view",
  },
];

export const contact = [
  { label: "GitHub", value: "urvichawla", href: "https://github.com/urvichawla" },
  {
    label: "LinkedIn",
    value: "urvi-chawla",
    href: "https://www.linkedin.com/in/urvi-chawla-b9b1b8252/",
  },
  { label: "LeetCode", value: "urvichawla", href: "https://leetcode.com/u/urvichawla/" },
  { label: "Email", value: "urvichawla21@gmail.com", href: "mailto:urvichawla21@gmail.com" },
];

export const now = {
  date: "December 2026",
  text: "Building CloudHire’s live-call floor — the scheduling, waiting rooms and auto-connect that pair candidates with closers in real time. Lately that means a lot of Next.js 16 and Supabase.",
};

export const stats = [
  { value: "50", label: "people use the notetaker I built" },
  { value: "~70%", label: "faster note-taking after calls" },
  { value: "4", label: "side projects shipped" },
  { value: "8.8", label: "GPA at Bennett University" },
];

export const notes = [
  {
    title: "new Date() can break a static build",
    text: "Next.js 16 throws on new Date() during prerender — it counts as an unstable value. Hardcode it or cache it.",
  },
  {
    title: "A 200 isn’t a green light",
    text: "A webhook returning 200 doesn’t mean the screen updated. Now I check the table the user actually looks at, not just the response.",
  },
  {
    title: "No camera, no captions",
    text: "Automating a meeting, the captions button disappears when there’s no media device. A fake silent mic and a black camera bring it back.",
  },
  {
    title: "Postgres enums are picky",
    text: "You can’t insert a new enum value until you ALTER TYPE to add it first. That one cost me an afternoon.",
  },
];

export const uses = [
  { label: "Editor", items: "VS Code, and Claude Code in the terminal" },
  { label: "Languages", items: "TypeScript, Python" },
  { label: "Framework", items: "Next.js, React, Tailwind" },
  { label: "Data", items: "PostgreSQL, Supabase, Redis" },
  { label: "Deploy", items: "Vercel, AWS, Docker" },
  { label: "Machine", items: "MacBook Air" },
];
