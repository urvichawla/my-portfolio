"use client";

import { useState } from "react";

export function Cat({ fill }: { fill: string }) {
  const [awake, setAwake] = useState(false);
  return (
    <g
      className={`cr-hit cr-cat ${awake ? "is-awake" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setAwake(true)}
      onPointerLeave={() => setAwake(false)}
      onClick={() => setAwake((a) => !a)}
    >
      <ellipse cx="268" cy="522" rx="84" ry="6" fill="#000" opacity=".18" />
      <g className="cr-breathe" style={{ transformOrigin: "270px 520px" }}>
        <path d="M220 518 C214 496 236 476 276 476 C312 476 330 494 326 518 Z" fill={fill} className="cr-line" />
        <path d="M236 488 C250 482 262 482 270 486" className="cr-fur" />
        <path d="M296 484 C306 486 314 492 318 500" className="cr-fur" />
      </g>
      <g className="cr-tail" style={{ transformOrigin: "222px 520px" }}>
        <path d="M222 516 C200 518 204 532 234 530 C262 528 292 526 306 520" className="cr-tail-line" />
        <path d="M222 516 C200 518 204 532 234 530 C262 528 292 526 306 520" className="cr-tail-fill" />
      </g>
      <g className="cr-headbob" style={{ transformOrigin: "320px 510px" }}>
        <path d="M288 476 C284 462 286 448 292 442 C300 446 308 456 312 466 Z" fill={fill} className="cr-line" />
        <path d="M292 470 C291 462 292 455 294 451 C298 455 302 460 304 466 Z" fill="#f7b6ca" />
        <g className="cr-ear" style={{ transformOrigin: "334px 470px" }}>
          <path d="M318 466 C322 456 330 446 338 442 C342 448 344 462 342 476 Z" fill={fill} className="cr-line" />
          <path d="M324 464 C327 458 332 452 336 450 C338 455 339 462 338 468 Z" fill="#f7b6ca" />
        </g>
        <path d="M280 496 C278 474 294 460 314 460 C336 460 350 474 348 496 C352 500 350 506 346 508 C340 518 326 522 314 522 C300 522 288 518 282 508 C277 506 276 500 280 496 Z" fill={fill} className="cr-line" />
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
  );
}
