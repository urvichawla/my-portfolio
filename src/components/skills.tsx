"use client";

import { LayoutGroup, motion } from "motion/react";
import { useState } from "react";
import { skills } from "@/content/site";
import { SkillTree } from "./skill-tree";

const all = "All";

export function Skills() {
  const [tab, setTab] = useState(all);
  const shown = skills.flatMap((group) =>
    tab === all || tab === group.label ? group.items.map((item) => ({ item, group: group.label })) : [],
  );
  const tree = shown.map((s) => s.item);

  return (
    <LayoutGroup>
      <div role="tablist" aria-label="Skill groups" className="flex flex-wrap gap-1.5">
        {[all, ...skills.map((g) => g.label)].map((label) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={tab === label}
            onClick={() => setTab(label)}
            className={`relative rounded-full px-3.5 py-1.5 font-mono text-[13px] transition-colors ${tab === label ? "text-paper" : "text-muted hover:text-ink"}`}
          >
            {tab === label && (
              <motion.span
                layoutId="skill-tab"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">
              {label}
              <span className="ml-1.5 opacity-60">
                {label === all ? skills.reduce((n, g) => n + g.items.length, 0) : skills.find((g) => g.label === label)?.items.length}
              </span>
            </span>
          </button>
        ))}
      </div>
      <div className="mt-4">
        <SkillTree items={tree} />
      </div>
    </LayoutGroup>
  );
}
