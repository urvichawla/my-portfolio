"use client";

import { AnimatePresence, motion } from "motion/react";
import { TechIcon, techColor } from "./tech-icon";

const petal = "M0 0 C-10 -6 -13 -17 -6 -23 L0 -19.5 L6 -23 C13 -17 10 -6 0 0 Z";

const spots = [
  { x: 300, y: 222, l: 70 },
  { x: 470, y: 150, l: 78 },
  { x: 640, y: 168, l: 60 },
  { x: 520, y: 400, l: 26 },
  { x: 150, y: 318, l: 82 },
  { x: 790, y: 286, l: 74 },
  { x: 318, y: 418, l: 56 },
  { x: 700, y: 404, l: 70 },
];

const rows = [
  [118, [330, 430, 530, 630]],
  [204, [180, 280, 380, 480, 580, 680, 780]],
  [292, [130, 230, 330, 630, 730]],
  [378, [180, 280, 680, 780]],
  [462, [420, 600]],
] as const;

const dense = rows.flatMap(([cy, xs], r) => xs.map((x, i) => ({ x, y: cy - 30, l: 14 + ((i + r) % 3) * 5 })));

const flowers = [
  [120, 312, 0.8], [96, 300, 0.6], [150, 296, 0.55], [292, 212, 0.75], [270, 200, 0.55], [330, 196, 0.6], [452, 140, 0.8], [490, 128, 0.7],
  [430, 120, 0.55], [520, 110, 0.6], [628, 156, 0.75], [664, 142, 0.6], [700, 170, 0.55], [810, 268, 0.8], [840, 250, 0.6], [770, 252, 0.55],
  [300, 404, 0.6], [280, 420, 0.5], [722, 392, 0.65], [748, 380, 0.5], [580, 96, 0.5], [390, 160, 0.5], [860, 300, 0.5], [220, 260, 0.5],
] as const;

const petals = [
  [80, 0, 10], [240, 2.2, 12], [400, 4.6, 11], [560, 1.2, 13], [720, 3.4, 10], [860, 5.8, 12], [160, 7, 13], [640, 8.2, 11], [480, 9.4, 12],
] as const;

function Bloom({ x, y, s, d }: { x: number; y: number; s: number; d: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="cr-bloom" style={{ animationDelay: `${d}s` }}>
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d={petal} transform={`rotate(${a})`} fill="url(#st-petal)" stroke="#f28db0" strokeWidth=".7" />
        ))}
        <circle r="3.4" fill="#e85d8c" />
        {[36, 108, 180, 252, 324].map((a) => (
          <circle key={a} cy="-9" r="1.4" fill="#ffd36b" transform={`rotate(${a})`} />
        ))}
      </g>
    </g>
  );
}

