"use client";

import { playBloom } from "./bloom-sound";

const flower =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-30 -30 60 60'%3E%3Cg id='f'%3E%3Cpath id='p' d='M0 2C-19-6-19-22-7-29L0-25 7-29C19-22 19-6 0 2Z'/%3E%3Cuse href='%23p' transform='rotate(72)'/%3E%3Cuse href='%23p' transform='rotate(144)'/%3E%3Cuse href='%23p' transform='rotate(216)'/%3E%3Cuse href='%23p' transform='rotate(288)'/%3E%3C/g%3E%3C/svg%3E\")";

export function ThemeToggle() {
  const toggle = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dark" ? "light" : "dark";
    playBloom(theme === "dark");
    const apply = () => {
      root.dataset.theme = theme;
      try {
        localStorage.setItem("theme", theme);
      } catch {}
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return apply();
    }

    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const size = reach * 4.6;

    root.classList.add("theme-bloom");
    const transition = document.startViewTransition(apply);
    try {
      await transition.ready;
      root.animate(
        {
          maskImage: [flower, flower],
          maskRepeat: ["no-repeat", "no-repeat"],
          maskSize: ["0px 0px", `${size}px ${size}px`],
          maskPosition: [`${x}px ${y}px`, `${x - size / 2}px ${y - size / 2}px`],
        },
        {
          duration: 1100,
          easing: "cubic-bezier(.55, 0, .3, 1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        },
      );
      await transition.finished;
    } catch {
    } finally {
      root.classList.remove("theme-bloom");
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch light and dark"
      className="moon-toggle grid size-10 cursor-pointer place-items-center rounded-full border border-line transition-[border-color,box-shadow] hover:border-[var(--neon)]"
    >
      <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" className="neon-moon size-[22px] overflow-visible">
        <path d="M14.6 3.4C9.4 3.2 5 7.4 5 12.6c0 5 4 9 9 9 2.9 0 5.4-1.3 7.1-3.4-.5.1-1 .1-1.5.1-5 0-9-4-9-9 0-2.6 1.6-5 4-5.9Z" className="moon-tube" />
        <path d="M12.3 5.6C9.3 6.9 7.3 9.9 7.3 13.2c0 4 3 7.3 6.9 7.6" className="moon-inner" />
        {[
          [18.6, 4.2, 1.5, 0],
          [21.4, 9.6, 1.1, 0.6],
          [16.6, 10.2, 0.9, 1.2],
          [4.2, 5.2, 1, 0.3],
          [20, 21.4, 1.2, 0.9],
        ].map(([x, y, r, d]) => (
          <path
            key={`${x}-${y}`}
            d={`M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z`}
            className="moon-star"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
      </svg>
    </button>
  );
}
