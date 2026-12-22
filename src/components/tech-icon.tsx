const dev = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}.svg`;
const si = (slug: string, color: string) => `https://cdn.simpleicons.org/${slug}/${color}`;

type Tech = { src?: string; color: string; mono?: boolean };

export const tech: Record<string, Tech> = {
  React: { src: dev("react/react-original"), color: "#61dafb" },
  "Next.js": { src: dev("nextjs/nextjs-original"), color: "#888888", mono: true },
  TypeScript: { src: dev("typescript/typescript-original"), color: "#3178c6" },
  JavaScript: { src: dev("javascript/javascript-original"), color: "#f7df1e" },
  Python: { src: dev("python/python-original"), color: "#3776ab" },
  "C++": { src: dev("cplusplus/cplusplus-original"), color: "#00599c" },
  SQL: { src: dev("azuresqldatabase/azuresqldatabase-original"), color: "#0078d4" },
  Go: { src: dev("go/go-original-wordmark"), color: "#00add8" },
  Rust: { src: dev("rust/rust-original"), color: "#dea584", mono: true },
  "Node.js": { src: dev("nodejs/nodejs-original"), color: "#5fa04e" },
  Express: { src: dev("express/express-original"), color: "#888888", mono: true },
  "Tailwind CSS": { src: dev("tailwindcss/tailwindcss-original"), color: "#38bdf8" },
  Prisma: { src: dev("prisma/prisma-original"), color: "#5a67d8", mono: true },
  PostgreSQL: { src: dev("postgresql/postgresql-original"), color: "#4169e1" },
  MongoDB: { src: dev("mongodb/mongodb-original"), color: "#47a248" },
  Supabase: { src: dev("supabase/supabase-original"), color: "#3ecf8e" },
  Redis: { src: dev("redis/redis-original"), color: "#ff4438" },
  Elasticsearch: { src: dev("elasticsearch/elasticsearch-original"), color: "#fec514" },
  AWS: { src: dev("amazonwebservices/amazonwebservices-original"), color: "#ff9900" },
  Docker: { src: dev("docker/docker-original"), color: "#2496ed" },
  Vercel: { src: dev("vercel/vercel-original"), color: "#888888", mono: true },
  Git: { src: dev("git/git-original"), color: "#f05032" },
  "GitHub Actions": { src: dev("githubactions/githubactions-original"), color: "#2088ff" },
  "Chrome extension": { src: dev("chrome/chrome-original"), color: "#4285f4" },
  Preact: { src: si("preact", "673AB8"), color: "#673ab8" },
  Wails: { src: si("wails", "DF0000"), color: "#df0000" },
  Clerk: { src: si("clerk", "6C47FF"), color: "#6c47ff" },
  Convex: { src: si("convex", "EE342F"), color: "#ee342f" },
  MCP: { src: si("modelcontextprotocol", "000000"), color: "#d97757", mono: true },
  Gemini: { src: si("googlegemini", "8E75B2"), color: "#8e75b2" },
  Whisper: { color: "#10a37f" },
  "LLM integration": { color: "#d97757" },
  Stream: { color: "#005fff" },
  GPUI: { color: "#8b7cf6" },
};

export const techColor = (name: string) => tech[name]?.color ?? "var(--neon)";

export function TechIcon({ name, className = "size-5" }: { name: string; className?: string }) {
  const item = tech[name];
  if (item?.src) {
    return (
      <img
        src={item.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={`${className} shrink-0 object-contain ${item.mono ? "mono-icon" : ""}`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${className} grid shrink-0 place-items-center rounded-md text-[11px] font-semibold text-white`}
      style={{ background: techColor(name) }}
    >
      {name[0]}
    </span>
  );
}
