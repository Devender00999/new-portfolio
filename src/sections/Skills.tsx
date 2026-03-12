import { motion, useReducedMotion } from "framer-motion";
import { content } from "../content";
import { Section } from "../components/Section";

function Chips({ items }: { items: readonly string[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((s, idx) => (
        <motion.span
          key={s}
          initial={reduce ? undefined : { opacity: 0, y: 8 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35, ease: "easeOut", delay: idx * 0.02 }}
          className="rounded-2xl bg-white/5 px-3 py-1.5 text-sm text-slate-200 ring-1 ring-white/10 hover:bg-white/10"
        >
          {s}
        </motion.span>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Skills">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="surface rounded-3xl p-5 md:p-6">
          <div className="text-strong text-sm font-semibold">Frontend</div>
          <div className="mt-4">
            <Chips items={content.skills.frontend} />
          </div>
        </div>
        <div className="surface rounded-3xl p-5 md:p-6">
          <div className="text-strong text-sm font-semibold">Backend</div>
          <div className="mt-4">
            <Chips items={content.skills.backend} />
          </div>
        </div>
        <div className="surface rounded-3xl p-5 md:p-6">
          <div className="text-strong text-sm font-semibold">Testing & Tools</div>
          <div className="mt-4">
            <Chips items={content.skills.testingAndTools} />
          </div>
        </div>
      </div>
    </Section>
  );
}

