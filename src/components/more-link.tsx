import Link from "next/link";

export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="rise mt-8 text-lg sm:text-xl">
      <Link href={href} data-perch="row" className="text-rose-ink">
        <span data-perch-text className="underline-grow">{children}</span>
      </Link>
    </p>
  );
}
