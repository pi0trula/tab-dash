export type Theme = string;

// Keep in sync with the inline script in index.html.
const STORAGE_KEY = "tabdash-theme";
const VALID_NAME = /^[\w-]+$/;

const media = window.matchMedia("(prefers-color-scheme: dark)");

let current: Theme = readStoredTheme();

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored && VALID_NAME.test(stored)) return stored;
  } catch {
    // localStorage unavailable (e.g. privacy mode)
  }
  return "system";
}

function render() {
  const name =
    current === "system" ? (media.matches ? "dark" : "light") : current;
  document.documentElement.dataset.theme = name;
}

media.addEventListener("change", () => {
  if (current === "system") render();
});

export function applyTheme(theme: Theme) {
  current = VALID_NAME.test(theme) ? theme : "system";
  try {
    localStorage.setItem(STORAGE_KEY, current);
  } catch {
    // ignore
  }
  render();
}
