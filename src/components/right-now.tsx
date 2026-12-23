import Link from "next/link";
import { now } from "@/content/site";
import { ToolChips } from "./tool-chips";

const outs = [
  { y: 34, label: "Email", d: 0 },
  { y: 78, label: "WhatsApp", d: 0.5 },
  { y: 122, label: "LinkedIn", d: 1 },
  { y: 166, label: "AI call", d: 1.5 },
];

function Fanout() {
  return (
    <svg viewBox="0 0 360 200" aria-hidden="true" className="rn-art h-full w-full">
      {outs.map((o) => {
        const d = `M112 100C170 100 168 ${o.y} 226 ${o.y}`;
        return (
          <g key={o.label}>
            <path d={d} className="rn-wire" />
            <path d={d} pathLength={1} className="rn-spark" style={{ animationDelay: `${o.d}s` }} />
            <rect x="226" y={o.y - 16} width="104" height="32" rx="16" className="rn-node" />
            <text x="278" y={o.y + 4.5} textAnchor="middle">{o.label}</text>
          </g>
        );
      })}
      <rect x="30" y="72" width="82" height="56" rx="16" className="rn-node" />
      <text x="71" y="97" textAnchor="middle">Sequence</text>
      <path d="M50 110H92" stroke="var(--rose)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function RightNow() {
  return (
    <article className="glow-card rise mt-8 grid p-3 sm:grid-cols-2">
      <div className="tone-blush h-52 rounded-[12px] sm:h-auto sm:min-h-64">
        <Fanout />
      </div>
      <div className="px-3 pt-6 pb-3 sm:px-8 sm:py-7">
        <p className="flex items-center gap-2 text-[15px] text-rose-ink">
          <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-[var(--neon)]" />
          {now.where}
        </p>
        <h3 className="mt-2 font-serif text-[28px] leading-tight text-balance italic sm:text-[32px]">
          <Link href={now.href} className="underline-grow">
            {now.title}
          </Link>
        </h3>
        <p className="mt-3 mb-6 text-[16px] leading-[1.6] text-pretty text-muted sm:text-[17px]">{now.text}</p>
        <ToolChips tools={now.tools} small />
      </div>
    </article>
  );
}
