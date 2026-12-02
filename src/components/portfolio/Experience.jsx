import { journey as defaultJourney } from "@/data/portfolio";
import { LineReveal, Reveal, SectionLabel } from "./motion";

export function Experience({ journey = defaultJourney }) {
  return (
    <section id="experience" className="w-full bg-secondary">
      <div className="grid w-full gap-14 px-6 py-24 sm:px-10 md:grid-cols-12 md:px-14 md:py-36 lg:px-20">
        <div className="text-center md:col-span-5 md:text-left">
          <div className="md:sticky md:top-32">
            <Reveal>
              <SectionLabel>Background &amp; Education</SectionLabel>
            </Reveal>
            <LineReveal
              className="mt-6 font-display text-5xl font-normal leading-[0.95] tracking-[-0.04em] md:text-7xl"
              lines={[<>Education &amp;</>, <span className="serif-em text-[1.12em]">experience.</span>]}
            />
            <Reveal delay={0.15}>
              <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground md:mx-0">
                Academic foundation in computer applications paired with hands-on internship
                experience in full-stack MERN and front-end development.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="relative text-center md:col-span-7 md:border-l md:border-foreground/15 md:pl-8 md:text-left">
          {journey.map((j, i) => (
            <Reveal
              as="li"
              key={`${j.title}-${j.place}`}
              delay={i * 0.1}
              className="group relative border-t border-foreground/15 pb-12 pt-8 first:border-t-0 first:pt-2 last:pb-2"
            >
              <span
                aria-hidden
                className="hidden md:block absolute -left-[37px] top-9 size-2.5 rounded-full border-2 border-secondary bg-foreground/40 transition-colors duration-300 group-first:top-3 group-hover:bg-foreground"
              />
              <span className="absolute -top-px left-0 h-px w-0 bg-foreground transition-all duration-700 group-first:hidden group-hover:w-full" />

              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="label-caps text-xs font-semibold text-muted-foreground">
                    {j.kind}
                  </span>
                  <span className="rounded-full border border-foreground/15 bg-background px-2.5 py-0.5 font-mono text-[0.625rem] text-foreground/80">
                    {j.period}
                  </span>
                </div>
                <span className="font-display text-sm text-muted-foreground">
                  ({String(i + 1).padStart(2, "0")})
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl md:text-4xl">
                {j.title}
              </h3>
              <p className="serif-em mt-2 text-xl text-foreground/80 sm:text-2xl">
                {j.place}
                {j.location && <>, {j.location}</>}
              </p>
              {j.description && (
                <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:mx-0">
                  {j.description}
                </p>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
