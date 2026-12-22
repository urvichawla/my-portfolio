import { work } from "@/content/site";
import { TechIcon, techColor } from "./tech-icon";
import { Duration } from "./duration";
import { SequenceDiagram } from "./sequence-diagram";
import { ToolChips } from "./tool-chips";

const logos: Record<string, string> = { CloudHire: "/images/cloudhire.svg" };

export function Experience({ detailed = false }: { detailed?: boolean }) {
  const companies = [...new Set(work.map((job) => job.company))];

  return (
    <div className="space-y-6">
      {companies.map((company) => {
        const roles = work.filter((job) => job.company === company);
        const first = roles[roles.length - 1].dates.split("–")[0];
        const last = roles[0].dates.split("–")[1]?.trim();
        const current = roles.some((role) => role.current);

        return (
          <article key={company} className="glow-card rise p-5 sm:p-7">
            <header className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line bg-white p-2 shadow-sm sm:size-14">
                {logos[company] ? (
                  <img src={logos[company]} alt="" className="size-full object-contain" />
                ) : (
                  <span className="text-lg font-semibold text-[#3d55a3]">{company[0]}</span>
                )}
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xl font-medium sm:text-[22px]">
                  {company}
                  {current && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-petal-deep/60 px-2.5 py-0.5 text-[13px] font-normal text-rose-ink">
                      <span className="live-dot size-1.5 rounded-full bg-[var(--neon)]" />
                      Working
                    </span>
                  )}
                </h3>
                <p className="mt-0.5 font-mono text-[13px] text-muted">
                  {first.trim()} – {last}
                  <Duration from={first} to={last ?? "Present"} prefix=" · " />
                </p>
              </div>
            </header>

            <ol className="relative mt-7 space-y-9 pl-7 sm:pl-9">
              <span aria-hidden="true" className="timeline-line absolute top-2 bottom-2 left-[5px] w-px sm:left-[7px]" />
              {roles.map((role) => {
                const [from, to] = role.dates.split("–").map((d) => d.trim());
                return (
                  <li key={role.role} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-[7px] -left-7 size-[11px] rounded-full sm:-left-9 sm:size-[15px] sm:top-[6px] ${role.current ? "timeline-dot-live" : "timeline-dot"}`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="text-[17px] font-medium sm:text-lg">{role.role}</h4>
                      <span className="font-mono text-[13px] text-muted">{role.dates}</span>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-[13px] text-muted">
                      <span className="rounded-full border border-line px-2 py-px">{role.type}</span>
                      <span>
                        <Duration from={from} to={to} />
                      </span>
                    </p>
                    <p className="mt-3 text-[16px] text-muted sm:text-[17px]">{role.text}</p>

                    {detailed ? (
                      <>
                        <h5 className="mt-6 font-mono text-[12px] tracking-[.16em] text-muted uppercase">Tools</h5>
                        <div className="mt-3">
                          <ToolChips tools={role.tools} small />
                        </div>
                        <h5 className="mt-8 font-mono text-[12px] tracking-[.16em] text-muted uppercase">What I built</h5>
                        <div className="mt-4 space-y-12">
                          {role.made
                            .filter((item) => item.flow)
                            .map((item) => (
                              <section key={item.title} className="rise">
                                <h6 className="font-serif text-[26px] leading-tight italic sm:text-[30px]">{item.title}</h6>
                                <p className="mt-2 max-w-[62ch] text-[16px] text-muted sm:text-[17px]">{item.text}</p>
                                {item.points && (
                                  <ul className="mt-4 space-y-2">
                                    {item.points.map((point) => (
                                      <li key={point} className="flex gap-3 text-[15px] sm:text-base">
                                        <span aria-hidden="true" className="live-dot mt-[.6em] size-1.5 shrink-0 rounded-full bg-[var(--neon)]" />
                                        {point}
                                      </li>
                                    ))}
                                  </ul>
                                )}
                                {item.tools && (
                                  <div className="mt-4">
                                    <ToolChips tools={item.tools} small />
                                  </div>
                                )}
                                <div className="mt-6">
                                  <SequenceDiagram flow={item.flow!} />
                                </div>
                              </section>
                            ))}
                        </div>
                        {role.made.some((item) => !item.flow) && (
                          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                            {role.made
                              .filter((item) => !item.flow)
                              .map((item) => (
                                <li key={item.title} className="rounded-2xl border border-line p-4">
                                  <p className="font-medium">{item.title}</p>
                                  <p className="mt-1 text-[15px] text-muted">{item.text}</p>
                                </li>
                              ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools">
                        {role.tools.map((tool) => (
                          <li
                            key={tool}
                            title={tool}
                            className="tech-pill size-9 justify-center"
                            style={{ "--brand": techColor(tool) } as React.CSSProperties}
                          >
                            <TechIcon name={tool} className="size-[18px]" />
                            <span className="sr-only">{tool}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ol>
          </article>
        );
      })}
    </div>
  );
}
