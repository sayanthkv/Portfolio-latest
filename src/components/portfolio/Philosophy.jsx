import { philosophyQuote as defaultPhilosophyQuote } from "@/data/portfolio";
import { Reveal, SectionLabel } from "./motion";

export function Philosophy({ philosophyQuote = defaultPhilosophyQuote }) {
  return (
    <section
      id="philosophy"
      aria-label="Philosophy"
      className="relative overflow-hidden border-t border-border/60 bg-background py-24 md:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="mb-8 flex justify-center">
          <Reveal>
            <SectionLabel>Core Philosophy</SectionLabel>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <h2 className="mx-auto max-w-5xl text-center font-display text-4xl font-normal leading-[1.08] tracking-[-0.035em] text-foreground sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Understand the problem —
            <br />
            <span className="serif-em text-[1.08em] text-muted-foreground">
              build something reliable.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.2} className="mx-auto mt-10 max-w-2xl text-center sm:mt-12">
          <p className="font-display text-lg font-normal leading-relaxed text-foreground/85 sm:text-xl md:text-2xl">
            “{philosophyQuote.quote}”
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mx-auto mt-12 max-w-3xl text-center sm:mt-14">
          <p className="label-caps mb-5 text-center text-[0.625rem] tracking-widest text-muted-foreground">
            What Drives My Engineering Focus
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {philosophyQuote.interests.map((interest) => (
              <div
                key={interest}
                className="flex items-center gap-2 rounded-full border border-border/80 bg-card/60 px-4 py-2 text-xs font-medium text-foreground/90 shadow-xs transition-colors hover:border-foreground/30 sm:text-[0.8125rem]"
              >
                <span className="size-1.5 shrink-0 rounded-full bg-foreground" />
                <span>{interest}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
