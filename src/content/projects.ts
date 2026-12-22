export type Video = {
  src: string;
  poster: string;
  width: number;
  height: number;
  from?: number;
  to?: number;
};

export type Project = {
  slug: "debuggd" | "purged" | "promptr" | "panelly";
  name: string;
  line: string;
  more?: string;
  intro: string;
  kind: string;
  tools: string[];
  openSource?: boolean;
  tone: "blush" | "lilac" | "butter";
  video?: Video;
  image?: { src: string; width: number; height: number; alt: string };
  links: { label: string; href: string }[];
  features: { title: string; text: string }[];
  built: { label: string; text: string }[];
  arch: Arch;
};

export type ArchNode = { id: string; label: string; tech: string; hub?: boolean };
export type ArchEdge = { from: string; to: string; label: string; step: number };
export type Arch = {
  zones: { label: string; nodes: ArchNode[] }[];
  edges: ArchEdge[];
  steps: { title: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "debuggd",
    name: "debuggd",
    line: "Click any spot on a website and report the bug right there. The screenshot, replay, console errors and failed requests are saved with it.",
    intro:
      "Most bug reports say “it’s broken” and leave the developer to work out the rest. With debuggd you click the broken part of the page, say what went wrong, and everything needed to fix it is attached.",
    kind: "Web app & Chrome extension",
    tools: ["Next.js", "Express", "PostgreSQL", "Chrome extension", "Preact", "MCP"],
    tone: "blush",
    video: {
      src: "/videos/debuggd.mp4",
      poster: "/images/debuggd.jpg",
      width: 1920,
      height: 1200,
      from: 8,
      to: 36,
    },
    links: [{ label: "Visit debuggd", href: "https://debuggd.vercel.app" }],
    features: [
      {
        title: "Pin it on the page",
        text: "Click an element, draw on the page, or leave a voice note that gets written out as text.",
      },
      {
        title: "The evidence comes along",
        text: "Each bug keeps its screenshot, console logs and failed API calls.",
      },
      {
        title: "A report you can act on",
        text: "AI writes a summary, the likely cause, and what was expected against what happened.",
      },
      {
        title: "Fix it from the editor",
        text: "Cursor, VS Code and Claude can pull in the full bug, so nobody has to re-read a ticket.",
      },
    ],
    built: [
      { label: "Extension", text: "Chrome Manifest V3, Preact" },
      { label: "Dashboard", text: "Next.js, React, Tailwind CSS" },
      { label: "API", text: "Express, Prisma, PostgreSQL, Better Auth" },
      { label: "AI", text: "Gemini for reports, Whisper for voice notes" },
      { label: "Files", text: "Backblaze B2" },
      { label: "Editors", text: "Model Context Protocol server" },
    ],
    arch: {
      zones: [
        {
          label: "Clients",
          nodes: [
            { id: "ext", label: "Extension", tech: "Chrome MV3 · Preact" },
            { id: "dash", label: "Dashboard", tech: "Next.js · React" },
            { id: "mcp", label: "Your editor", tech: "MCP server" },
          ],
        },
        { label: "Server", nodes: [{ id: "api", label: "API", tech: "Express · Prisma · Better Auth", hub: true }] },
        {
          label: "Storage & AI",
          nodes: [
            { id: "db", label: "Database", tech: "PostgreSQL" },
            { id: "files", label: "Files", tech: "Backblaze B2" },
            { id: "ai", label: "AI", tech: "Gemini · Whisper" },
          ],
        },
      ],
      edges: [
        { from: "ext", to: "api", label: "bug + evidence", step: 1 },
        { from: "api", to: "db", label: "save report", step: 2 },
        { from: "api", to: "files", label: "media files", step: 2 },
        { from: "api", to: "ai", label: "logs + voice", step: 3 },
        { from: "api", to: "dash", label: "live reports", step: 4 },
        { from: "api", to: "mcp", label: "full bug", step: 5 },
      ],
      steps: [
        {
          title: "Report",
          text: "You click the broken part of a page. The extension grabs a screenshot, the console logs and the failed requests, and sends them to the API.",
        },
        { title: "Store", text: "The API saves the report in PostgreSQL and uploads the screenshot and replay to Backblaze B2." },
        { title: "Explain", text: "Gemini writes a summary and the likely cause. Whisper turns voice notes into text." },
        { title: "Review", text: "The team sees every bug in the dashboard, with all the evidence attached." },
        { title: "Fix", text: "Cursor, VS Code or Claude pull the whole bug through the MCP server, so the fix starts in the editor." },
      ],
    },
  },
  {
    slug: "purged",
    name: "Purged",
    line: "A private disk cleaner for Mac and Windows. It shows where your space went and helps you get it back.",
    more: "You hold a button to trash a file, so a stray click can’t remove it. If you change your mind, there’s Undo.",
    intro:
      "Purged shows where your disk space went, then helps you get it back. It’s small, open source, and your files never leave your computer.",
    kind: "Desktop app for Mac & Windows",
    tools: ["Rust", "GPUI"],
    openSource: true,
    tone: "lilac",
    video: {
      src: "/videos/purged.mp4",
      poster: "/images/purged.jpg",
      width: 1080,
      height: 1080,
    },
    links: [
      { label: "Download", href: "https://github.com/urvichawla/purged/releases/latest" },
      { label: "GitHub", href: "https://github.com/urvichawla/purged" },
    ],
    features: [
      {
        title: "Hold to trash",
        text: "Big files and duplicates only go when you press and hold. On a Mac, everything goes to the Trash and can be undone.",
      },
      {
        title: "Storage map",
        text: "See what’s using your disk and click down into any folder.",
      },
      {
        title: "Old projects",
        text: "Finds node_modules and Rust target folders in projects you haven’t touched for three months.",
      },
      {
        title: "Exact duplicates",
        text: "Two files only count as copies if every byte matches.",
      },
    ],
    built: [
      { label: "App", text: "Rust" },
      { label: "Interface", text: "GPUI, drawn natively on the GPU" },
      { label: "Runs on", text: "macOS and Windows" },
    ],
    arch: {
      zones: [
        { label: "Your computer", nodes: [{ id: "disk", label: "Your disk", tech: "never uploaded" }] },
        { label: "Engine", nodes: [{ id: "core", label: "Core", tech: "Rust", hub: true }] },
        {
          label: "What you see",
          nodes: [
            { id: "ui", label: "Interface", tech: "GPUI · drawn on the GPU" },
            { id: "trash", label: "Trash", tech: "hold to delete · Undo" },
          ],
        },
      ],
      edges: [
        { from: "disk", to: "core", label: "scan folders", step: 1 },
        { from: "core", to: "ui", label: "sizes, copies", step: 2 },
        { from: "core", to: "trash", label: "move to Trash", step: 3 },
      ],
      steps: [
        { title: "Scan", text: "The Rust core walks your disk and measures every folder. Nothing leaves your computer." },
        {
          title: "Show",
          text: "GPUI draws the storage map, old projects and exact duplicates straight on the GPU, so it stays fast with huge folders.",
        },
        { title: "Clean", text: "You hold a button to trash a file, so one stray click can’t remove it. Undo brings it back." },
      ],
    },
  },
  {
    slug: "promptr",
    name: "Promptr",
    line: "Your AI prompts, one shortcut away in the Mac menu bar.",
    intro:
      "A place for the prompts you use again and again: code reviews, debugging, commit messages. They sit in the menu bar, one shortcut away from whatever you’re doing.",
    kind: "Mac menu-bar app",
    tools: ["Go", "Wails", "Next.js"],
    tone: "butter",
    video: {
      src: "/videos/promptr.mp4",
      poster: "/images/promptr-poster.jpg",
      width: 1080,
      height: 942,
    },
    links: [
      {
        label: "Download for Mac",
        href: "https://github.com/urvichawla/Promptr/releases/latest/download/Promptr.dmg",
      },
      { label: "GitHub", href: "https://github.com/urvichawla/Promptr" },
    ],
    features: [
      { title: "Opens from anywhere", text: "Press Control, Option and P, or click the menu bar icon." },
      { title: "Forgiving search", text: "Type “reakt” and it still finds React." },
      {
        title: "Pastes for you",
        text: "Sends the prompt straight into Claude, ChatGPT, Cursor or the app you were using.",
      },
      { title: "Stays on your Mac", text: "No account and no cloud. It works offline." },
    ],
    built: [
      { label: "App", text: "Go with Wails" },
      { label: "Interface", text: "Next.js" },
      { label: "Runs on", text: "macOS 13 or later" },
    ],
    arch: {
      zones: [
        { label: "Trigger", nodes: [{ id: "key", label: "Shortcut", tech: "Control · Option · P" }] },
        { label: "Menu-bar app", nodes: [{ id: "app", label: "App", tech: "Go · Wails", hub: true }] },
        {
          label: "On your Mac",
          nodes: [
            { id: "ui", label: "Window", tech: "Next.js" },
            { id: "store", label: "Your prompts", tech: "saved offline" },
            { id: "front", label: "The app you use", tech: "Claude · Cursor · …" },
          ],
        },
      ],
      edges: [
        { from: "key", to: "app", label: "open", step: 1 },
        { from: "app", to: "ui", label: "show window", step: 1 },
        { from: "app", to: "store", label: "search", step: 2 },
        { from: "app", to: "front", label: "paste prompt", step: 3 },
      ],
      steps: [
        { title: "Open", text: "Press Control, Option and P anywhere. The Go app opens the Next.js window from the menu bar." },
        { title: "Find", text: "Type a few letters. The search forgives typos, so “reakt” still finds React. Prompts stay on your Mac." },
        { title: "Paste", text: "Pick one and Promptr sends it straight into Claude, ChatGPT, Cursor or whatever you were using." },
      ],
    },
  },
  {
    slug: "panelly",
    name: "Panelly",
    line: "Video interviews with a shared code editor.",
    intro:
      "Panelly puts the video call, the code editor and the feedback for a technical interview in one place.",
    kind: "Web app",
    tools: ["Next.js", "Convex", "Clerk", "Stream"],
    tone: "blush",
    video: {
      src: "/videos/panelly.mp4",
      poster: "/images/panelly-poster.jpg",
      width: 1280,
      height: 804,
    },
    links: [
      { label: "Visit Panelly", href: "https://panelly.vercel.app" },
      { label: "GitHub", href: "https://github.com/urvichawla/Panelly" },
    ],
    features: [
      { title: "Call and code together", text: "Video, screen share and a code editor in the same room." },
      { title: "Two kinds of account", text: "Interviewers and candidates each get their own dashboard." },
      { title: "Scheduling", text: "Interviewers book a slot and the candidate sees it straight away." },
      { title: "Feedback", text: "Interviewers leave comments on the candidate." },
    ],
    built: [
      { label: "App", text: "Next.js, React, Tailwind CSS" },
      { label: "Accounts", text: "Clerk" },
      { label: "Backend", text: "Convex" },
      { label: "Video", text: "Stream" },
    ],
    arch: {
      zones: [
        { label: "Browser", nodes: [{ id: "app", label: "Web app", tech: "Next.js · React · Tailwind", hub: true }] },
        {
          label: "Services",
          nodes: [
            { id: "auth", label: "Accounts", tech: "Clerk" },
            { id: "data", label: "Backend", tech: "Convex" },
            { id: "video", label: "Video calls", tech: "Stream" },
          ],
        },
      ],
      edges: [
        { from: "app", to: "auth", label: "sign in, role", step: 1 },
        { from: "app", to: "data", label: "slots, feedback", step: 2 },
        { from: "app", to: "video", label: "join room", step: 3 },
      ],
      steps: [
        { title: "Sign in", text: "Clerk handles accounts. Interviewers and candidates each land on their own dashboard." },
        {
          title: "Book",
          text: "Convex stores interviews and feedback and syncs them live, so a booked slot shows up for the candidate straight away.",
        },
        { title: "Interview", text: "Stream runs the video call and screen share, next to the shared code editor." },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
