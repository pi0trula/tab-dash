export type Theme = "dark" | "light" | "system";

// Keep in sync with the inline script in index.html.
const STORAGE_KEY = "tabdash-theme";

const media = window.matchMedia("(prefers-color-scheme: dark)");

let current: Theme = readStoredTheme();

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // localStorage unavailable (e.g. privacy mode)
  }
  return "system";
}

function render() {
  const dark = current === "dark" || (current === "system" && media.matches);
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
}

media.addEventListener("change", () => {
  if (current === "system") render();
});

export function applyTheme(theme: Theme) {
  current = theme;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore
  }
  render();
}
