import { createContext, useContext, useState, useEffect } from "react";
import { darkTheme, lightTheme } from "../styles/themes";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem("flowboard-theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const theme = isDark ? darkTheme : lightTheme;

  const toggle = () => {
    setIsDark(d => {
      localStorage.setItem("flowboard-theme", !d ? "dark" : "light");
      return !d;
    });
  };

  // Inject CSS variables
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, val]) => {
      if (typeof val === "string") {
        root.style.setProperty(`--${camel2kebab(key)}`, val);
      }
    });
    root.setAttribute("data-theme", theme.name);
    document.body.style.background = theme.bg;
    document.body.style.color = theme.text;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

function camel2kebab(str) {
  return str.replace(/([A-Z])/g, m => `-${m.toLowerCase()}`);
}
