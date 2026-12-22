import Link from "next/link";

export function PillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <p className="rise mt-10 flex justify-center">
      <Link
        href={href}
        prefetch
        className="rounded-full border border-line bg-card px-5 py-2.5 text-base transition-colors hover:border-petal-deep hover:text-rose-ink sm:text-lg"
      >
        {children}
      </Link>
    </p>
  );
}
