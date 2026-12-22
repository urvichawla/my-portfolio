"use client";

import { useSyncExternalStore } from "react";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function toIndex(text: string) {
  const [month, year] = text.trim().split(" ");
  return Number(year) * 12 + months.indexOf(month);
}

const subscribe = () => () => {};
const today = () => {
  const now = new Date();
  return now.getFullYear() * 12 + now.getMonth();
};
const unknown = () => null;

export function Duration({ from, to, prefix = "" }: { from: string; to: string; prefix?: string }) {
  const present = to.trim() === "Present";
  const now = useSyncExternalStore(subscribe, today, unknown);
  const end = present ? now : toIndex(to);
  if (end === null) return null;
  const total = end - toIndex(from) + 1;
  const years = Math.floor(total / 12);
  const rest = total % 12;
  return (
    <span className="whitespace-nowrap">
      {prefix}
      {[years && `${years} yr`, rest && `${rest} mo${rest > 1 ? "s" : ""}`].filter(Boolean).join(" ")}
    </span>
  );
}
