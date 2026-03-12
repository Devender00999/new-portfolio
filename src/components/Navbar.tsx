import { motion, useReducedMotion } from "framer-motion";
import { content } from "../content";
import { themes, type ModeId, type ThemeId } from "../theme";

const links = [
   { id: "experience", label: "Experience" },
   { id: "skills", label: "Skills" },
   { id: "achievements", label: "Highlights" },
   { id: "contact", label: "Contact" },
] as const;

export function Navbar({
   theme,
   setTheme,
   mode,
   setMode,
}: {
   theme: ThemeId;
   setTheme: (t: ThemeId) => void;
   mode: ModeId;
   setMode: (m: ModeId) => void;
}) {
   const reduce = useReducedMotion();

   return (
      <motion.header
         className="nav-surface sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-[rgba(var(--bg-0)/0.55)]"
         initial={reduce ? undefined : { y: -16, opacity: 0 }}
         animate={reduce ? undefined : { y: 0, opacity: 1 }}
         transition={{ duration: 0.5, ease: "easeOut" }}
      >
         <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
            <a href="#top" className="group inline-flex items-center gap-2">
               <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10">
                  <span className="accent-dot h-2 w-2 rounded-full" />
               </span>
               <div className="leading-tight">
                  <div className="text-strong text-sm font-semibold tracking-tight">
                     {content.name}
                  </div>
                  <div className="text-muted text-xs">{content.title}</div>
               </div>
            </a>

            <nav className="hidden items-center gap-2 md:flex">
               {links.map((l) => (
                  <a
                     key={l.id}
                     href={`#${l.id}`}
                     className="text-muted rounded-xl px-3 py-2 text-sm transition hover:bg-[rgba(var(--surface-1)/0.06)] hover:text-[rgb(var(--text-strong))]"
                  >
                     {l.label}
                  </a>
               ))}

               <div className="ml-2  flex items-center gap-4">
                  <button
                     type="button"
                     onClick={() => setMode(mode === "dark" ? "light" : "dark")}
                     className="inline-flex h-9 w-10 items-center justify-center rounded-xl bg-[rgba(var(--surface-1)/0.05)] text-[rgb(var(--text))] ring-1 ring-[rgba(var(--border)/0.10)] transition hover:bg-[rgba(var(--surface-1)/0.08)]"
                     aria-label={
                        mode === "dark"
                           ? "Switch to Light mode"
                           : "Switch to Dark mode"
                     }
                     title={
                        mode === "dark"
                           ? "Switch to Light mode"
                           : "Switch to Dark mode"
                     }
                  >
                     {mode === "dark" ? (
                        <svg
                           width="18"
                           height="18"
                           viewBox="0 0 24 24"
                           fill="none"
                           xmlns="http://www.w3.org/2000/svg"
                           aria-hidden="true"
                        >
                           <path
                              d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           />
                           <path
                              d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           />
                        </svg>
                     ) : (
                        <svg
                           width="18"
                           height="18"
                           viewBox="0 0 24 24"
                           fill="none"
                           xmlns="http://www.w3.org/2000/svg"
                           aria-hidden="true"
                        >
                           <path
                              d="M21 13.2A8.2 8.2 0 0 1 10.8 3a7.4 7.4 0 1 0 10.2 10.2Z"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                           />
                        </svg>
                     )}
                  </button>

                  <div className="flex items-center gap-2 rounded-xl bg-[rgba(var(--surface-1)/0.05)] px-3 py-2 ring-1 ring-[rgba(var(--border)/0.10)]">
                     <select
                        value={theme}
                        onChange={(e) => setTheme(e.target.value as ThemeId)}
                        className="h-5 rounded-lg bg-transparent px-2 text-sm text-[rgb(var(--text-strong))] outline-none ring-1 ring-transparent transition hover:bg-[rgba(var(--surface-1)/0.06)] focus-visible:ring-[rgba(var(--border)/0.25)]"
                        aria-label="Theme"
                     >
                        {themes.map((t) => (
                           <option key={t.id} value={t.id}>
                              {t.label}
                           </option>
                        ))}
                     </select>
                  </div>
               </div>

               <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 rounded-xl bg-[rgba(var(--surface-1)/0.10)] px-3 py-2 text-sm font-medium text-[rgb(var(--text-strong))] ring-1 ring-[rgba(var(--border)/0.10)] transition hover:bg-[rgba(var(--surface-1)/0.14)]"
               >
                  Resume
               </a>
            </nav>

            <a
               href="mailto:devender00999@gmail.com"
               className="btn-primary-soft rounded-xl px-3 py-2 text-sm font-medium transition md:hidden"
            >
               Email
            </a>
         </div>
      </motion.header>
   );
}
