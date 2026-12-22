"use client";

import { useEffect, useState } from "react";
import type { Flow } from "@/content/site";

export function SequenceDiagram({ flow }: { flow: Flow }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = flow.actors.length;
  const col = (id: string) => flow.actors.findIndex((a) => a.id === id);
  const current = flow.messages[active];
  const step = flow.steps[current.step - 1];
  const involved = new Set([current.from, current.to]);

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % flow.messages.length), 2200);
    return () => clearInterval(timer);
  }, [paused, flow.messages.length]);

  return (
    <div className="seq rounded-3xl border border-line" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative hidden px-4 pt-6 pb-4 sm:block">
        <div className="pointer-events-none absolute inset-x-4 top-6 bottom-4 grid" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
          {flow.actors.map((actor) => (
            <span key={actor.id} className={`lifeline mx-auto w-px ${involved.has(actor.id) ? "is-live" : ""}`} />
          ))}
        </div>

        <div className="relative grid gap-x-2" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
          {flow.actors.map((actor) => (
            <div key={actor.id} className={`seq-actor ${involved.has(actor.id) ? "is-live" : ""}`}>
              <span className="block truncate text-[14px] font-medium">{actor.label}</span>
              <span className="block truncate font-mono text-[11px] text-muted">{actor.tech}</span>
            </div>
          ))}
        </div>

        <ol className="relative mt-4">
          {flow.messages.map((message, i) => {
            const a = col(message.from);
            const b = col(message.to);
            const lo = Math.min(a, b);
            const span = Math.abs(a - b) + 1;
            const inset = `${50 / span}%`;
            const state = i === active ? "is-live" : i < active ? "is-done" : "";
            return (
              <li key={i} className="grid h-12" style={{ gridTemplateColumns: `repeat(${count}, 1fr)` }}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className={`seq-msg relative ${state} ${message.reply ? "is-reply" : ""} ${b < a ? "to-left" : "to-right"}`}
                  style={{ gridColumn: `${lo + 1} / span ${span}` }}
                >
                  <span className="seq-line absolute top-[62%]" style={{ left: inset, right: inset }}>
                    <span className="seq-pulse" />
                  </span>
                  <span className="seq-label absolute top-[8%] left-1/2 -translate-x-1/2">
                    <span className="seq-num">{i + 1}</span>
                    {message.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <ol className="space-y-1.5 p-4 sm:hidden">
        {flow.messages.map((message, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className={`seq-row flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-left ${i === active ? "is-live" : ""}`}
            >
              <span className="seq-num shrink-0">{i + 1}</span>
              <span className="min-w-0 text-[13px]">
                <span className="font-medium">{flow.actors[col(message.from)].label}</span>
                <span className="mx-1.5 text-[var(--neon)]">{message.reply ? "⇠" : "→"}</span>
                <span className="font-medium">{flow.actors[col(message.to)].label}</span>
                <span className="block font-mono text-[11px] text-muted">{message.label}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-1 border-t border-line px-5 py-4 sm:flex-row sm:items-start sm:gap-4 sm:px-6">
        <span className="seq-step shrink-0 font-mono text-[11px] tracking-[.16em] uppercase">
          Step {current.step}/{flow.steps.length}
        </span>
        <p className="text-[15px]">
          <span className="font-medium">{step.title}. </span>
          <span className="text-muted">{step.text}</span>
        </p>
      </div>
    </div>
  );
}
