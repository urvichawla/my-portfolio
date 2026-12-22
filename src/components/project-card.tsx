import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/projects";
import { DemoVideo } from "./demo-video";
import { PanellyPreview, PromptrPreview } from "./previews";
import { ToolChips } from "./tool-chips";

export function ProjectPreview({ project }: { project: Project }) {
  return project.slug === "promptr" ? <PromptrPreview /> : <PanellyPreview />;
}

export function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const { slug, name, video } = project;

  return (
    <Link href={`/projects/${slug}`} prefetch data-perch="card" className="card group flex min-w-0 flex-col">
      <ViewTransition name={`media-${slug}`} share="morph" default="none">
        <div className={`lace tone-${project.tone} relative grid aspect-[16/11] place-items-center overflow-hidden`}>
          {video ? (
            <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5 [&_video]:max-h-full [&_video]:w-auto [&_video]:max-w-full">
              <DemoVideo video={video} name={name} />
            </div>
          ) : (
            <ProjectPreview project={project} />
          )}
        </div>
      </ViewTransition>
      <div className="flex flex-1 flex-col px-2 pt-5 pb-3 sm:px-4 sm:pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <ViewTransition name={`name-${slug}`} share="morph" default="none">
              <h3 className={`w-fit font-serif italic leading-tight ${compact ? "text-[26px] sm:text-[28px]" : "text-[30px] sm:text-[34px]"}`}>{name}</h3>
            </ViewTransition>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
              {project.kind}
              {project.openSource && (
                <span className="rounded-full border border-petal-deep/60 px-2 py-px text-xs text-rose-ink">Open source</span>
              )}
            </p>
          </div>
          <span className="card-arrow mt-2 shrink-0" aria-hidden="true">
            Read more
          </span>
        </div>
        <p className="mt-3 text-[16px] text-muted sm:text-[17px]">{project.line}</p>
        <div className="mt-auto pt-5">
          <hr className="mb-4 border-line" />
          <p className="mb-2.5 text-sm font-medium">Built with</p>
          <ToolChips tools={project.tools} small />
        </div>
      </div>
    </Link>
  );
}
