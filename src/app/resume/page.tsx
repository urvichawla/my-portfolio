import type { Metadata } from "next";
import { Section } from "@/components/section";
import { SocialLinks } from "@/components/social-links";
import { resume } from "@/content/resume";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: "Experience, projects and skills of Urvi Chawla, full-stack developer at CloudHire.",
};

const onDrive = site.resumeFile.includes("drive.google.com");

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 text-[16px] leading-[1.6] text-pretty text-ink/85 sm:text-[17px]">
          <span aria-hidden="true" className="mt-[.65em] size-1.5 shrink-0 rounded-full bg-petal-deep" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function Resume() {
  return (
    <main className="shell">
      <h1 className="arrive display mt-24 sm:mt-32">
        <span data-perch="home">Resume</span>
      </h1>
      <div className="arrive mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "120ms" }}>
        <a
          href={site.resumeFile}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card px-5 text-[15px] transition-[border-color,translate] hover:-translate-y-0.5 hover:border-petal-deep"
        >
          {onDrive ? "Open in Google Drive" : "Open PDF"} <span aria-hidden="true">↗</span>
        </a>
        <SocialLinks only={["GitHub", "LinkedIn", "LeetCode", "Email"]} />
      </div>

      <Section id="experience" title="Experience">
        <div className="space-y-12">
          {resume.experience.map((job) => (
            <article key={job.role} className="rise">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-medium sm:text-2xl">{job.role}</h3>
                <p className="font-mono text-[13px] text-muted">{job.dates}</p>
              </div>
              <p className="mt-1 text-muted">
                {job.company}, {job.place.toLowerCase()}
              </p>
              <Points items={job.points} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <div className="space-y-12">
          {resume.projects.map((project) => (
            <article key={project.name} className="rise">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-medium sm:text-2xl">{project.name}</h3>
                <p className="flex gap-5 text-[15px]">
                  {project.links.map((link) => (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center text-rose-ink underline-offset-4 hover:underline">
                      {link.label}
                    </a>
                  ))}
                </p>
              </div>
              <Points items={project.points} />
              <p className="mt-4 text-[15px] leading-relaxed text-pretty text-muted">{project.tools}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Technical skills">
        <dl className="space-y-5 text-[17px] sm:text-lg">
          {resume.skills.map((group) => (
            <div key={group.label} className="rise grid grid-cols-[104px_1fr] gap-x-4 sm:grid-cols-[150px_1fr]">
              <dt>{group.label}</dt>
              <dd className="text-muted">{group.items}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <div className="rise">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="text-xl font-medium sm:text-2xl">{resume.education.degree}</h3>
            <p className="font-mono text-[13px] text-muted">{resume.education.dates}</p>
          </div>
          <p className="mt-3 text-[17px] text-pretty text-muted">Coursework: {resume.education.coursework}</p>
        </div>
      </Section>

      <Section id="achievements" title="Achievements">
        <ul className="space-y-5">
          {resume.achievements.map((item) => (
            <li key={item.href} className="rise text-[16px] leading-[1.6] text-pretty text-ink/85 sm:text-[17px]">
              {item.text}{" "}
              <a href={item.href} target="_blank" rel="noreferrer" className="whitespace-nowrap text-rose-ink underline-offset-4 hover:underline">
                {item.link}
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
