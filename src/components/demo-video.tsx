"use client";

import { useEffect, useRef } from "react";
import type { Video } from "@/content/projects";

export function DemoVideo({ video, name, full = false }: { video: Video; name: string; full?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const { from = 0, to } = full ? {} : video;

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.muted = true;
    let paused = false;

    const loop = () => {
      if (to && (el.currentTime >= to || el.currentTime < from - 1)) el.currentTime = from;
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !paused) {
          if (from && el.currentTime < from) el.currentTime = from;
          el.play().catch(() => {});
        } else if (!entry.isIntersecting && !el.paused) {
          el.pause();
        }
      },
      { threshold: 0.3 },
    );
    const onPause = () => {
      const box = el.getBoundingClientRect();
      paused = full && box.bottom > 0 && box.top < innerHeight && !el.ended;
    };
    const onPlay = () => {
      paused = false;
    };

    el.addEventListener("timeupdate", loop);
    el.addEventListener("pause", onPause);
    el.addEventListener("play", onPlay);
    watch.observe(el);
    return () => {
      watch.disconnect();
      el.removeEventListener("timeupdate", loop);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("play", onPlay);
    };
  }, [from, to, full]);

  return (
    <video
      ref={ref}
      src={video.src}
      poster={video.poster}
      width={video.width}
      height={video.height}
      muted
      loop
      playsInline
      controls={full}
      preload="metadata"
      aria-label={`${name} demo`}
      className="block h-auto w-full rounded-lg sm:rounded-xl shadow-[0_14px_28px_-20px_#5a203a80]"
    />
  );
}
