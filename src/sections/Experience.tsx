import { motion, useReducedMotion } from "framer-motion";
import { content } from "../content";
import { Section } from "../components/Section";

function formatRange(start: string, end: string) {
  return `${start} — ${end}`;
}

export function Experience() {
  const reduce = useReducedMotion();

  return (
    <Section id="experience" eyebrow="Timeline" title="Experience">
      <div className="grid gap-4">
        {content.experience.map((item, idx) => (
          <motion.article
            key={`${item.role}-${item.start}`}
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: idx * 0.04 }}
            className="surface surface-hover group relative overflow-hidden rounded-3xl p-5 transition md:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="text-muted text-sm">{item.company}</div>
                <div className="text-strong mt-0.5 text-lg font-semibold tracking-tight md:text-xl">{item.role}</div>
              </div>
              <div className="text-muted text-sm font-medium md:text-right">
                {formatRange(item.start, item.end)}
              </div>
            </div>

            <ul className="mt-4 grid gap-2 text-sm leading-relaxed text-[rgb(var(--text))] md:text-[15px]">
              {item.bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300/80" />
                  <span className="text-pretty">{b}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

