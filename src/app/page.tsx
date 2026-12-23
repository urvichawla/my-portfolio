import { Avatar } from "@/components/avatar";
import { BlossomBranch } from "@/components/blossom-branch";
import { CopyEmail } from "@/components/copy-email";
import { Experience } from "@/components/experience";
import { Petals } from "@/components/petals";
import { PillLink } from "@/components/pill-link";
import { ProjectCard } from "@/components/project-card";
import { Skills } from "@/components/skills";
import { Section } from "@/components/section";
import { SocialLinks } from "@/components/social-links";
import { projects } from "@/content/projects";
import { notes, now, site, stats } from "@/content/site";

export default function Home() {
  return (
    <>
      <BlossomBranch />
      <Petals />
      <main className="shell">
        <section className="pt-28 sm:pt-40">
          <div className="arrive flex items-center gap-5 sm:gap-8">
            <Avatar />
            <div className="min-w-0">
              <h1 className="font-serif text-[40px] leading-none tracking-[-.025em] italic sm:text-[60px]">
                <span data-perch="home">{site.name}</span>
              </h1>
              <ul className="mt-3 flex flex-wrap items-center gap-2 sm:mt-4">
                <li className="hero-chip">{site.title}</li>
                <li className="hero-chip">
                  <img src="/images/cloudhire.svg" alt="" className="size-4 object-contain" />
                  SDE 1 at CloudHire
                </li>
              </ul>
            </div>
          </div>
          <div className="arrive" style={{ animationDelay: "120ms" }}>
            <p className="mt-8 max-w-[58ch] text-lg text-pretty sm:text-xl sm:leading-[1.6]">
              Usually curious about something, occasionally overthinking the details, and almost always trying to figure out how something works. I enjoy learning, exploring, and making sense of things one step at a time.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <CopyEmail email={site.email} />
              <a
                href={site.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-[15px] transition-[border-color,translate] hover:-translate-y-0.5 hover:border-petal-deep"
              >
                Resume <span aria-hidden="true">↗</span>
              </a>
              <span aria-hidden="true" className="mx-1 h-6 w-px bg-line max-sm:hidden" />
              <SocialLinks only={["GitHub", "LinkedIn", "LeetCode"]} />
            </div>
          </div>
        </section>

        <Section id="experience" title="Experience">
          <Experience />
          <PillLink href="/work">Show all work experience</PillLink>
        </Section>

        <Section id="skills" title="Skills">
          <Skills />
        </Section>

        <Section id="projects" title="Projects" wide>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
          <PillLink href="/projects">Show all projects</PillLink>
        </Section>

        <Section id="numbers" title="By the numbers" wide>
          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} data-perch="row" className="rise row">
                <dt className="font-serif text-[44px] leading-none text-rose-ink italic sm:text-[52px]">
                  <span data-perch-text>{stat.value}</span>
                </dt>
                <dd className="mt-3 max-w-[22ch] text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="learned" title="Lately I learned" wide>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {notes.map((note) => (
              <li key={note.title} data-perch="row" className="rise rounded-[20px] border border-line bg-card p-6 transition-colors hover:border-petal-deep sm:p-7">
                <h3 className="text-xl font-medium">
                  <span data-perch-text>{note.title}</span>
                </h3>
                <p className="mt-2 text-[17px] text-muted">{note.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="now" title="Right now">
          <p className="rise max-w-[62ch] text-lg text-pretty sm:text-xl sm:leading-[1.6]">
            <span className="text-rose-ink">{now.date} — </span>
            <span className="text-muted">{now.text}</span>
          </p>
        </Section>
      </main>
    </>
  );
}
