"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Blossom } from "./blossom";
import { playTap } from "./bloom-sound";

type Flower = { id: number; x: number; y: number; angle: number };

export function ClickFlowers() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const next = useRef(0);

  useEffect(() => {
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const plant = (e: MouseEvent) => {
      const hit = (e.target as Element).closest("a, button, summary, label, [role=tab], [role=button], video");
      if (hit) {
        if (!hit.matches("video, .moon-toggle")) playTap();
        return;
      }
      if (getSelection()?.toString()) return;
      playTap();
      const id = next.current++;
      setFlowers((all) => [...all.slice(-11), { id, x: e.pageX, y: e.pageY, angle: (id * 47) % 72 }]);
      const timer = setTimeout(() => {
        timers.delete(timer);
        setFlowers((all) => all.filter((f) => f.id !== id));
      }, 4000);
      timers.add(timer);
    };
    document.addEventListener("click", plant);
    return () => {
      document.removeEventListener("click", plant);
      timers.forEach(clearTimeout);
    };
  }, []);

  return (
    <AnimatePresence>
      {flowers.map((f) => (
        <motion.svg
          key={f.id}
          viewBox="-30 -30 60 60"
          aria-hidden="true"
          className="pointer-events-none absolute z-0 -mt-[17px] -ml-[17px] size-[34px]"
          style={{ left: f.x, top: f.y, rotate: f.angle }}
          exit={{ opacity: 0, transition: { duration: 1.4 } }}
        >
          <Blossom />
        </motion.svg>
      ))}
    </AnimatePresence>
  );
}
