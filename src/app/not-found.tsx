import Link from "next/link";

export default function NotFound() {
  return (
    <main className="shell min-h-[60vh]">
      <h1 className="display mt-28">
        <span data-perch="home">Nothing here</span>
      </h1>
      <p className="mt-4 text-lg">This page doesn’t exist.</p>
      <Link href="/" className="mt-5 inline-block text-rose-ink">
        <span className="underline-grow">Go home</span>
      </Link>
    </main>
  );
}
