import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Plus,
} from "lucide-react";
import { archiveProjects, projects, type Project, type ProjectTier } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { LineReveal, Reveal, SectionLabel } from "./motion";
import { FlagshipVisual, EditorialProjectVisual } from "./ProjectVisual";

type TierFilter = "All" | ProjectTier;

export function Projects() {
  const [tierFilter, setTierFilter] = useState<TierFilter>("All");
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  const flagshipCount = projects.filter((p) => p.tier === "Flagship").length;
  const coreCount = projects.filter((p) => p.tier === "Core").length;
  const archiveCount = archiveProjects.length;
  const totalCount = projects.length + archiveCount;

  const visibleProjects =
    tierFilter === "All"
      ? projects
      : tierFilter === "Archive"
        ? []
        : projects.filter((p) => p.tier === tierFilter);

  const showArchiveList = tierFilter === "All" || tierFilter === "Archive";

  const filterTabs: { id: TierFilter; label: string; count: number }[] = [
    { id: "All", label: "All Projects", count: totalCount },
    { id: "Flagship", label: "Flagship", count: flagshipCount },
    { id: "Core", label: "Core", count: coreCount },
    { id: "Archive", label: "Archive", count: archiveCount },
  ];

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden border-t border-foreground/15 bg-background py-20 md:py-32"
    >
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20">
        {/* Editorial Section Header */}
        <div className="grid gap-8 border-b border-foreground/15 pb-12 md:grid-cols-12 md:pb-16">
          <Reveal className="md:col-span-3 md:pt-3">
            <SectionLabel>Projects</SectionLabel>
            <p className="mt-2 font-mono text-xs text-muted-foreground">
              Flagship · Core · Archive
            </p>
          </Reveal>

          <div className="md:col-span-9">
            <LineReveal
              as="h2"
              className="font-display text-[2.2rem] font-normal leading-[1.03] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-[4.2rem]"
              lines={[
                <>From real-world workflows</>,
                <>
                  to <span className="serif-em text-[1.1em]">reliable digital systems.</span>
                </>,
              ]}
            />
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Production-grade MERN platforms, AI/RAG codebase intelligence tools, real-time
                recruitment pipelines, and interactive WebGL engineering organized across Flagship,
                Core, and Archive tiers.
              </p>
            </Reveal>

            {/* Tier Filter Pills */}
            <Reveal delay={0.2}>
              <div
                className="mt-7 flex flex-wrap items-center gap-2"
                role="group"
                aria-label="Filter projects by tier"
              >
                {filterTabs.map((tab) => {
                  const active = tierFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTierFilter(tab.id)}
                      className={cn(
                        "label-caps inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.625rem] tracking-[0.14em] transition-all duration-300",
                        active
                          ? "bg-foreground text-background"
                          : "border border-foreground/15 bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                      )}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={cn(
                          "font-mono text-[0.6rem]",
                          active ? "text-background/75" : "text-muted-foreground/70",
                        )}
                      >
                        ({tab.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Featured Projects List: Flagship full-width + Core 3-column bento grid */}
        {(() => {
          const flagshipProjects = visibleProjects.filter((p) => p.tier === "Flagship");
          const coreProjects = visibleProjects.filter((p) => p.tier === "Core");

          return (
            <>
              {flagshipProjects.length > 0 && (
                <div className="divide-y divide-foreground/15">
                  {flagshipProjects.map((project, index) => (
                    <BalancedProjectEntry
                      key={project.id}
                      project={project}
                      reversed={index % 2 === 1}
                    />
                  ))}
                </div>
              )}

              {coreProjects.length > 0 && (
                <div
                  className={cn(
                    "py-14 md:py-20",
                    flagshipProjects.length > 0 && "border-t border-foreground/15",
                  )}
                >
                  <div className="mb-8 flex items-center justify-between">
                    <span className="label-caps text-[0.625rem] tracking-[0.2em] text-muted-foreground">
                      Core Engineering Builds ({coreProjects.length})
                    </span>
                  </div>
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {coreProjects.map((project) => (
                      <CoreProjectCard key={project.id} project={project} />
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* More Projects (Simple Heading + Toggle Button) */}
        {showArchiveList && (
          <div className="border-t border-foreground/15 pt-12 md:pt-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-display text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                More Projects
              </h3>

              {tierFilter !== "Archive" && (
                <button
                  type="button"
                  aria-expanded={showMoreProjects}
                  aria-controls="more-projects-list"
                  onClick={() => setShowMoreProjects((prev) => !prev)}
                  className="label-caps inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[0.625rem] font-medium tracking-[0.14em] text-background transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Plus
                    className={cn(
                      "size-3.5 transition-transform duration-300",
                      showMoreProjects && "rotate-45",
                    )}
                  />
                  {showMoreProjects
                    ? "Show Less"
                    : `More Projects (+${archiveProjects.length})`}
                </button>
              )}
            </div>

            <AnimatePresence initial={false}>
              {(tierFilter === "Archive" || showMoreProjects) && (
                <motion.div
                  id="more-projects-list"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {archiveProjects.map((item) => (
                      <CoreProjectCard key={item.id} project={item} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}

type DetailTab = "overview" | "architecture" | "portals";

function BalancedProjectEntry({
  project,
  reversed = false,
}: {
  project: Project;
  reversed?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");

  const tabs: { id: DetailTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "architecture", label: "Architecture" },
    ...(project.portals ? [{ id: "portals" as const, label: `Portals (${project.portals.length})` }] : []),
  ];

  return (
    <article aria-labelledby={`${project.id}-title`} className="py-12 md:py-24">
      {/* Full-Width Project Header Row */}
      <Reveal className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end md:pb-10">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-muted-foreground">[{project.number}]</span>
            <span
              className={cn(
                "label-caps rounded-full px-3 py-0.5 text-[0.6rem] tracking-[0.16em]",
                project.tier === "Flagship"
                  ? "bg-foreground text-background"
                  : "border border-foreground/20 text-foreground",
              )}
            >
              {project.tier}
            </span>
            <span className="label-caps rounded-full border border-foreground/15 px-3 py-0.5 text-[0.6rem] tracking-[0.16em] text-muted-foreground">
              {project.category}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3
              id={`${project.id}-title`}
              className="font-display text-4xl font-semibold tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl"
            >
              {project.title}
            </h3>
            <p className="serif-em text-2xl text-muted-foreground sm:text-3xl">
              — {project.subtitle}
            </p>
          </div>
        </div>

        {/* Action Buttons aligned right in header */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {project.links.map((l) => {
            const isPrimary = l.label.trim().toLowerCase() === "live demo";
            const isGithub = l.label.trim().toLowerCase().includes("github");
            const isExternal = l.isExternal ?? l.href.startsWith("http");

            return (
              <a
                key={l.label}
                href={l.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer" : undefined}
                className={cn(
                  "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 label-caps text-[0.625rem] transition-all duration-300 hover:-translate-y-0.5",
                  isPrimary
                    ? "bg-foreground text-background"
                    : "border border-foreground/20 bg-background text-foreground hover:bg-secondary",
                )}
              >
                {isGithub && <Github className="size-3.5" />}
                {l.label.trim()}
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:rotate-45" />
              </a>
            );
          })}
        </div>
      </Reveal>

      {/* Balanced 12-Column Split: Browser Preview + Interactive Details Side-by-Side */}
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Browser Visual Column (7 cols) */}
        <Reveal
          className={cn(
            "lg:col-span-7",
            reversed ? "lg:order-2" : "lg:order-1",
          )}
        >
          {project.flagship ? (
            <FlagshipVisual project={project} />
          ) : (
            <EditorialProjectVisual project={project} />
          )}
        </Reveal>

        {/* Details, Tabs & Tech Stack Column (5 cols) */}
        <Reveal
          delay={0.1}
          className={cn(
            "flex flex-col justify-between lg:col-span-5",
            reversed ? "lg:order-1" : "lg:order-2",
          )}
        >
          {/* Tab Switcher */}
          <div className="border-b border-foreground/12">
            <div className="flex gap-4 overflow-x-auto sm:gap-6" role="tablist" aria-label={`${project.title} details`}>
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "relative pb-3 label-caps text-[0.65rem] tracking-[0.16em] transition-colors",
                      active
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {tab.label}
                    {active && (
                      <motion.span
                        layoutId={`tab-line-${project.id}`}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-foreground"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tab Content */}
          <div className="pt-5">
            {activeTab === "overview" && (
              <div className="space-y-4">
                <p className="text-sm font-medium leading-relaxed text-foreground sm:text-base">
                  {project.overview}
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {project.description}
                </p>

                <div className="pt-2">
                  <span className="label-caps block text-[0.58rem] tracking-[0.18em] text-muted-foreground">
                    Key Capabilities
                  </span>
                  <ul className="mt-2.5 space-y-2 border-t border-foreground/10 pt-3">
                    {project.features.slice(0, 5).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-foreground/85"
                      >
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "architecture" && (
              <div className="space-y-3">
                {project.engineeringHighlights.map((highlight, idx) => {
                  const [title, ...restParts] = highlight.split(":");
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-foreground/10 bg-secondary/40 p-3.5"
                    >
                      <p className="flex items-center gap-2 font-display text-xs font-semibold text-foreground sm:text-sm">
                        <CheckCircle2 className="size-3.5 shrink-0 text-emerald-600" />
                        {title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {restParts.join(":") || highlight}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === "portals" && project.portals && (
              <div className="space-y-2.5">
                {project.portals.map((portal) => (
                  <div
                    key={portal.name}
                    className="rounded-xl border border-foreground/10 bg-secondary/40 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-xs font-semibold text-foreground sm:text-sm">
                        {portal.name}
                      </h4>
                      {portal.badge && (
                        <span className="rounded-full border border-foreground/15 bg-background px-2 py-0.5 font-mono text-[0.58rem] text-muted-foreground">
                          {portal.badge}
                        </span>
                      )}
                    </div>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {portal.features.map((f) => (
                        <li
                          key={f}
                          className="rounded-md border border-foreground/10 bg-background/80 px-2 py-0.5 text-[0.68rem] text-foreground/80"
                        >
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Tech Stack Footer inside Right Column */}
          <div className="mt-6 border-t border-foreground/10 pt-4">
            <span className="label-caps block text-[0.58rem] tracking-[0.18em] text-muted-foreground">
              Stack
            </span>
            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Technologies">
              {project.technologies.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-foreground/12 bg-secondary/50 px-2.5 py-0.5 font-mono text-[0.65rem] text-foreground/85"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

function CoreProjectCard({ project }: { project: Project }) {
  const [tab, setTab] = useState<"overview" | "architecture">("overview");

  return (
    <Reveal className="flex h-full flex-col justify-between rounded-2xl border border-foreground/12 bg-card p-5 transition-colors hover:border-foreground/25 sm:p-6">
      <div>
        {/* Top Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-muted-foreground">[{project.number}]</span>
            <span className="label-caps rounded-full border border-foreground/15 px-2.5 py-0.5 text-[0.55rem] tracking-[0.14em] text-foreground">
              {project.tier}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {project.links.map((l) => {
              const isGithub = l.label.trim().toLowerCase().includes("github");
              const isExternal = l.isExternal ?? l.href.startsWith("http");
              return (
                <a
                  key={l.label}
                  href={l.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  aria-label={`${project.title} ${l.label}`}
                  className="inline-flex items-center gap-1 rounded-full border border-foreground/15 bg-background px-2.5 py-1 label-caps text-[0.55rem] text-foreground transition-colors hover:bg-secondary"
                >
                  {isGithub && <Github className="size-3" />}
                  {l.label.trim()}
                  <ArrowUpRight className="size-3" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Title & Subtitle (fixed height so all cards align horizontally) */}
        <div className="mt-4 min-h-[3.75rem]">
          <h3 className="truncate font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {project.title}
          </h3>
          <p className="serif-em mt-0.5 truncate text-base text-muted-foreground sm:text-lg">
            {project.subtitle}
          </p>
        </div>

        {/* Compact Preview */}
        <div className="mt-4">
          <EditorialProjectVisual project={project} />
        </div>

        {/* Compact Tab Switcher */}
        <div className="mt-5 flex gap-5 border-b border-foreground/10">
          {(["overview", "architecture"] as const).map((id) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={cn(
                  "relative pb-2 label-caps text-[0.6rem] tracking-[0.14em] transition-colors",
                  active
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {id === "overview" ? "Overview" : "Highlights"}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-foreground" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-3.5 min-h-[5.5rem] text-xs leading-relaxed text-muted-foreground">
          {tab === "overview" ? (
            <p>{project.overview}</p>
          ) : (
            <ul className="space-y-2">
              {project.engineeringHighlights.slice(0, 3).map((h, i) => {
                const [title] = h.split(":");
                return (
                  <li key={i} className="flex items-start gap-2 text-foreground/85">
                    <CheckCircle2 className="mt-0.5 size-3 shrink-0 text-emerald-600" />
                    <span>{title}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Stack Pills */}
      <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-foreground/10 pt-4" aria-label="Technologies">
        {project.technologies.map((t) => (
          <li
            key={t}
            className="rounded-full border border-foreground/12 bg-secondary/50 px-2 py-0.5 font-mono text-[0.6rem] text-foreground/85"
          >
            {t}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
