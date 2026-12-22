import type { Metadata } from "next";
import { Skills } from "@/components/skills";
import { ButterflyShape } from "@/components/butterfly-shape";
import { CozyRoom } from "@/components/cozy-room";
import { Petals } from "@/components/petals";
import { Section } from "@/components/section";
import { about, awards, education, hobbies, notes, site, uses } from "@/content/site";

export const metadata: Metadata = { title: "About", description: site.description };

export default function About() {
  return (
    <>
      <Petals />
      <main className="shell">
        <div className="mt-16 grid grid-cols-1 items-center gap-x-10 gap-y-12 sm:mt-20 lg:relative lg:left-1/2 lg:w-[min(1200px,calc(100vw-48px))] lg:-translate-x-1/2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="min-w-0">
            <div className="arrive flex items-center gap-4">
              <span className="font-serif text-2xl text-rose-ink italic sm:text-[28px]">About me</span>
              <ButterflyShape className="size-6 text-rose-ink" />
              <span className="h-px flex-1 bg-gradient-to-r from-[var(--neon)]/50 to-transparent" />
            </div>
            <h1 className="arrive display mt-8 flex items-center gap-4" style={{ animationDelay: "80ms" }}>
              <span data-perch="home">Hi, I’m Urvi</span>
              <ButterflyShape className="butterfly-float size-10 shrink-0 text-rose-ink sm:size-12" />
            </h1>
            <div className="arrive mt-8 space-y-5 text-lg text-pretty text-ink/85 sm:text-xl sm:leading-[1.6]" style={{ animationDelay: "160ms" }}>
              {about.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <svg viewBox="0 0 90 10" className="arrive mt-1 ml-auto block w-24 text-[var(--neon)]" aria-hidden="true" style={{ animationDelay: "220ms" }}>
              <path d="M2 8 C30 1 60 1 88 4" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            </svg>
          </div>

          <div className="relative min-w-0">
            <CozyRoom />
          </div>
        </div>

        <Section id="education" title="Education">
          <div data-perch="row" className="rise text-lg sm:text-xl">
            <h3 className="text-2xl font-medium sm:text-[28px]">
              <span data-perch-text>{education.school}</span>
            </h3>
            <p className="mt-2">{education.degree}</p>
            <p className="text-muted">
              {education.dates}, {education.text}
            </p>
          </div>
        </Section>

        <Section id="skills" title="What I work with">
          <Skills />
        </Section>

        <Section id="hobbies" title="Outside code">
          <dl className="rows space-y-5 text-lg sm:text-xl">
            {hobbies.map((hobby) => (
              <div key={hobby.label} data-perch="row" className="rise row grid grid-cols-[104px_1fr] gap-x-4 sm:grid-cols-[150px_1fr]">
                <dt>{hobby.label}</dt>
                <dd className="text-muted">
                  <span data-perch-text>{hobby.items}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="awards" title="Awards">
          <ul className="rows space-y-9 text-lg sm:text-xl">
            {awards.map((award) => (
              <li key={award.title} data-perch="row" className="rise row">
                <a href={award.href} target="_blank" rel="noreferrer">
                  <span data-perch-text className="underline-grow text-2xl font-medium sm:text-[28px]">
                    {award.title}
                  </span>
                  <span className="mt-2 block text-muted first-letter:uppercase">{award.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="notes" title="Lately I learned">
          <ul className="rows space-y-9 text-lg sm:text-xl">
            {notes.map((note) => (
              <li key={note.title} data-perch="row" className="rise row">
                <h3 className="text-xl font-medium sm:text-2xl">
                  <span data-perch-text>{note.title}</span>
                </h3>
                <p className="mt-2 max-w-[60ch] text-muted">{note.text}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="uses" title="What I use">
          <dl className="rows space-y-5 text-lg sm:text-xl">
            {uses.map((item) => (
              <div key={item.label} data-perch="row" className="rise row grid grid-cols-[104px_1fr] gap-x-4 sm:grid-cols-[150px_1fr]">
                <dt>{item.label}</dt>
                <dd className="text-muted">
                  <span data-perch-text>{item.items}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>
    </>
  );
}
