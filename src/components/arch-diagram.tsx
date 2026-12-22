"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Arch } from "@/content/projects";

type Wire = { id: string; d: string; x: number; y: number; label: string; step: number };

function curve(x1: number, y1: number, x2: number, y2: number, flat: boolean) {
  const cx1 = flat ? (x1 + x2) / 2 : x1;
  const cy1 = flat ? y1 : (y1 + y2) / 2;
  const cx2 = flat ? (x1 + x2) / 2 : x2;
  const cy2 = flat ? y2 : (y1 + y2) / 2;
  return {
    d: `M${x1} ${y1}C${cx1} ${cy1} ${cx2} ${cy2} ${x2} ${y2}`,
    x: (x1 + 3 * cx1 + 3 * cx2 + x2) / 8,
    y: (y1 + 3 * cy1 + 3 * cy2 + y2) / 8,
  };
}

export function ArchDiagram({ arch }: { arch: Arch }) {
  const box = useRef<HTMLDivElement>(null);
  const [wires, setWires] = useState<Wire[]>([]);
  const [step, setStep] = useState(1);
  const [paused, setPaused] = useState(false);

  useLayoutEffect(() => {
    const root = box.current;
    if (!root) return;
    const draw = () => {
      const base = root.getBoundingClientRect();
      const rect = (id: string) => root.querySelector(`[data-node="${id}"]`)?.getBoundingClientRect();
      setWires(
        arch.edges.flatMap((edge) => {
          const a = rect(edge.from);
          const b = rect(edge.to);
          if (!a || !b) return [];
          const midA = { x: a.left + a.width / 2 - base.left, y: a.top + a.height / 2 - base.top };
          const midB = { x: b.left + b.width / 2 - base.left, y: b.top + b.height / 2 - base.top };
          let path;
          if (b.left >= a.right - 1) path = curve(a.right - base.left, midA.y, b.left - base.left, midB.y, true);
          else if (b.right <= a.left + 1) path = curve(a.left - base.left, midA.y, b.right - base.left, midB.y, true);
          else if (b.top >= a.bottom - 1) path = curve(midA.x, a.bottom - base.top, midB.x, b.top - base.top, false);
          else path = curve(midA.x, a.top - base.top, midB.x, b.bottom - base.top, false);
          return [{ id: `${edge.from}-${edge.to}`, label: edge.label, step: edge.step, ...path }];
        }),
      );
    };
    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(root);
    return () => observer.disconnect();
  }, [arch]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setStep((s) => (s % arch.steps.length) + 1), 3200);
    return () => clearInterval(timer);
  }, [paused, arch.steps.length]);

  const compact = arch.zones.length > 3;
  const live = new Set(arch.edges.filter((e) => e.step === step).flatMap((e) => [e.from, e.to]));

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div ref={box} className={`circuit relative overflow-hidden rounded-3xl border border-line px-4 py-8 sm:py-10 ${compact ? "is-compact sm:px-5" : "sm:px-8"}`}>
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible max-sm:hidden">
          {wires.map((wire) => (
            <g key={wire.id} className={wire.step === step ? "" : "opacity-35"} style={{ transition: "opacity .4s" }}>
              <path d={wire.d} className="wire" />
              {wire.step === step && <path d={wire.d} className="wire-flow" />}
            </g>
          ))}
        </svg>
        <div className={`relative flex flex-col sm:flex-row sm:items-stretch sm:justify-between ${compact ? "sm:gap-6" : "sm:gap-14"}`}>
          {arch.zones.map((zone, i) => (
            <div key={zone.label} className="contents">
              {i > 0 && <span aria-hidden="true" className="mobile-link mx-auto h-9 w-px sm:hidden" />}
            <div className="zone flex flex-col items-center rounded-2xl px-3 pt-3 pb-4 sm:px-4">
              <span className="font-mono text-[11px] tracking-[.18em] text-muted uppercase">{zone.label}</span>
              <div className="mt-3 flex w-full flex-1 flex-wrap justify-center gap-2 sm:w-auto sm:flex-col sm:flex-nowrap sm:justify-around sm:gap-5">
                {zone.nodes.map((node) => (
                  <div
                    key={node.id}
                    data-node={node.id}
                    className={`chip-node ${node.hub ? "is-hub" : ""} ${live.has(node.id) ? "is-live" : ""}`}
                  >
                    <span className="block text-[15px] font-medium">{node.label}</span>
                    <span className="mt-0.5 block font-mono text-[12px] text-muted">{node.tech}</span>
                  </div>
                ))}
              </div>
            </div>
            </div>
          ))}
        </div>
        {wires.map((wire) => (
          <button
            key={wire.id}
            type="button"
            onClick={() => setStep(wire.step)}
            className={`wire-label absolute z-10 -translate-x-1/2 -translate-y-1/2 max-sm:hidden ${wire.step === step ? "is-live" : ""}`}
            style={{ left: wire.x, top: wire.y }}
          >
            <span className="wire-step">{wire.step}</span>
            {!compact && <span>{wire.label}</span>}
          </button>
        ))}
      </div>

      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        {arch.steps.map((item, i) => (
          <li key={item.title} className={i === arch.steps.length - 1 && arch.steps.length % 2 ? "sm:col-span-2" : ""}>
            <button
              type="button"
              onClick={() => setStep(i + 1)}
              onMouseEnter={() => setStep(i + 1)}
              onFocus={() => setStep(i + 1)}
              className={`step-card flex size-full gap-4 p-4 text-left sm:p-5 ${step === i + 1 ? "is-live" : ""}`}
            >
              <span className="wire-step mt-0.5 shrink-0">{i + 1}</span>
              <span>
                <span className="block font-medium">{item.title}</span>
                <span className="mt-1 block text-[15px] text-muted">{item.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
