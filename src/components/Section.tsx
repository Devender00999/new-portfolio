import type { PropsWithChildren, ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children
}: PropsWithChildren<{ id: string; eyebrow?: ReactNode; title: ReactNode }>) {
  return (
    <section id={id} className="scroll-mt-28 py-14 md:py-20">
      <div className="mb-8 md:mb-10">
        {eyebrow ? (
          <div className="text-muted mb-2 text-xs font-medium tracking-[0.25em]">{eyebrow}</div>
        ) : null}
        <h2 className="text-strong text-balance text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}

