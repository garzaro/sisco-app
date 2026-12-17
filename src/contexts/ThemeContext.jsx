import { useCallback, useLayoutEffect, useMemo, useState } from "react";
import { ThemeContext } from "@/contexts/theme-context.js";

const STORAGE_KEY = "sisco-theme";
const VALID_THEMES = ["light", "dark", "system"];

function readPreference() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return VALID_THEMES.includes(stored) ? stored : "system";
  } catch {
    return "system";
  }
}

function readSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  const [theme, setPreference] = useState(readPreference);
  const [systemTheme, setSystemTheme] = useState(readSystemTheme);

  const resolvedTheme = theme === "system" ? systemTheme : theme;

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", resolvedTheme === "dark");

    if (theme !== "system") return;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event) => setSystemTheme(event.matches ? "dark" : "light");
    setSystemTheme(media.matches ? "dark" : "light");
    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, [theme, resolvedTheme]);

  const setTheme = useCallback((value) => {
    if (!VALID_THEMES.includes(value)) return;

    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // armazenamento indisponível: a preferência ainda vale para a sessão
    }
    setPreference(value);
  }, []);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
