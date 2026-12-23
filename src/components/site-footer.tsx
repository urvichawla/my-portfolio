import Link from "next/link";
import { contact, pages, site } from "@/content/site";
import { Garden } from "./garden";

const link = "inline-flex min-h-9 items-center text-muted transition-colors hover:text-rose-ink";

export function SiteFooter() {
  return (
    <footer className="mt-28 overflow-x-clip sm:mt-40">
      <div className="shell border-t border-line pt-10 sm:pt-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1fr_auto_auto] sm:gap-x-20">
          <div className="col-span-2 sm:col-span-1">
            <p className="font-serif text-[34px] leading-tight tracking-[-.02em] italic sm:text-[42px]">{site.name}</p>
            <a href={`mailto:${site.email}`} className="mt-2 inline-flex min-h-9 items-center text-rose-ink underline-offset-4 hover:underline">
              {site.email}
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="mb-1 text-sm">Pages</p>
            <ul>
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className={link}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="mb-1 text-sm">Elsewhere</p>
            <ul>
              {contact
                .filter((c) => c.label !== "Email")
                .map((c) => (
                  <li key={c.label}>
                    <a href={c.href} target="_blank" rel="noreferrer" className={link}>{c.label}</a>
                  </li>
                ))}
              <li>
                <a href={site.resume} target="_blank" className={link}>Resume</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-sm text-muted">© 2026 Urvi Chawla</p>
      </div>
      <Garden />
    </footer>
  );
}
