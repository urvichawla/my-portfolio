import { Blossom } from "./blossom";

const stems = [
  { x: 66, y: 112, scale: 1.5, kind: "blossom", delay: 0.5 },
  { x: 128, y: 66, scale: 1.6, kind: "lilac", delay: 0.7 },
  { x: 188, y: 112, scale: 2, kind: "blossom", delay: 0.6 },
  { x: 246, y: 58, scale: 1.7, kind: "petal", delay: 0.8 },
  { x: 312, y: 116, scale: 1.6, kind: "blossom", delay: 0.9 },
  { x: 122, y: 172, scale: 1.25, kind: "blossom", delay: 1 },
  { x: 258, y: 176, scale: 1.3, kind: "blossom", delay: 1.1 },
  { x: 340, y: 60, scale: 1.3, kind: "butter", delay: 1.2 },
  { x: 40, y: 60, scale: 1.25, kind: "butter", delay: 1.1 },
];

const lines: Record<string, string> = { lilac: "#b7a8dd", petal: "var(--petal-deep)", butter: "#dfc07a" };

export function Bouquet() {
  return (
    <svg viewBox="0 0 380 440" fill="none" aria-hidden="true" className="pointer-events-none w-full overflow-visible">
      {stems.map((s) => (
        <path
          key={`${s.x}-${s.y}`}
          d={`M${s.x} ${s.y}Q${Math.round((s.x + 190) / 2)} 230 190 306 ${Math.round(190 + (190 - s.x) / 3)} 370 ${Math.round(190 + (190 - s.x) / 2.4)} 424`}
          pathLength={1}
          className="twig"
          style={{ stroke: "var(--leaf)" }}
          strokeWidth="3"
        />
      ))}
      {[[96, 214, -50], [292, 214, 48], [150, 236, -24], [236, 240, 26]].map(([x, y, angle]) => (
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle}) scale(1.9)`}>
          <path className="bloom" style={{ animationDelay: ".9s" }} d="M0 14C-11 4-9-14 0-26 9-14 11 4 0 14Z" fill="var(--leaf)" opacity=".7" />
        </g>
      ))}
      {stems.map((s) => (
        <g key={`${s.x}-${s.y}`} transform={`translate(${s.x} ${s.y}) rotate(${Math.round((s.x - 190) / 7)}) scale(${s.scale})`}>
          {s.kind === "blossom" ? (
            <Blossom delay={s.delay} />
          ) : (
            <g className="bloom" style={{ animationDelay: `${s.delay}s` }} stroke={lines[s.kind]}>
              <path d="M0 8C-17 6-17-12-13-26L-5-16 0-30 5-16 13-26C17-12 17 6 0 8Z" fill={`var(--${s.kind})`} />
              <path d="M-5-16C-8-6-4 2 0 7 4 2 8-6 5-16" />
            </g>
          )}
        </g>
      ))}
      <g transform="translate(118 272) scale(1.45)" stroke="var(--rose)" strokeWidth="1.4" strokeLinejoin="round" fill="var(--petal)">
        <g className="bloom" style={{ animationDelay: "1.4s" }}>
          <path d="M47 32C40 48 31 60 20 71L31 69 36 76C44 62 50 48 51 33ZM53 32C60 48 69 60 80 71L69 69 64 76C56 62 50 48 49 33Z" />
          <path d="M48 27C36 8 12 0 6 10 1 20 6 40 18 42 30 42 40 35 48 27ZM52 27C64 8 88 0 94 10 99 20 94 40 82 42 70 42 60 35 52 27Z" />
          <rect x="44" y="20" width="12" height="15" rx="5" fill="var(--petal-deep)" />
        </g>
      </g>
    </svg>
  );
}