export function SkillTree({ items }: { items: string[] }) {
  const many = items.length > spots.length;
  const places = many ? dense : spots;
  return (
    <div className={`skill-tree relative mx-auto aspect-[880/640] w-full max-w-[880px] ${many ? "is-dense" : ""}`}>
      <svg viewBox="0 0 880 640" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <radialGradient id="st-petal" cx=".5" cy="1" r="1">
            <stop offset="0" stopColor="#ff7fac" />
            <stop offset=".55" stopColor="#ffb3cd" />
            <stop offset="1" stopColor="#ffe1eb" />
          </radialGradient>
          <linearGradient id="st-bark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" className="st-bark-1" />
            <stop offset="1" className="st-bark-2" />
          </linearGradient>
          <radialGradient id="st-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ff6fb7" stopOpacity=".18" />
            <stop offset="1" stopColor="#ff6fb7" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="st-cat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff6f8" />
            <stop offset="1" stopColor="#f2d4de" />
          </linearGradient>
        </defs>

        <ellipse cx="480" cy="300" rx="420" ry="300" fill="url(#st-glow)" />

        <ellipse cx="470" cy="606" rx="280" ry="26" className="st-ground" />
        {Array.from({ length: 26 }).map((_, i) => {
          const x = 220 + i * 19 + (i % 3) * 4;
          return <path key={i} d={`M${x} 604 l${i % 2 ? -3 : 3} -${8 + (i % 4) * 3}`} className="st-grass" />;
        })}

        <g className="st-tree">
          <path d="M490 604 C496 560 500 520 500 470 C500 430 492 400 478 372 L512 366 C530 400 540 440 538 480 C536 530 540 570 556 604 Z" fill="url(#st-bark)" />
          <path d="M484 376 C440 340 360 330 300 330 C240 330 190 318 140 300" className="st-branch" strokeWidth="16" />
          <path d="M300 330 C250 300 236 270 220 250" className="st-branch" strokeWidth="7" />
          <path d="M486 372 C470 320 420 270 300 240" className="st-branch" strokeWidth="12" />
          <path d="M494 366 C490 300 480 220 470 150 C466 130 460 120 440 110" className="st-branch" strokeWidth="14" />
          <path d="M478 220 C500 180 540 130 590 96" className="st-branch" strokeWidth="6" />
          <path d="M506 368 C540 300 590 220 640 170 C660 150 690 140 720 150" className="st-branch" strokeWidth="12" />
          <path d="M520 380 C600 340 700 300 790 280 C820 274 850 280 870 300" className="st-branch" strokeWidth="13" />
          <path d="M524 430 C600 420 660 400 720 390" className="st-branch" strokeWidth="8" />
          <path d="M498 440 C440 430 380 420 300 410" className="st-branch" strokeWidth="8" />
          <path d="M500 560 C496 520 504 480 500 450" className="st-bark-line" />
          <path d="M520 590 C514 540 520 500 516 460" className="st-bark-line" />
        </g>

        <g className="st-sway" style={{ transformOrigin: "500px 380px" }}>
          {flowers.map(([x, y, s], i) => (
            <Bloom key={i} x={x} y={y} s={s} d={i * 0.3} />
          ))}
        </g>

        <g transform="translate(-38 66)">
          <ellipse cx="268" cy="522" rx="84" ry="6" fill="#000" opacity=".2" />
          <g className="cr-breathe" style={{ transformOrigin: "270px 520px" }}>
            <path d="M220 518 C214 496 236 476 276 476 C312 476 330 494 326 518 Z" fill="url(#st-cat)" className="cr-line" />
            <path d="M236 488 C250 482 262 482 270 486 M296 484 C306 486 314 492 318 500" className="cr-fur" />
          </g>
          <g className="cr-tail" style={{ transformOrigin: "222px 520px" }}>
            <path d="M222 516 C200 518 204 532 234 530 C262 528 292 526 306 520" className="cr-tail-line" />
            <path d="M222 516 C200 518 204 532 234 530 C262 528 292 526 306 520" className="cr-tail-fill" />
          </g>
          <g className="cr-headbob" style={{ transformOrigin: "320px 510px" }}>
            <path d="M288 476 C284 462 286 448 292 442 C300 446 308 456 312 466 Z" fill="url(#st-cat)" className="cr-line" />
            <path d="M292 470 C291 462 292 455 294 451 C298 455 302 460 304 466 Z" fill="#f7b6ca" />
            <path d="M318 466 C322 456 330 446 338 442 C342 448 344 462 342 476 Z" fill="url(#st-cat)" className="cr-line" />
            <path d="M324 464 C327 458 332 452 336 450 C338 455 339 462 338 468 Z" fill="#f7b6ca" />
            <path d="M280 496 C278 474 294 460 314 460 C336 460 350 474 348 496 C352 500 350 506 346 508 C340 518 326 522 314 522 C300 522 288 518 282 508 C277 506 276 500 280 496 Z" fill="url(#st-cat)" className="cr-line" />
            <path d="M293 495 q6 6 12 0 M322 495 q6 6 12 0" stroke="#5a3a48" strokeWidth="1.9" fill="none" strokeLinecap="round" />
            <ellipse cx="294" cy="505" rx="6.5" ry="3.6" fill="#ff9fbe" opacity=".65" />
            <ellipse cx="334" cy="505" rx="6.5" ry="3.6" fill="#ff9fbe" opacity=".65" />
            <path d="M312 501 h4 l-2 2.4 z" fill="#f08aab" />
            <path d="M310 506 q2 2.4 4 0 q2 2.4 4 0" stroke="#c9708e" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          </g>
          <ellipse cx="304" cy="520" rx="9" ry="5" fill="#fff8fa" className="cr-line" />
          <ellipse cx="328" cy="520" rx="9" ry="5" fill="#fff8fa" className="cr-line" />
          {[0, 1.3, 2.6].map((d, i) => (
            <text key={i} x={350 + i * 6} y={462 - i * 4} className="cr-zzz" style={{ animationDelay: `${d}s` }}>z</text>
          ))}
        </g>

        <g className="st-note">
          <text x="660" y="566" transform="rotate(-8 660 566)">Always learning… ♡</text>
          <path d="M640 586 C622 600 604 604 588 600 M596 594 L586 600 L596 606" />
        </g>

        {petals.map(([x, d, t], i) => (
          <g key={i} className="cr-petal" style={{ animationDelay: `${d}s`, animationDuration: `${t}s` }}>
            <g transform={`translate(${x} -12) scale(.42)`}>
              <path d={petal} fill="url(#st-petal)" className="cr-flip" style={{ animationDelay: `${d / 3}s` }} />
            </g>
          </g>
        ))}
      </svg>

      <AnimatePresence mode="popLayout">
        {items.slice(0, places.length).map((item, i) => {
          const s = places[i];
          return (
            <motion.div
              key={item}
              className="absolute"
              style={{ left: `${(s.x / 880) * 100}%`, top: `${((s.y - s.l) / 640) * 100}%` }}
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 14, delay: i * (many ? 0.03 : 0.06) } }}
              exit={{ opacity: 0, y: 20, transition: { duration: 0.2 } }}
            >
              <div className="st-hang" style={{ animationDelay: `${i * -0.7}s` }}>
                <span className="st-thread" style={{ height: `${(s.l / 640) * 100}cqh` }} />
                <div
                  className="st-bubble"
                  style={{ "--brand": techColor(item) } as React.CSSProperties}
                  title={item}
                >
                  <TechIcon name={item} className={many ? "size-[clamp(14px,3.4cqw,28px)]" : "size-6 sm:size-9"} />
                  <span>{item}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
