import { Garden } from "./garden";

export function SiteFooter() {
  return (
    <footer className="mt-28 overflow-x-clip sm:mt-40">
      <div className="shell border-t border-line pt-8">
        <p className="text-center text-sm text-muted">© 2026 Urvi Chawla</p>
      </div>
      <div className="mt-6 sm:mt-10">
        <Garden />
      </div>
    </footer>
  );
}
