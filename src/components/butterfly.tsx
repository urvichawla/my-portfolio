"use client";

import { animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButterflyShape } from "./butterfly-shape";

function landing(el: HTMLElement) {
  const kind = el.dataset.perch;
  if (kind === "card") {
    const parent = el.offsetParent as HTMLElement | null;
    const top = parent ? parent.getBoundingClientRect().top + scrollY + el.offsetTop : 0;
    const box = el.getBoundingClientRect();
    return { x: box.right - 64, y: top - 25 };
  }
  const range = document.createRange();
  range.selectNodeContents(el.querySelector("[data-perch-text]") ?? el);
  const box = range.getBoundingClientRect();
  return kind === "home"
    ? { x: Math.min(box.right + 6, innerWidth - 56), y: box.top + scrollY + box.height * 0.08 }
    : { x: Math.min(box.right + 8, innerWidth - 56), y: box.top + scrollY - 10 };
}

export function Butterfly() {
  const x = useMotionValue(-80);
  const y = useMotionValue(80);
  const rotate = useMotionValue(12);
  const [flying, setFlying] = useState(false);
  const still = useReducedMotion();
  const pathname = usePathname();
  const seen = useRef(false);

  useEffect(() => {
    let perch: HTMLElement | null = null;
    let flight: AnimationPlaybackControls | undefined;
    const home = () => document.querySelector<HTMLElement>('[data-perch="home"]');

    const settle = () => {
      if (!perch?.isConnected) return;
      flight?.stop();
      setFlying(false);
      const to = landing(perch);
      x.set(to.x);
      y.set(to.y);
      rotate.set(12);
    };

    const flyTo = (el: HTMLElement | null) => {
      if (!el || el === perch) return;
      perch = el;
      if (still) return settle();
      const from = { x: x.get(), y: y.get() };
      const to = landing(el);
      const distance = Math.hypot(to.x - from.x, to.y - from.y);
      flight?.stop();
      setFlying(true);
      flight = animate(0, 1, {
        duration: Math.min(1.9, 0.65 + distance / 650),
        ease: "easeInOut",
        onUpdate: (k) => {
          const lift = Math.sin(k * Math.PI);
          x.set(from.x + (to.x - from.x) * k + Math.sin(k * 9) * 12 * lift);
          y.set(from.y + (to.y - from.y) * k + Math.sin(k * 15) * 7 * lift - lift * 46);
          rotate.set(12 + Math.sin(k * 9) * 16 * lift);
        },
        onComplete: () => setFlying(false),
      });
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const target = (e.target as Element).closest<HTMLElement>("[data-perch]");
      if (target) flyTo(target);
      else if (!(e.target as Element).closest("main")) flyTo(home());
    };
    const onFocus = (e: FocusEvent) => {
      const target = e.target as Element;
      if (target.matches(":focus-visible")) flyTo(target.closest<HTMLElement>("[data-perch]"));
    };
    const onScrollEnd = () => {
      if (matchMedia("(hover: hover)").matches) return;
      const spots = [...document.querySelectorAll<HTMLElement>('[data-perch="home"], [data-perch="card"]')];
      const visible = spots.find((el) => {
        const top = el.getBoundingClientRect().top;
        return top > 30 && top < innerHeight * 0.75;
      });
      if (visible) flyTo(visible);
    };

    if (!seen.current) x.set(innerWidth * 0.8);
    const start = setTimeout(() => flyTo(home()), seen.current ? 250 : 1400);
    seen.current = true;

    const resize = new ResizeObserver(settle);
    resize.observe(document.body);
    document.addEventListener("pointerover", onOver);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("scrollend", onScrollEnd);
    return () => {
      clearTimeout(start);
      flight?.stop();
      resize.disconnect();
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("scrollend", onScrollEnd);
    };
  }, [pathname, rotate, still, x, y]);

  return (
    <motion.div
      style={{ x, y, rotate }}
      data-flying={flying}
      className="butterfly pointer-events-none absolute top-0 left-0 z-20 w-9 text-rose sm:w-12"
    >
      <ButterflyShape className="block w-full" />
    </motion.div>
  );
}
