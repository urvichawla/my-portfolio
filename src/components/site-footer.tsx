import { site } from "@/content/site";
import { Garden } from "./garden";

export function SiteFooter() {
  return (
    <footer className="mt-28 overflow-x-clip sm:mt-40">
      <div className="shell border-t border-line pt-10 sm:pt-12">
        <p className="font-serif text-[34px] leading-tight tracking-[-.02em] italic sm:text-[42px]">{site.name}</p>
      </div>
      <Garden />
    </footer>
  );
}
