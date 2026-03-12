import { motion, useReducedMotion } from "framer-motion";
import { content } from "../content";
import { Section } from "../components/Section";

export function Contact() {
  const reduce = useReducedMotion();

  return (
    <Section id="contact" eyebrow="Let’s talk" title="Contact">
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 10 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="surface rounded-3xl p-6 md:p-8"
      >
        <div className="grid gap-6 md:grid-cols-3 md:items-center">
          <div className="md:col-span-2">
            <div className="text-strong text-lg font-semibold tracking-tight md:text-xl">
              Want to build something clean, fast, and delightful?
            </div>
            <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-[rgb(var(--text))] md:text-[15px]">
              I love working on UI architecture, performance, and product polish—especially in React + TypeScript stacks.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${content.email}`}
              className="btn-primary inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition"
            >
              Email me
            </a>
            <a
              href={`https://${content.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="surface surface-hover text-strong inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition"
            >
              LinkedIn
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="surface surface-hover inline-flex items-center justify-center rounded-2xl bg-transparent px-5 py-3 text-sm font-semibold text-[rgb(var(--text))] transition"
            >
              Resume
            </a>
          </div>
        </div>
      </motion.div>

      <div className="text-faint mt-8 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div>
          {content.phone} · {content.email}
        </div>
        <div>© {new Date().getFullYear()} {content.name}</div>
      </div>
    </Section>
  );
}

