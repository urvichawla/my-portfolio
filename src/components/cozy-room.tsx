"use client";

import { useRef, useState } from "react";

const petal = "M0 0 C-10 -6 -13 -17 -6 -23 L0 -19.5 L6 -23 C13 -17 10 -6 0 0 Z";

function Sakura({ x, y, s = 1, d = 0, o = 1 }: { x: number; y: number; s?: number; d?: number; o?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <g className="cr-bloom" style={{ animationDelay: `${d}s` }}>
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d={petal} transform={`rotate(${a})`} fill="url(#cr-petal-g)" stroke="#f28db0" strokeWidth=".7" />
        ))}
        {[36, 108, 180, 252, 324].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <path d="M0 0 V-9" stroke="#e0507f" strokeWidth=".9" />
            <circle cy="-9.5" r="1.4" fill="#ffd36b" />
          </g>
        ))}
        <circle r="3.4" fill="#e85d8c" />
      </g>
    </g>
  );
}

const stars = [
  [206, 196], [236, 252], [262, 188], [292, 226], [214, 300], [276, 330], [348, 330], [404, 312], [420, 206], [384, 186], [330, 196],
] as const;

const towers = [
  [184, 420, 26], [212, 398, 34], [250, 430, 22], [276, 404, 30], [318, 386, 28], [350, 414, 34], [390, 396, 26], [418, 424, 24],
] as const;

const petals = [
  [80, 0, 9], [190, 2.6, 11], [300, 5.2, 10], [420, 1.4, 12], [540, 3.8, 9], [610, 6.4, 11], [250, 7.6, 10], [480, 8.8, 12],
  [140, 4.4, 13], [360, 10, 10], [580, 0.8, 10], [520, 5.8, 13], [450, 3, 11], [620, 9.4, 12], [30, 6.8, 12], [400, 7, 9],
] as const;

const branch = [
  [626, 22, 1.15], [586, 38, 1.25], [546, 52, 1.05], [508, 64, 1.15], [470, 72, 0.95], [432, 82, 1], [396, 92, 0.85], [366, 98, 0.7],
  [578, 92, 1.15], [572, 132, 1], [592, 170, 0.95], [612, 206, 0.8], [500, 104, 0.9], [488, 140, 0.85], [482, 172, 0.7],
  [620, 78, 1.05], [616, 124, 0.9], [540, 22, 0.85], [458, 46, 0.75], [628, 162, 0.85], [418, 116, 0.65], [528, 92, 0.7],
] as const;

const buds = [[600, 236], [476, 196], [350, 108], [636, 196], [444, 112]] as const;

const front = [[18, 596, 1.15], [58, 620, 1], [98, 586, 0.9], [134, 616, 0.8], [36, 640, 0.95], [6, 630, 0.8]] as const;

const glow = [
  [120, 360], [470, 300], [160, 210], [430, 470], [600, 400],
] as const;

type Burst = { id: number; x: number; y: number };

const rays = [0, 45, 90, 135, 180, 225, 270, 315];

