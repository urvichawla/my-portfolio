import { Blossom } from "./blossom";

const twigs = [
  { d: "M640 34C560 60 500 58 430 92 370 120 320 116 250 158", width: 4, delay: 0 },
  { d: "M560 54C552 34 540 20 520 10", width: 2, delay: 0.4 },
  { d: "M500 66C490 110 470 140 462 186", width: 2.6, delay: 0.6 },
  { d: "M430 92C410 60 380 46 340 38", width: 2.4, delay: 0.8 },
  { d: "M330 121C318 150 300 172 296 204", width: 1.8, delay: 1.1 },
];

const leaves = [
  [545, 56, 200, 1],
  [392, 107, -28, 1.4],
  [470, 150, 60, 1.4],
  [300, 130, -20, 1.7],
  [372, 46, 170, 1.6],
];

const flowers = [
  [505, 64, 1.15, 12, 1],
  [430, 94, 1.35, 40, 1.2],
  [462, 184, 1.1, 5, 1.6],
  [344, 38, 1, 28, 1.7],
  [336, 120, 1.05, 52, 1.5],
  [585, 50, 1.2, 33, 0.8],
  [250, 158, 0.8, 18, 2],
  [484, 120, 0.75, 60, 1.5],
];

const buds = [
  [296, 204, 190, 2],
  [520, 10, -50, 1.3],
  [384, 56, -10, 1.6],
  [286, 140, -20, 1.9],
];

export function BlossomBranch() {
  return (
    <svg
      viewBox="0 0 620 300"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute top-[72px] right-0 w-[62vw] max-w-[980px] overflow-visible sm:top-20 sm:w-[60vw]"
    >
      <g className="branch-sway">
        {twigs.map((t) => (
          <path
            key={t.d}
            d={t.d}
            pathLength={1}
            className="twig"
            strokeWidth={t.width}
            style={{ animationDelay: `${t.delay}s` }}
          />
        ))}
        {leaves.map(([x, y, angle, delay]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path
              className="bloom"
              style={{ animationDelay: `${delay}s` }}
              d="M0 0C-9-9-7-22 0-31 7-22 9-9 0 0Z"
              fill="var(--leaf)"
              opacity=".75"
            />
          </g>
        ))}
        {flowers.map(([x, y, scale, angle, delay]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
            <Blossom delay={delay} />
          </g>
        ))}
        {buds.map(([x, y, angle, delay]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <g className="bloom" style={{ animationDelay: `${delay}s` }}>
              <path d="M0 0C-8-4-7-14 0-19 7-14 8-4 0 0Z" fill="var(--petal-deep)" />
              <path d="M-5-2Q0-9 5-2L0 3Z" fill="var(--leaf)" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}
