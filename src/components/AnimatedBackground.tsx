import { motion, useReducedMotion } from "framer-motion";

export function AnimatedBackground() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="noise" />
      <motion.div
        className="blob-1 absolute -left-24 -top-24 h-72 w-72 rounded-full blur-3xl"
        animate={reduce ? undefined : { x: [0, 30, -20, 0], y: [0, 20, -10, 0] }}
        transition={reduce ? undefined : { duration: 14, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="blob-2 absolute right-0 top-24 h-72 w-72 rounded-full blur-3xl"
        animate={reduce ? undefined : { x: [0, -20, 10, 0], y: [0, -10, 18, 0] }}
        transition={reduce ? undefined : { duration: 16, ease: "easeInOut", repeat: Infinity }}
      />
      <motion.div
        className="blob-3 absolute left-1/2 top-[55%] h-96 w-96 -translate-x-1/2 rounded-full blur-3xl"
        animate={reduce ? undefined : { scale: [1, 1.05, 0.98, 1], opacity: [0.9, 0.7, 0.85, 0.9] }}
        transition={reduce ? undefined : { duration: 12, ease: "easeInOut", repeat: Infinity }}
      />
    </div>
  );
}

