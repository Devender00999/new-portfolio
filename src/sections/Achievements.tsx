import { motion, useReducedMotion } from "framer-motion";
import { content } from "../content";
import { Section } from "../components/Section";

export function Achievements() {
  const reduce = useReducedMotion();

  return (
    <Section id="achievements" eyebrow="Outcomes" title="Highlights">
      <div className="grid gap-4 md:grid-cols-2">
        {content.achievements.map((a, idx) => (
          <motion.div
            key={a}
            initial={reduce ? undefined : { opacity: 0, y: 10 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: idx * 0.06 }}
            className="surface rounded-3xl p-6"
          >
            <div className="flex gap-3">
              <div className="mt-0.5 h-9 w-9 shrink-0 rounded-2xl bg-indigo-500/15 ring-1 ring-indigo-400/20">
                <div className="flex h-full w-full items-center justify-center text-indigo-200">✦</div>
              </div>
              <p className="text-pretty text-sm leading-relaxed text-[rgb(var(--text))] md:text-[15px]">{a}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

