export const themes = [
  { id: "indigo", label: "Indigo" },
  { id: "emerald", label: "Emerald" },
  { id: "rose", label: "Rose" },
  { id: "amber", label: "Amber" },
  { id: "sky", label: "Sky" }
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export const modes = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" }
] as const;

export type ModeId = (typeof modes)[number]["id"];

const THEME_STORAGE_KEY = "dk_portfolio_theme";
const MODE_STORAGE_KEY = "dk_portfolio_mode";

export function readStoredTheme(): ThemeId {
  const raw = localStorage.getItem(THEME_STORAGE_KEY);
  if (themes.some((t) => t.id === raw)) return raw as ThemeId;
  return "indigo";
}

export function storeTheme(theme: ThemeId) {
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

export function readStoredMode(): ModeId {
  const raw = localStorage.getItem(MODE_STORAGE_KEY);
  if (modes.some((m) => m.id === raw)) return raw as ModeId;
  return "dark";
}

export function storeMode(mode: ModeId) {
  localStorage.setItem(MODE_STORAGE_KEY, mode);
}

