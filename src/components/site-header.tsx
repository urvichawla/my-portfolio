"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pages, site } from "@/content/site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const current = pages.findLast((p) => pathname === p.href || pathname.startsWith(`${p.href}/`))?.href;

  return (
    <header className="shell z-10 pt-6 sm:pt-9">
      <nav aria-label="Main" className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-x-3 text-[14px] min-[400px]:gap-x-4 min-[400px]:text-[15px] sm:gap-x-8 sm:text-lg">
          {pages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              prefetch
              aria-current={current === page.href ? "page" : undefined}
              className="nav-link py-1.5"
            >
              {page.label}
              {current === page.href && (
                <motion.span
                  layoutId="nav-ribbon"
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-rose"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
          <a href={site.resume} target="_blank" className="nav-link py-1.5">Resume</a>
        </div>
        <ThemeToggle />
      </nav>
    </header>
  );
}
