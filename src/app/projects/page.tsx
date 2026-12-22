import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { Wisteria } from "@/components/wisteria";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "debuggd, Purged, Promptr and Panelly.",
};

export default function Projects() {
  return (
    <>
      <Wisteria />
      <main className="shell">
        <h1 className="arrive display mt-44 sm:mt-60">
          <span data-perch="home">Projects</span>
        </h1>
        <p className="arrive mt-6 max-w-[34ch] text-xl sm:text-[26px] sm:leading-[1.45]" style={{ animationDelay: "120ms" }}>
          Four tools I designed and built. Open one to see how it works.
        </p>
        <div className="mt-14 grid gap-6 sm:mt-20 sm:grid-cols-2 sm:gap-7">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </main>
    </>
  );
}
