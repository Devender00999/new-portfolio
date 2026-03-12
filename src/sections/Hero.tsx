import { motion, useReducedMotion } from "framer-motion";
import { content } from "../content";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.35fr_0.65fr] md:items-start">
          <div>
            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 14 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="surface text-muted inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)]" />
              Open to impactful full‑stack work · {content.location}
            </motion.div>

            <motion.h1
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.05 }}
              className="text-strong mt-5 text-balance text-4xl font-semibold tracking-tight md:text-6xl"
            >
              <span className="block text-sm font-semibold tracking-[0.25em] text-[rgb(var(--text-muted))] md:text-base">
                {content.title}
              </span>
              <span className="mt-3 block text-5xl font-semibold tracking-tight md:text-7xl">
                <span className="hero-gradient-text">{content.name}</span>
              </span>
              <span className="text-strong mt-4 block max-w-2xl text-pretty text-lg font-semibold leading-snug tracking-tight md:text-2xl">
                I build crisp, scalable web products with React + TypeScript and reliable Node.js APIs.
              </span>
            </motion.h1>

            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 14 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-[rgb(var(--text))] md:text-lg"
            >
              {content.summary}
            </motion.p>

            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 14 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#experience"
                className="btn-primary group inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition"
              >
                View experience
                <span className="ml-2 text-slate-900/70 transition group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="surface surface-hover text-strong inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition"
              >
                Download resume
              </a>
              <a
                href={`mailto:${content.email}`}
                className="surface surface-hover inline-flex items-center justify-center rounded-2xl bg-transparent px-5 py-3 text-sm font-semibold text-[rgb(var(--text))] transition"
              >
                Contact
              </a>
            </motion.div>
          </div>

          <motion.aside
            initial={reduce ? undefined : { opacity: 0, y: 18 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="surface rounded-3xl p-5 shadow-glow"
          >
            <div className="text-strong text-sm font-semibold">Quick info</div>
            <div className="mt-4 grid gap-3 text-sm text-[rgb(var(--text))]">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Role</span>
                <span className="text-strong font-medium">{content.title}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Location</span>
                <span className="text-strong font-medium">{content.location}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Email</span>
                <a className="accent-text accent-text-hover font-medium" href={`mailto:${content.email}`}>
                  {content.email}
                </a>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">LinkedIn</span>
                <a
                  className="accent-text accent-text-hover font-medium"
                  href={`https://${content.linkedin}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {content.linkedin}
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

