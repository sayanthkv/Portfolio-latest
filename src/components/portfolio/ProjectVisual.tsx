import {
  Activity,
  Bot,
  Braces,
  CheckCircle2,
  Cpu,
  FileCode2,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import type { Project } from "@/data/portfolio";

export function BrowserFrame({
  children,
  label,
  url,
}: {
  children: React.ReactNode;
  label: string;
  url?: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-foreground/12 bg-card shadow-[0_24px_60px_-20px_rgba(0,0,0,0.14)]">
      <div className="flex items-center justify-between gap-2 border-b border-foreground/8 bg-secondary/80 px-3 py-2.5 sm:px-4">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
          <span className="size-2 rounded-full bg-foreground/25" />
        </div>
        <div className="flex min-w-0 items-center gap-2 rounded-full border border-foreground/10 bg-background px-2.5 py-0.5 font-mono text-[0.6rem] text-muted-foreground sm:px-3.5 sm:text-[0.625rem]">
          <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" />
          <span className="max-w-[140px] truncate sm:max-w-[260px]">{url || label}</span>
        </div>
        <div className="w-4 shrink-0 sm:w-8" />
      </div>
      <div className="bg-background">{children}</div>
    </div>
  );
}

/** Bespoke architectural & UI mockups for projects without static PNG captures */
function SystemPreview({ project }: { project: Project }) {
  if (project.id === "softroniics-sms") {
    const portals = [
      { name: "Super Admin", count: "9 Modules", active: true },
      { name: "Mentor", count: "4 Modules", active: false },
      { name: "Staff", count: "Operations", active: false },
      { name: "Intern", count: "8 Modules", active: false },
    ];
    const modules = [
      "Dashboard",
      "Administration",
      "Course Mgmt",
      "Syllabus Mgmt",
      "Task Mgmt",
      "Schedule",
      "Attendance",
      "Reports",
      "Settings",
    ];
    return (
      <div className="bg-ink p-5 text-ink-foreground sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="grid size-8 place-items-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
              <Users className="size-4" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight text-white">
                SoftroniicsSMS · Calicut Branch
              </p>
              <p className="font-mono text-[0.625rem] text-white/55">
                Batch MERN-01 · MERN FULLSTACK 6-MONTHS
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[0.6rem] text-emerald-300">
            ID: INT-2026-0001
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {portals.map((p) => (
            <div
              key={p.name}
              className={`rounded-xl border p-3 ${
                p.active
                  ? "border-emerald-400/40 bg-emerald-400/10"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <p className="font-display text-xs font-medium text-white">{p.name}</p>
              <p className="mt-0.5 font-mono text-[0.6rem] text-white/55">{p.count}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.625rem] uppercase tracking-widest text-white/50">
              Super Admin RBAC Module Matrix
            </span>
            <span className="flex items-center gap-1 font-mono text-[0.6rem] text-emerald-400">
              <ShieldCheck className="size-3" /> JWT + Role Guarded
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            {modules.map((m) => (
              <div
                key={m}
                className="rounded-md border border-white/10 bg-ink/80 px-2.5 py-1.5 font-mono text-[0.625rem] text-white/80"
              >
                {m}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
            <p className="font-display text-base font-semibold text-white">4</p>
            <p className="font-mono text-[0.58rem] text-white/50">Role Portals</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
            <p className="font-display text-base font-semibold text-emerald-400">Weekly / Monthly</p>
            <p className="font-mono text-[0.58rem] text-white/50">Performance Cards</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.02] p-2.5">
            <p className="font-display text-base font-semibold text-white">End-to-End</p>
            <p className="font-mono text-[0.58rem] text-white/50">Task &amp; Attendance</p>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "repolens") {
    const bars = [42, 68, 54, 88, 76, 94, 62];
    return (
      <div className="bg-ink p-5 text-ink-foreground sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="grid size-8 place-items-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
              <GitBranch className="size-4" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight text-white">
                RepoLens · AI Codebase Intelligence
              </p>
              <p className="font-mono text-[0.625rem] text-white/55">
                GitHub OAuth Connected · RAG Vector Index Ready
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[0.6rem] text-emerald-300">
            @google/genai · RAG
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-12">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:col-span-5">
            <p className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-white/50">
              <FileCode2 className="size-3 text-emerald-400" /> Indexed Tree
            </p>
            <ul className="mt-2.5 space-y-1.5 font-mono text-[0.65rem] text-white/75">
              <li>├─ apps/web/next.config.ts</li>
              <li>├─ apps/api/src/rag/indexer.ts</li>
              <li>├─ apps/api/src/routes/github.ts</li>
              <li>├─ tests/ownership.supertest.ts</li>
              <li>└─ Dockerfile (multi-stage)</li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:col-span-7">
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-emerald-400">
                <Sparkles className="size-3" /> Natural-Language RAG Query
              </p>
              <p className="mt-2 rounded-lg border border-white/10 bg-ink/80 px-3 py-2 font-mono text-[0.65rem] text-white/90">
                &ldquo;How is resource ownership enforced on repo deletion?&rdquo;
              </p>
              <p className="mt-2 text-[0.7rem] leading-relaxed text-white/70">
                Verified via middleware checking GitHub OAuth user ID against repository owner records, covered by Supertest security suites.
              </p>
            </div>

            <div className="mt-3 flex items-end gap-1.5 border-t border-white/10 pt-3">
              <span className="mr-auto font-mono text-[0.58rem] text-white/45">
                Recharts Metrics
              </span>
              {bars.map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${Math.round(h * 0.28)}px` }}
                  className="w-2.5 rounded-t bg-emerald-400/75"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "llm-resume-extraction") {
    return (
      <div className="bg-ink p-5 text-ink-foreground sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="grid size-8 place-items-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
              <Terminal className="size-4" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight text-white">
                POST /api/extract · Zod + Gemini Pipeline
              </p>
              <p className="font-mono text-[0.625rem] text-white/55">
                TypeScript · Mongoose Extraction Collection · Streaming
              </p>
            </div>
          </div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[0.6rem] text-emerald-300">
            429 / 503 Failover Active
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
            <p className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-white/50">
              <Braces className="size-3 text-emerald-400" /> Deterministic Zod Output
            </p>
            <pre className="mt-2 overflow-x-auto font-mono text-[0.625rem] leading-relaxed text-emerald-300/90">
{`{
  "candidate": "Sayanth K V",
  "stack": ["MERN", "TypeScript", "RAG"],
  "experienceMonths": 5,
  "validated": true
}`}
            </pre>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
            <div>
              <p className="flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-wider text-white/50">
                <Bot className="size-3 text-emerald-400" /> Streaming &amp; Resilience
              </p>
              <ul className="mt-2.5 space-y-2 font-mono text-[0.65rem] text-white/75">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-3 text-emerald-400" />
                  Strict Zod schema enforcement
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-3 text-emerald-400" />
                  NL + structured candidate filtering
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="size-3 text-emerald-400" />
                  Auto model fallback on 429 / 503
                </li>
              </ul>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[0.6rem] text-white/50">
              <span>@google/genai</span>
              <span className="text-emerald-400">200 OK · Stream</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === "fragranzia") {
    return (
      <div className="flex h-full flex-col justify-between bg-ink p-5 text-ink-foreground">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-display text-sm font-semibold tracking-tight text-white">
            Fragranzia · Storefront &amp; Admin
          </span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[0.55rem] text-emerald-300">
            Cloudinary + OAuth
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 py-3">
          {["Oud Reserve", "Noir Musk", "Velvet Rose"].map((item) => (
            <div key={item} className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
              <div className="h-8 rounded bg-white/10" />
              <p className="mt-2 truncate font-display text-[0.65rem] text-white">{item}</p>
              <p className="font-mono text-[0.55rem] text-emerald-400">In Stock</p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[0.58rem] text-white/55">
          <span>Inventory CRUD</span>
          <span>Order Pipeline</span>
        </div>
      </div>
    );
  }

  if (project.id === "parkora") {
    return (
      <div className="flex h-full flex-col justify-between bg-ink p-5 text-ink-foreground">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-display text-sm font-semibold tracking-tight text-white">
            Parkora · Smart Parking
          </span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[0.55rem] text-emerald-300">
            MERN Stack
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5 py-3">
          {["A-01", "A-02", "B-01", "B-02"].map((slot, idx) => (
            <div
              key={slot}
              className={`rounded-lg border p-2 text-center font-mono text-[0.6rem] ${
                idx === 1
                  ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-300"
                  : "border-white/10 bg-white/[0.03] text-white/70"
              }`}
            >
              {slot}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[0.58rem] text-white/55">
          <span>Slot Discovery</span>
          <span>Time-Bound Booking</span>
        </div>
      </div>
    );
  }

  // Personal Developer Portfolio preview
  return (
    <div className="relative overflow-hidden bg-ink p-6 text-ink-foreground sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.22), transparent 58%), repeating-radial-gradient(circle at 50% 45%, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 18px)",
        }}
      />
      <div className="relative z-10 flex flex-col justify-between gap-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[0.6rem] text-emerald-300">
            <Cpu className="size-3" /> WebGL2 · LightTunnel.tsx
          </span>
          <span className="font-mono text-[0.6rem] text-white/55">60fps GLSL Shader</span>
        </div>

        <div className="py-4 text-center">
          <p className="font-mono text-[0.625rem] uppercase tracking-[0.22em] text-white/55">
            Logic on the server. Precision in the browser.
          </p>
          <h4 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            SAYANTH.KV
          </h4>
          <p className="mt-1 font-mono text-[0.65rem] text-emerald-400">
            Flagship · Core · Archive Architecture
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center font-mono text-[0.6rem] text-white/70">
          <div className="flex items-center justify-center gap-1.5">
            <Layers className="size-3 text-emerald-400" /> Strict Mode Safe
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Activity className="size-3 text-emerald-400" /> LineReveal Motion
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <Sparkles className="size-3 text-emerald-400" /> Custom GLSL
          </div>
        </div>
      </div>
    </div>
  );
}

/** Flagship visual: clean full-width browser frame */
export function FlagshipVisual({ project }: { project: Project }) {
  return (
    <div className="group w-full">
      <BrowserFrame
        label={`${project.title} — ${project.type}`}
        url={project.displayUrl || `${project.id}.vercel.app`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} desktop interface`}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.008]"
          />
        ) : (
          <SystemPreview project={project} />
        )}
      </BrowserFrame>
    </div>
  );
}

/** Editorial browser visual for Core & Archive cards (uniform aspect ratio) */
export function EditorialProjectVisual({ project }: { project: Project }) {
  const displayUrl = project.displayUrl || `${project.id}.vercel.app`;
  const isDarkPreview = project.id === "personal-portfolio" || !project.image;

  return (
    <div className="group w-full">
      <div className="transition-transform duration-700 ease-out group-hover:-translate-y-1">
        <BrowserFrame
          label={`${project.title} — ${project.type}`}
          url={displayUrl}
        >
          <div
            className={`aspect-[16/10] w-full overflow-hidden ${
              isDarkPreview ? "bg-ink" : "bg-white"
            }`}
          >
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} application preview`}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            ) : (
              <SystemPreview project={project} />
            )}
          </div>
        </BrowserFrame>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3 px-1">
        <span className="label-caps truncate text-[0.6rem] tracking-[0.16em] text-muted-foreground">
          Fig. {project.number} — {project.type}
        </span>
        <span className="shrink-0 font-mono text-[0.625rem] text-muted-foreground">
          {displayUrl}
        </span>
      </div>
    </div>
  );
}
