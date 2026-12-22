import type { Metadata } from "next";
import { Skills } from "@/components/skills";
import { ButterflyShape } from "@/components/butterfly-shape";
import { Experience } from "@/components/experience";
import { Ribbon } from "@/components/ribbon";
import { Section } from "@/components/section";

export const metadata: Metadata = {
  title: "Work",
  description: "What Urvi Chawla has built at CloudHire and the tools used to build it.",
};

export default function Work() {
  return (
    <main className="shell">
      <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-[330px] w-[52%] max-sm:hidden">
        <ButterflyShape className="roam absolute top-6 right-[8%] w-40 rotate-12 text-petal-deep" />
        <ButterflyShape className="roam absolute top-36 right-[52%] w-24 -rotate-12 text-[#b7a8dd] [animation-delay:-5s]" />
        <ButterflyShape className="roam absolute top-52 right-[30%] w-14 text-[#e3c67f] [animation-delay:-10s]" />
        <ButterflyShape className="roam absolute top-6 right-[42%] w-12 rotate-45 text-petal-deep [animation-delay:-13s]" />
      </div>
      <h1 className="arrive display mt-24 sm:mt-36">
        <span data-perch="home">Work</span>
      </h1>
      <p className="arrive mt-6 max-w-[34ch] text-xl sm:text-[26px] sm:leading-[1.45]" style={{ animationDelay: "120ms" }}>
        I build the tools that recruiters, sales and customer success use at CloudHire.
      </p>
      <Ribbon />

      <div className="mt-16 sm:mt-20">
        <Experience detailed />
      </div>

      <Section id="skills" title="Skills">
        <Skills />
      </Section>
    </main>
  );
}