export function CozyRoom() {
  const ref = useRef<SVGSVGElement>(null);
  const [awake, setAwake] = useState(false);
  const [lamp, setLamp] = useState(true);
  const [bursts, setBursts] = useState<Burst[]>([]);

  const toPoint = (cx: number, cy: number) => {
    const svg = ref.current;
    const m = svg?.getScreenCTM();
    if (!svg || !m) return null;
    const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  const burst = (x: number, y: number) => {
    const id = Date.now() + Math.random();
    setBursts((b) => [...b.slice(-6), { id, x, y }]);
    setTimeout(() => setBursts((b) => b.filter((i) => i.id !== id)), 1500);
  };

  const onDown = (e: React.PointerEvent) => {
    const p = toPoint(e.clientX, e.clientY);
    if (p) burst(p.x, p.y);
  };

  const onMove = (e: React.PointerEvent) => {
    const svg = ref.current;
    if (!svg || e.pointerType !== "mouse") return;
    const r = svg.getBoundingClientRect();
    svg.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    svg.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  const onLeave = () => {
    ref.current?.style.setProperty("--px", "0");
    ref.current?.style.setProperty("--py", "0");
  };

  return (
    <svg
      ref={ref}
      viewBox="0 0 640 640"
      className={`cozy block h-auto w-full overflow-visible select-none ${lamp ? "" : "lamp-off"}`}
      role="img"
      aria-label="A cat asleep on my desk by a window at night"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <defs>
        <linearGradient id="cr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c0a18" />
          <stop offset=".7" stopColor="#1d1630" />
          <stop offset="1" stopColor="#3a2340" />
        </linearGradient>
        <radialGradient id="cr-moon-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffe9d6" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffe9d6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cr-moon" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#fff8ee" />
          <stop offset="1" stopColor="#f3d9c4" />
        </radialGradient>
        <radialGradient id="cr-lamp-wall" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffb98a" stopOpacity=".42" />
          <stop offset=".5" stopColor="#ff9bb0" stopOpacity=".14" />
          <stop offset="1" stopColor="#ff9bb0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="cr-cone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd2a6" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd2a6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cr-lid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5a4452" />
          <stop offset="1" stopColor="#2f2430" />
        </linearGradient>
        <linearGradient id="cr-cat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff6f8" />
          <stop offset="1" stopColor="#f2d4de" />
        </linearGradient>
        <radialGradient id="cr-petal-g" cx=".5" cy="1" r="1">
          <stop offset="0" stopColor="#ff7fac" />
          <stop offset=".55" stopColor="#ffb3cd" />
          <stop offset="1" stopColor="#ffe1eb" />
        </radialGradient>
        <clipPath id="cr-glass">
          <rect x="186" y="176" width="248" height="288" />
        </clipPath>
      </defs>

      <circle cx="420" cy="420" r="300" fill="url(#cr-lamp-wall)" className="cr-flicker cr-lamp-light" />

      <g clipPath="url(#cr-glass)">
        <g className="cr-depth-far">
        <rect x="160" y="150" width="300" height="340" fill="url(#cr-sky)" />
        {stars.map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 3} L${x + 0.8} ${y - 0.8} L${x + 3} ${y} L${x + 0.8} ${y + 0.8} L${x} ${y + 3} L${x - 0.8} ${y + 0.8} L${x - 3} ${y} L${x - 0.8} ${y - 0.8} Z`} fill="#fff" className="cr-star" style={{ animationDelay: `${i * 0.43}s` }} />
        ))}
        <g className="cr-hit cr-moon"><circle cx="352" cy="236" r="70" fill="url(#cr-moon-glow)" className="cr-moon-glow" />
        <circle cx="352" cy="236" r="30" fill="url(#cr-moon)" />
        <circle cx="342" cy="228" r="5" fill="#e8cdb8" opacity=".6" />
        <circle cx="362" cy="246" r="7" fill="#e8cdb8" opacity=".5" />
        <circle cx="358" cy="222" r="3" fill="#e8cdb8" opacity=".6" /></g>
        <path d="M420 190 L340 230" className="cr-shoot" />
        <g className="cr-clouds">
          <path d="M160 372 C180 352 210 356 220 366 C236 346 270 350 278 370 C300 364 320 376 316 392 L160 392 Z" fill="#2a2140" opacity=".9" />
          <path d="M330 360 C346 344 372 348 380 360 C396 350 420 356 424 372 L330 372 Z" fill="#2a2140" opacity=".8" />
        </g>
        {towers.map(([x, top, w], i) => (
          <g key={i}>
            <rect x={x} y={top} width={w} height={464 - top} fill="#17121f" />
            {Array.from({ length: 4 }).map((_, j) => (
              <rect key={j} x={x + 5 + (j % 2) * (w / 2 - 2)} y={top + 9 + Math.floor(j / 2) * 13} width="4" height="5" fill="#ffcf8f" className="cr-lit" style={{ animationDelay: `${(i * 4 + j) * 0.53}s` }} />
            ))}
          </g>
        ))}
        </g>
      </g>
      <rect x="186" y="176" width="248" height="288" className="cr-frame" />
      <path d="M310 176 V464 M186 318 H434" className="cr-mullion" />
      <rect x="180" y="144" width="260" height="32" rx="3" className="cr-wood" />
      {[152, 160, 168].map((y) => (
        <path key={y} d={`M186 ${y} H434`} className="cr-blind" />
      ))}
      <rect x="176" y="462" width="268" height="10" rx="2" className="cr-wood" />

      <rect x="30" y="258" width="128" height="8" rx="2" className="cr-wood" />
      <rect x="30" y="376" width="128" height="8" rx="2" className="cr-wood" />
      <rect x="108" y="236" width="40" height="10" rx="2" className="cr-book-a" />
      <rect x="112" y="246" width="34" height="12" rx="2" className="cr-book-b" />
      {[[62, 46], [76, 54], [92, 50], [106, 58], [122, 44]].map(([x, h], i) => (
        <rect key={i} x={x} y={376 - h} width="13" height={h} rx="2" className={i % 2 ? "cr-book-a" : "cr-book-b"} />
      ))}
      <rect x="140" y="360" width="10" height="16" rx="2" className="cr-book-a" />

      <g className="cr-hit cr-plant"><g className="cr-sway" style={{ transformOrigin: "68px 236px" }}>
        <path d="M58 236 C54 270 62 300 56 340 M70 236 C78 268 74 300 82 330 M64 236 C64 250 60 262 64 284" className="cr-stem" />
        {[[54, 262], [60, 292], [56, 322], [80, 258], [76, 288], [82, 316], [62, 276]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="7" ry="4" className="cr-leaf" transform={`rotate(${i % 2 ? 35 : -35} ${x} ${y})`} />
        ))}
        <path d="M50 258 h36 l-4 -24 h-28 z" className="cr-pot" />
        <path d="M60 234 C52 220 44 216 38 220 M68 234 C70 218 80 212 88 214 M64 234 C62 216 66 206 70 200" className="cr-stem" />
        <ellipse cx="42" cy="220" rx="9" ry="4.5" className="cr-leaf" transform="rotate(-20 42 220)" />
        <ellipse cx="84" cy="214" rx="9" ry="4.5" className="cr-leaf" transform="rotate(20 84 214)" />
        <ellipse cx="70" cy="202" rx="7" ry="3.5" className="cr-leaf" transform="rotate(-70 70 202)" />
      </g></g>

      <g className="cr-hit cr-note-hit"><g className="cr-note" style={{ transformOrigin: "520px 238px" }}>
        <rect x="474" y="240" width="92" height="104" rx="3" className="cr-paper" transform="rotate(3 520 292)" />
        <circle cx="520" cy="244" r="3.5" fill="var(--neon)" />
        <g transform="rotate(3 520 292)" className="cr-hand">
          <text x="520" y="274" textAnchor="middle">Build</text>
          <text x="520" y="300" textAnchor="middle">Explore</text>
          <text x="520" y="326" textAnchor="middle">Grow ♡</text>
        </g>
      </g></g>

      <rect x="40" y="520" width="600" height="12" rx="3" className="cr-wood" />
      <rect x="60" y="532" width="560" height="22" className="cr-wood-dark" />
      <rect x="72" y="554" width="12" height="90" className="cr-wood-dark" />
      <rect x="96" y="560" width="10" height="64" rx="2" className="cr-book-a" opacity=".6" />
      <rect x="110" y="566" width="12" height="58" rx="2" className="cr-book-b" opacity=".6" />

      <rect x="96" y="504" width="104" height="16" rx="3" className="cr-book-a" />
      <rect x="102" y="490" width="96" height="14" rx="3" className="cr-book-b" />
      <rect x="98" y="478" width="92" height="12" rx="3" className="cr-book-a" />

      <g className="cr-hit cr-vase-hit"><g className="cr-sway-slow cr-vase-flowers" style={{ transformOrigin: "144px 470px" }}>
        <path d="M144 440 C138 410 124 392 112 382 M144 440 C146 404 152 384 160 366 M144 440 C150 414 166 398 180 392 M144 440 C140 418 134 402 136 380" className="cr-stem" />
        <Sakura x={112} y={382} s={0.62} d={0} />
        <Sakura x={160} y={366} s={0.7} d={0.4} />
        <Sakura x={180} y={392} s={0.58} d={0.8} />
        <Sakura x={136} y={378} s={0.5} d={1.2} />
        <Sakura x={124} y={410} s={0.46} d={1.6} />
        <Sakura x={166} y={418} s={0.42} d={2} />
      </g>
      <path d="M128 478 C122 466 126 450 136 446 L136 436 L152 436 L152 446 C162 450 166 466 160 478 Z" className="cr-vase" />
      </g>

      <g className="cr-hit cr-laptop">
      <circle cx="404" cy="452" r="80" fill="url(#cr-lamp-wall)" className="cr-screen-glow" />
      <path d="M350 418 L464 424 L454 516 L340 516 Z" fill="url(#cr-lid)" />
      <path d="M350 418 L464 424" stroke="#7a5c6c" strokeWidth="2" />
      <g className="cr-logo" style={{ transformOrigin: "402px 468px" }}><Sakura x={402} y={468} s={0.42} o={0.85} /></g>
      <path d="M326 516 H478 L472 522 H332 Z" fill="#3e2f3c" />
      </g>

      <g
        className={`cr-hit cr-cat ${awake ? "is-awake" : ""}`}
        onPointerEnter={(e) => e.pointerType === "mouse" && setAwake(true)}
        onPointerLeave={() => setAwake(false)}
        onClick={() => setAwake((a) => !a)}
      >
        <ellipse cx="268" cy="522" rx="84" ry="6" fill="#000" opacity=".18" />
        <g className="cr-breathe" style={{ transformOrigin: "270px 520px" }}>
          <path d="M220 518 C214 496 236 476 276 476 C312 476 330 494 326 518 Z" fill="url(#cr-cat)" className="cr-line" />
          <path d="M236 488 C250 482 262 482 270 486" className="cr-fur" />
          <path d="M296 484 C306 486 314 492 318 500" className="cr-fur" />
        </g>
        <g className="cr-tail" style={{ transformOrigin: "222px 520px" }}>
          <path d="M222 516 C200 518 204 532 234 530 C262 528 292 526 306 520" className="cr-tail-line" />
          <path d="M222 516 C200 518 204 532 234 530 C262 528 292 526 306 520" className="cr-tail-fill" />
        </g>
        <g className="cr-headbob" style={{ transformOrigin: "320px 510px" }}>
          <path d="M288 476 C284 462 286 448 292 442 C300 446 308 456 312 466 Z" fill="url(#cr-cat)" className="cr-line" />
          <path d="M292 470 C291 462 292 455 294 451 C298 455 302 460 304 466 Z" fill="#f7b6ca" />
          <g className="cr-ear" style={{ transformOrigin: "334px 470px" }}>
            <path d="M318 466 C322 456 330 446 338 442 C342 448 344 462 342 476 Z" fill="url(#cr-cat)" className="cr-line" />
            <path d="M324 464 C327 458 332 452 336 450 C338 455 339 462 338 468 Z" fill="#f7b6ca" />
          </g>
          <path d="M280 496 C278 474 294 460 314 460 C336 460 350 474 348 496 C352 500 350 506 346 508 C340 518 326 522 314 522 C300 522 288 518 282 508 C277 506 276 500 280 496 Z" fill="url(#cr-cat)" className="cr-line" />
          <path d="M306 464 q3 -4 6 0 q3 -4 6 0" className="cr-fur" />
          <g className="cr-eyes-closed">
            <path d="M293 495 q6 6 12 0 M322 495 q6 6 12 0" stroke="#5a3a48" strokeWidth="1.9" fill="none" strokeLinecap="round" />
            <path d="M293 495 l-3 -2 M334 495 l3 -2" stroke="#5a3a48" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <g className="cr-eyes-open">
            <ellipse cx="299" cy="496" rx="4" ry="4.8" fill="#3d2834" />
            <ellipse cx="328" cy="496" rx="4" ry="4.8" fill="#3d2834" />
            <circle cx="300.5" cy="494" r="1.6" fill="#fff" />
            <circle cx="329.5" cy="494" r="1.6" fill="#fff" />
          </g>
          <ellipse cx="294" cy="505" rx="6.5" ry="3.6" fill="#ff9fbe" opacity=".65" />
          <ellipse cx="334" cy="505" rx="6.5" ry="3.6" fill="#ff9fbe" opacity=".65" />
          <path d="M312 501 h4 l-2 2.4 z" fill="#f08aab" />
          <path d="M310 506 q2 2.4 4 0 q2 2.4 4 0" stroke="#c9708e" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <path d="M282 502 l-12 -2 M282 507 l-11 3 M346 502 l12 -2 M346 507 l11 3" stroke="#e2c2cd" strokeWidth=".9" strokeLinecap="round" />
        </g>
        <path d="M290 520 C288 512 296 508 304 510 C310 512 310 518 308 521 Z" fill="#fff8fa" className="cr-line" />
        <path d="M316 521 C314 512 322 508 330 510 C336 512 336 518 334 521 Z" fill="#fff8fa" className="cr-line" />
        <path d="M297 516 v4 M302 516 v4 M323 516 v4 M328 516 v4" stroke="#e7b3c4" strokeWidth="1" strokeLinecap="round" />
        <g className="cr-zzzs">
          {[0, 1.3, 2.6].map((d, i) => (
            <text key={i} x={348 + i * 6} y={466 - i * 4} className="cr-zzz" style={{ animationDelay: `${d}s` }}>z</text>
          ))}
        </g>
        <g className="cr-hearts">
          {[[298, 0], [330, 0.25], [314, 0.5]].map(([x, d], i) => (
            <path key={i} d={`M${x} 452 c0 -5 7 -5 7 0 c0 -5 7 -5 7 0 c0 6 -7 9 -7 10 c0 -1 -7 -4 -7 -10 z`} className="cr-heart" style={{ animationDelay: `${d}s` }} />
          ))}
        </g>
      </g>

      <path d="M466 392 L380 520 H580 Z" fill="url(#cr-cone)" className="cr-flicker cr-lamp-light" />
      <g
        className="cr-hit cr-lamp"
        onClick={(e) => {
          e.stopPropagation();
          setLamp((l) => !l);
        }}
      >
      <ellipse cx="548" cy="520" rx="28" ry="6" className="cr-metal" />
      <path d="M548 516 L530 430 L488 388" className="cr-arm" />
      <circle cx="530" cy="430" r="4" className="cr-metal" />
      <path d="M446 380 L492 362 L504 386 L460 402 Z" className="cr-metal" />
      <ellipse cx="478" cy="396" rx="18" ry="5" fill="#ffe2bf" transform="rotate(-20 478 396)" className="cr-bulb" />
      </g>

      <g className="cr-hit cr-mug">
      <g className="cr-steam">
        <path d="M486 476 c-6 -9 6 -14 0 -24" />
        <path d="M496 474 c-6 -9 6 -14 0 -24" style={{ animationDelay: "1s" }} />
      </g>
      <path d="M476 484 h34 v26 a8 8 0 0 1 -8 8 h-18 a8 8 0 0 1 -8 -8 z" fill="#f3b6c8" />
      <path d="M510 490 a8 8 0 0 1 0 16" fill="none" stroke="#f3b6c8" strokeWidth="5" />
      <Sakura x={493} y={500} s={0.3} />
      <path d="M488 470 c0 -4 5 -4 5 0 c0 -4 5 -4 5 0 c0 4 -5 7 -5 7 c0 0 -5 -3 -5 -7 z" className="cr-mug-heart" />
      </g>

      <path d="M520 640 C516 596 530 566 572 560 L640 556 L640 640 Z" className="cr-chair" />
      <path d="M540 640 C540 604 552 584 584 578" stroke="#fff" strokeOpacity=".08" strokeWidth="3" fill="none" strokeLinecap="round" />
      <Sakura x={600} y={600} s={0.5} o={0.6} />

      <g className="cr-depth-near">
      <g
        className="cr-hit cr-branch"
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          const p = toPoint(e.clientX, e.clientY);
          if (p) burst(p.x, p.y);
        }}
      >
      <g className="cr-sway" style={{ transformOrigin: "660px 0px" }}>
        <path d="M660 10 C600 40 540 60 470 72 C430 78 400 92 350 104 M580 54 C568 100 586 160 604 232 M510 66 C496 110 484 150 478 192 M612 36 C622 80 630 130 636 194 M470 72 C460 90 450 100 444 112" className="cr-twig" />
        {buds.map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="4" ry="6" fill="#ff8fb6" stroke="#f28db0" strokeWidth=".6" />
        ))}
        {branch.map(([x, y, sc], i) => (
          <Sakura key={i} x={x} y={y} s={sc} d={i * 0.35} />
        ))}
      </g>
      </g>
      </g>

      {glow.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2" className="cr-firefly" style={{ animationDelay: `${i * 1.1}s` }} />
      ))}

      <g className="cr-depth-front"><g className="cr-hit cr-sway-slow" style={{ transformOrigin: "0px 640px" }}>
        <path d="M-10 640 C20 616 60 600 140 580 M40 612 C50 630 52 640 50 650" className="cr-twig" />
        {front.map(([x, y, sc], i) => (
          <Sakura key={i} x={x} y={y} s={sc} d={i * 0.5} o={0.9} />
        ))}
      </g></g>

      {petals.map(([x, d, t], i) => (
        <g key={i} className="cr-petal" style={{ animationDelay: `${d}s`, animationDuration: `${t}s` }}>
          <g transform={`translate(${x} -12) scale(.42)`}>
            <path d={petal} fill="url(#cr-petal-g)" className="cr-flip" style={{ animationDelay: `${d / 3}s` }} />
          </g>
        </g>
      ))}
      {bursts.map((b) => (
        <g key={b.id} transform={`translate(${b.x} ${b.y})`} className="pointer-events-none">
          {rays.map((a, i) => (
            <g key={a} transform={`rotate(${a + (i % 2) * 20})`}>
              <g className="cr-burst" style={{ animationDelay: `${i * 0.02}s` }}>
                <path d={petal} transform="scale(.45)" fill="url(#cr-petal-g)" />
              </g>
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
