import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArchDiagram } from "@/components/arch-diagram";
import { DemoVideo } from "@/components/demo-video";
import { ProjectPreview } from "@/components/project-card";
import { ToolChips } from "@/components/tool-chips";
import { getProject, projects } from "@/content/projects";

export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.name, description: project.line } : {};
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  const heading = "rise font-serif text-[30px] leading-tight tracking-[-.015em] text-rose-ink italic sm:text-[36px]";

  return (
    <main className="shell">
      <Link href="/projects" className="arrive mt-[38px] -mb-2.5 inline-flex min-h-11 items-center gap-2 pr-2 text-muted transition-colors hover:text-ink sm:mt-[54px]">
        <span aria-hidden="true">←</span> All projects
      </Link>

      <header className="mt-10 sm:mt-14">
        <ViewTransition name={`name-${slug}`} share="morph" default="none">
          <h1 className="display w-fit pb-2">
            <span data-perch="home">{project.name}</span>
          </h1>
        </ViewTransition>
        <p className="arrive mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-lg text-muted">
          {project.kind}
          {project.openSource && (
            <span className="rounded-full border border-petal-deep/60 px-2.5 py-0.5 text-sm text-rose-ink">Open source</span>
          )}
        </p>
        <p className="arrive mt-6 max-w-[46ch] text-xl text-pretty sm:text-[24px] sm:leading-[1.5]" style={{ animationDelay: "60ms" }}>
          {project.intro}
        </p>
        <ul className="arrive mt-8 flex flex-wrap gap-3" style={{ animationDelay: "100ms" }}>
          {project.links.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] transition-colors sm:text-base ${
                  i === 0 ? "bg-ink text-paper hover:bg-rose-ink" : "border border-line hover:border-petal-deep"
                }`}
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </header>

      <ViewTransition name={`media-${slug}`} share="morph" default="none">
        <div className={`lace tone-${project.tone} mt-14 sm:mt-16`}>
          {project.video || project.image ? (
            <div
              className={`mx-auto px-3 pt-3 pb-6 sm:px-8 sm:pt-8 sm:pb-12 ${slug === "debuggd" ? "" : "max-w-[640px]"}`}
            >
              {project.video && <DemoVideo video={project.video} name={project.name} full />}
              {project.image && (
                <Image {...project.image} alt={project.image.alt} sizes="(max-width: 800px) 100vw, 640px" className="h-auto w-full rounded-lg" preload />
              )}
            </div>
          ) : (
            <div className="mx-auto max-w-[640px] py-10">
              <ProjectPreview project={project} />
            </div>
          )}
        </div>
      </ViewTransition>

      <section className="mt-16 sm:mt-20" aria-labelledby="tools">
        <h2 id="tools" className={heading}>Technologies & Tools</h2>
        <div className="rise mt-6">
          <ToolChips tools={project.tools} />
        </div>
      </section>

      <section className="mt-16 sm:mt-20" aria-labelledby="does">
        <h2 id="does" className={heading}>What it does</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
          {project.features.map((feature, i) => (
            <li key={feature.title} className="glow-card rise flex gap-4 p-5 sm:gap-5 sm:p-6">
              <span className="neon-num shrink-0 pt-0.5 font-mono text-sm">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-[17px] font-medium sm:text-lg">{feature.title}</h3>
                <p className="mt-1.5 text-[15px] text-muted sm:text-base">{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 sm:mt-20" aria-labelledby="built">
        <h2 id="built" className={heading}>How it’s built</h2>
        <div className="rise mt-8">
          <ArchDiagram arch={project.arch} />
        </div>
      </section>

      <Link
        href={`/projects/${next.slug}`}
        className="rise group mt-20 flex items-center justify-between gap-6 rounded-2xl border border-line bg-card px-6 py-6 transition-colors hover:border-petal-deep sm:mt-24 sm:px-8 sm:py-8"
      >
        <span>
          <span className="text-muted">Next project</span>
          <span className="mt-1 block font-serif text-[34px] leading-tight italic sm:text-[48px]">{next.name}</span>
          <span className="block text-muted">{next.kind}</span>
        </span>
        <span aria-hidden="true" className="text-3xl text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink">→</span>
      </Link>
    </main>
  );
}
