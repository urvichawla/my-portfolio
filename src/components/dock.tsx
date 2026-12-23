import Link from "next/link";
import { contact } from "@/content/site";
import { icons } from "./social-links";
import { ThemeToggle } from "./theme-toggle";

const button =
  "grid size-9 place-items-center sm:size-10 rounded-full border border-line text-muted transition-colors hover:border-petal-deep hover:text-ink";

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-[19px]">
      {children}
    </svg>
  );
}

const pages = [
  {
    label: "Home",
    href: "/",
    icon: (
      <>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
      </>
    ),
  },
  {
    label: "Projects",
    href: "/projects",
    icon: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M9 3v18M3 7h4M3 12h4M3 17h4" />
      </>
    ),
  },
];

export function Dock() {
  return (
    <nav
      aria-label="Quick links"
      className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-fit max-w-[calc(100%-24px)] items-center justify-center gap-1 rounded-full border border-line bg-card/80 p-1.5 shadow-[0_12px_32px_-14px_#5a203a66] backdrop-blur-md sm:bottom-6 sm:gap-2 sm:p-2"
    >
      {pages.map((page) => (
        <Link key={page.label} href={page.href} aria-label={page.label} title={page.label} className={`${button} max-sm:hidden`}>
          <Icon>{page.icon}</Icon>
        </Link>
      ))}
      <span aria-hidden="true" className="mx-1 h-6 w-px bg-line max-sm:hidden" />
      {contact.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noreferrer"
          aria-label={link.label}
          title={link.label}
          className={button}
        >
          <Icon>{icons[link.label]}</Icon>
        </a>
      ))}
      <Link href="/resume" aria-label="Resume" title="Resume" className={button}>
        <Icon>{icons.Resume}</Icon>
      </Link>
      <span aria-hidden="true" className="mx-1 h-6 w-px bg-line" />
      <ThemeToggle />
    </nav>
  );
}
