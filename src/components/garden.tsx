import { Blossom } from "./blossom";
import { ButterflyShape } from "./butterfly-shape";

const colors = [
  { fill: "var(--petal)", line: "var(--petal-deep)" },
  { fill: "var(--lilac)", line: "#b7a8dd" },
  { fill: "var(--butter)", line: "#dfc07a" },
];

const plants = Array.from({ length: 30 }, (_, i) => ({
  x: 24 + i * 48 + ((i * 17) % 23),
  height: 92 + ((i * 53) % 118),
  bend: ((i * 29) % 40) - 20,
  scale: 0.95 + ((i * 7) % 5) / 10,
  blossom: i % 4 === 2,
  ...colors[(i * 5 + (i >> 1)) % 3],
}));

export function Garden() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative flex h-[210px] justify-center overflow-hidden pt-5 sm:h-[300px] sm:pt-7">
      {[0, 1, 2].map((tile) => (
        <svg
          key={tile}
          viewBox="12 -30 1440 300"
          fill="none"
          strokeLinecap="round"
          className="garden h-full w-auto shrink-0 overflow-visible"
        >
          {plants.map(({ x, height: h, bend, scale, blossom, fill, line }) => (
            <g key={x} className="stem">
              <path
                d={`M${x} 276Q${x + Math.round(bend / 4)} ${276 - Math.round(h / 2)} ${x + bend} ${270 - h}`}
                stroke="var(--leaf)"
                strokeWidth="2.6"
              />
              <path
                d={`M${x} 276C${x - 30} 250 ${x - 28} 224 ${x - 18} ${212 - Math.round(h / 6)} ${x - 6} 228 ${x + 1} 250 ${x} 276Z`}
                fill="var(--leaf)"
                opacity=".65"
              />
              <g transform={`translate(${x + bend} ${270 - h}) rotate(${Math.round(bend / 2)}) scale(${scale})`}>
                {blossom ? (
                  <Blossom />
                ) : (
                  <g stroke={line}>
                    <path d="M0 2C-17 0-17-18-13-32L-5-22 0-36 5-22 13-32C17-18 17 0 0 2Z" fill={fill} />
                    <path d="M-5-22C-8-12-4-4 0 1 4-4 8-12 5-22" />
                  </g>
                )}
              </g>
            </g>
          ))}
        </svg>
      ))}
      <ButterflyShape className="roam absolute top-0 left-[72%] w-8 text-[#a893d6]" />
      <ButterflyShape className="roam absolute top-8 left-[22%] w-6 text-rose [animation-delay:-7s]" />
    </div>
  );
}
