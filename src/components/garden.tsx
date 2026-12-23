import { ButterflyShape } from "./butterfly-shape";

const tones = [
  { fill: "light-dark(#f8cbd8, #dda0b3)", line: "light-dark(#e394ad, #f0bccb)" },
  { fill: "light-dark(#ddd3f5, #a698cf)", line: "light-dark(#a897d6, #cabfea)" },
  { fill: "light-dark(#fae9b8, #d3b76f)", line: "light-dark(#d9b45f, #eed79c)" },
  { fill: "light-dark(#fffafb, #e9dfe3)", line: "light-dark(#e7b3c4, #ffffff)" },
];

type Tone = (typeof tones)[number];
type Kind = "tulip" | "sakura" | "daisy" | "lavender" | "bud";

const order: Kind[] = ["tulip", "daisy", "lavender", "sakura", "bud", "tulip", "lavender", "daisy", "sakura", "tulip", "bud"];

function Flower({ kind, tone }: { kind: Kind; tone: Tone }) {
  if (kind === "tulip")
    return (
      <g stroke={tone.line} strokeWidth="1.3">
        <path d="M-15-30C-19-14-15 2 0 3 15 2 19-14 15-30 11-28 8-25 6-21 4-27 2-32 0-36-2-32-4-27-6-21-8-25-11-28-15-30Z" fill={tone.fill} />
        <path d="M-6-21C-9-10-5-2 0 3 5-2 9-10 6-21" />
      </g>
    );
  if (kind === "sakura")
    return (
      <g transform="translate(0 -14)">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M0-2C-12-7-14-19-6-25L0-21 6-25C14-19 12-7 0-2Z" fill={tone.fill} stroke={tone.line} />
        ))}
        {[36, 108, 180, 252, 324].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0-2V-8" stroke="var(--rose)" strokeWidth=".9" />
            <circle cy="-9" r="1.5" fill="#e6b85c" />
          </g>
        ))}
      </g>
    );
  if (kind === "daisy")
    return (
      <g transform="translate(0 -12)">
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse key={i} transform={`rotate(${i * 36})`} cy="-12" rx="4.2" ry="8.5" fill={tone.fill} stroke={tone.line} strokeWidth=".9" />
        ))}
        <circle r="5.5" fill="#eac367" stroke="#d3a440" />
      </g>
    );
  if (kind === "lavender")
    return (
      <g fill={tones[1].fill} stroke={tones[1].line} strokeWidth=".8">
        {Array.from({ length: 7 }, (_, i) => (
          <g key={i} transform={`translate(0 ${4 - i * 8}) scale(${(1 - i * 0.08).toFixed(2)})`}>
            <ellipse transform="rotate(-38)" cx="-4" cy="-4" rx="3.6" ry="6" />
            <ellipse transform="rotate(38)" cx="4" cy="-4" rx="3.6" ry="6" />
          </g>
        ))}
        <ellipse cy="-54" rx="2.6" ry="5" />
      </g>
    );
  return (
    <g>
      <path d="M0 2C-10-4-9-18 0-25 9-18 10-4 0 2Z" fill={tone.fill} stroke={tone.line} strokeWidth="1.2" />
      <path d="M-8-5C-5 4 5 4 8-5 5-3 3-5 0-9-3-5-5-3-8-5Z" fill="var(--leaf)" />
    </g>
  );
}

const plants = Array.from({ length: 27 }, (_, i) => {
  const height = 84 + ((i * 47) % 92);
  const bend = ((i * 31) % 36) - 18;
  const at = (t: number) => ({
    x: Math.round(2 * t * (1 - t) * (bend * 0.15) + t * t * bend),
    y: Math.round(-height * t),
  });
  const first = i % 2 ? 1 : -1;
  return {
    x: 24 + i * 60 + ((i * 17) % 21) - 10,
    base: 262 + ((i * 5) % 9),
    height,
    bend,
    kind: order[i % order.length],
    tone: tones[(i * 3 + (i >> 2)) % 4],
    scale: 0.9 + ((i * 7) % 5) / 12,
    leaves: [
      { ...at(0.16), side: first, size: 1 },
      { ...at(0.3), side: -first, size: 0.82 },
      ...(height > 125 ? [{ ...at(0.5), side: first, size: 0.56 }] : []),
    ],
  };
});

