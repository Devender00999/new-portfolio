import { AnimatedBackground } from "./components/AnimatedBackground";
import { Container } from "./components/Container";
import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Achievements } from "./sections/Achievements";
import { Contact } from "./sections/Contact";
import { useEffect, useState } from "react";
import { readStoredMode, readStoredTheme, storeMode, storeTheme, type ModeId, type ThemeId } from "./theme";

export default function App() {
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      return readStoredTheme();
    } catch {
      return "indigo";
    }
  });

  const [mode, setMode] = useState<ModeId>(() => {
    try {
      return readStoredMode();
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme === "indigo" ? "" : theme;
    storeTheme(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.mode = mode;
    storeMode(mode);
  }, [mode]);

  return (
    <div id="top" className="page relative min-h-screen app-bg">
      <AnimatedBackground />
      <Navbar theme={theme} setTheme={setTheme} mode={mode} setMode={setMode} />

      <main className="relative">
        <Hero />

        <Container>
          <Experience />
          <Skills />
          <Achievements />
          <Contact />
        </Container>
      </main>
    </div>
  );
}

