import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, FileText, Github, Linkedin, Mail, Send } from "lucide-react";
import { navLinks, profile as defaultProfile } from "@/data/portfolio";
import { submitContactMessage } from "@/lib/api";
import { LineReveal, Reveal } from "./motion";

export function Contact({ profile = defaultProfile }) {
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: "submitting", text: "" });
    try {
      const res = await submitContactMessage(form);
      if (res.emailSent === false && res.emailError) {
        console.warn("Contact saved to DB, but email failed:", res.emailError);
      }
      setStatus({ state: "success", text: res.message || "Message sent!" });
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus({ state: "error", text: err.message || "Could not send message." });
    }
  };

  return (
    <footer id="contact" className="w-full overflow-hidden bg-ink text-ink-foreground">
      <div className="w-full px-6 pt-24 sm:px-10 md:px-14 md:pt-36 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <LineReveal
              as="h2"
              className="font-display text-[2.4rem] font-normal leading-[0.98] tracking-[-0.035em] sm:text-6xl md:text-7xl lg:text-[5rem]"
              lines={[<>Let&apos;s build</>, <span className="serif-em text-[1.1em]">something meaningful.</span>]}
            />
            <Reveal className="mx-auto mt-8 max-w-md lg:mx-0" delay={0.15}>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                Seeking MERN Stack Developer opportunities, including junior developer positions and
                internships. Let&apos;s discuss how I can contribute to your team.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink-foreground px-5 py-3 label-caps text-[0.625rem] text-ink transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Send an Email
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:rotate-45" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-ink-border px-5 py-3 label-caps text-[0.625rem] text-ink-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink-foreground/10"
                >
                  {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
                  {copied ? "Copied!" : "Copy Email"}
                </button>
                <a
                  href={profile.resumePdf}
                  download="Sayanth_KV_Resume.pdf"
                  className="group inline-flex items-center gap-2 rounded-full border border-ink-border px-5 py-3 label-caps text-[0.625rem] text-ink-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink-foreground/10"
                >
                  Download Resume
                  <Download className="size-3.5" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* MongoDB-backed Contact Form */}
          <Reveal className="lg:col-span-5" delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-ink-border bg-ink-raised/40 p-5 sm:p-6"
            >
              <p className="label-caps text-[0.6rem] text-ink-muted">Direct Message</p>
              <div className="mt-4 space-y-3.5">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-xl border border-ink-border bg-ink px-3.5 py-2.5 text-base text-ink-foreground placeholder:text-ink-muted/60 focus:border-ink-foreground/50 focus:outline-none sm:text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full rounded-xl border border-ink-border bg-ink px-3.5 py-2.5 text-base text-ink-foreground placeholder:text-ink-muted/60 focus:border-ink-foreground/50 focus:outline-none sm:text-sm"
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Tell me about your project or role..."
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full resize-none rounded-xl border border-ink-border bg-ink px-3.5 py-2.5 text-base text-ink-foreground placeholder:text-ink-muted/60 focus:border-ink-foreground/50 focus:outline-none sm:text-sm"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status.state === "submitting"}
                  className="inline-flex items-center gap-2 rounded-full bg-ink-foreground px-5 py-2.5 label-caps text-[0.625rem] text-ink transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-50"
                >
                  <Send className="size-3" />
                  {status.state === "submitting" ? "Sending..." : "Send Message"}
                </button>
                {status.text && (
                  <p
                    className={`text-xs ${
                      status.state === "success" ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-10 border-t border-ink-border pt-10 text-center sm:grid-cols-2 sm:text-left md:mt-28 md:grid-cols-4">
          <div>
            <p className="label-caps text-[0.6rem] text-ink-muted">Email</p>
            <div className="mt-3 flex items-center justify-center gap-2.5 sm:justify-start">
              <a href={`mailto:${profile.email}`} className="break-all text-sm text-ink-foreground hover:underline">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center justify-center rounded-md border border-ink-border p-1.5 text-ink-muted transition-colors hover:border-ink-foreground/40 hover:text-ink-foreground"
              >
                {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
              </button>
            </div>
          </div>
          <div>
            <p className="label-caps text-[0.6rem] text-ink-muted">Phone / WhatsApp</p>
            <a href={profile.phoneHref} className="mt-3 block text-sm text-ink-foreground hover:underline">
              {profile.phone}
            </a>
          </div>
          <div>
            <p className="label-caps text-[0.6rem] text-ink-muted">Social Profiles</p>
            <div className="mt-3 flex justify-center gap-2 sm:justify-start">
              {[
                { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: profile.github, label: "GitHub", Icon: Github },
                { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full bg-ink-foreground text-ink transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105"
                >
                  <Icon className="size-4" strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="label-caps text-[0.6rem] text-ink-muted">Curriculum Vitae</p>
            <a
              href={profile.resumePdf}
              download="Sayanth_KV_Resume.pdf"
              className="group mt-3 inline-flex items-center justify-center gap-2 text-sm text-ink-foreground hover:underline sm:justify-start"
            >
              <FileText className="size-4 text-ink-muted" />
              Download Official PDF
              <Download className="size-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-8 text-center sm:flex-row sm:items-end sm:text-left">
          <nav aria-label="Footer">
            <p className="label-caps text-[0.6rem] text-ink-muted">Navigation</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <a href="#top" className="text-ink-muted transition-colors hover:text-ink-foreground">Home</a>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-ink-muted transition-colors hover:text-ink-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-1 text-xs text-ink-muted sm:text-right">
            <p>© {year} {profile.name}. MERN Stack Developer.</p>
            <p>Based in {profile.location}.</p>
          </div>
        </div>
      </div>

      {/* oversized closing wordmark, cropped at the bottom */}
      <div aria-hidden className="mt-12 select-none overflow-hidden">
        <p className="translate-y-[14%] whitespace-nowrap text-center font-display text-[15.5vw] font-semibold uppercase leading-[0.8] tracking-[-0.06em] text-ink-foreground">
          Sayanth<span className="serif-em font-normal normal-case text-ink-muted">.kv</span>
        </p>
      </div>
    </footer>
  );
}