const far = Array.from({ length: 24 }, (_, i) => ({
  x: 4 + i * 69 + ((i * 29) % 30),
  height: 96 + ((i * 37) % 78),
  lean: ((i * 23) % 20) - 10,
  tone: tones[(i * 5 + 1) % 3],
}));

const grass = Array.from({ length: 64 }, (_, i) => {
  const x = i * 25.4 + ((i * 11) % 13);
  const h = 13 + ((i * 7) % 15);
  return `M${x.toFixed(0)} 284q${-3 - (i % 4)} ${-h * 0.6} ${-7 + (i % 5)} ${-h}M${(x + 4).toFixed(0)} 284q1 ${-h * 0.7} ${2 + (i % 3)} ${-h - 5}M${(x + 8).toFixed(0)} 284q3 ${-h * 0.5} ${7 + (i % 4)} ${-h + 2}`;
}).join("");

export function Garden() {
  return (
    <div aria-hidden="true" className="garden pointer-events-none relative h-[270px] sm:h-[max(330px,20.7vw)]">
      <svg viewBox="0 0 1600 330" preserveAspectRatio="xMidYMax slice" fill="none" strokeLinecap="round" strokeLinejoin="round" className="absolute inset-0 size-full">
        <g transform="translate(0 30)">
          <g opacity=".38">
            {far.map((f) => (
              <g key={f.x}>
                <path d={`M${f.x} 262Q${f.x} ${262 - f.height / 2} ${f.x + f.lean} ${262 - f.height}`} stroke="var(--leaf)" strokeWidth="1.8" />
                <circle cx={f.x + f.lean} cy={262 - f.height} r="7" fill={f.tone.fill} stroke={f.tone.line} />
              </g>
            ))}
          </g>
          <path d="M0 252C180 218 330 236 520 246 740 258 900 214 1120 228 1300 238 1450 256 1600 232V300H0Z" fill="var(--leaf)" opacity=".3" />
          {plants.map((p) => (
            <g key={p.x} transform={`translate(${p.x} ${p.base})`}>
              <g className="stem">
                <path d={`M0 0Q${Math.round(p.bend * 0.15)} ${Math.round(-p.height / 2)} ${p.bend} ${-p.height}`} stroke="var(--leaf)" strokeWidth="2.6" />
                {p.leaves.map((l) => (
                  <g key={l.y} transform={`translate(${l.x} ${l.y}) scale(${l.side * l.size} ${l.size})`}>
                    <path d="M0 0C5-16 17-28 33-33 32-17 20-3 0 0Z" fill="var(--leaf)" />
                    <path d="M3-2C12-9 20-17 27-26" stroke="var(--paper)" strokeOpacity=".45" />
                  </g>
                ))}
                <g transform={`translate(${p.bend} ${-p.height}) rotate(${Math.round(p.bend / 2)}) scale(${p.scale.toFixed(2)})`}>
                  <Flower kind={p.kind} tone={p.tone} />
                </g>
              </g>
            </g>
          ))}
          <path d={grass} stroke="var(--leaf)" strokeWidth="2" />
          <path d="M0 270C220 252 420 280 660 270 900 260 1080 282 1300 268 1430 260 1530 272 1600 266V300H0Z" fill="var(--leaf)" />
        </g>
      </svg>
      <ButterflyShape className="roam absolute top-10 left-[70%] w-8 text-[#a893d6]" />
      <ButterflyShape className="roam absolute top-16 left-[24%] w-6 text-rose [animation-delay:-7s]" />
    </div>
  );
}
