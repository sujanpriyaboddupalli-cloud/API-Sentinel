import React, { useState, useEffect } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

const THEME_KEY = "api-sentinel-theme";
const THEME_EVENT = "api-sentinel-theme-change";

const applyTheme = (theme) => {
  if (theme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
};

/**
 * ThemeToggle
 * Self-contained dark/light theme switch. Reads and persists the
 * preference to localStorage, and applies it immediately via a
 * data-theme attribute on <html> (see styles/theme.css).
 *
 * props:
 *  - onChange: (theme: "dark" | "light") => void (optional callback)
 */
const ThemeToggle = ({ onChange }) => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY);
    const initial = stored === "light" ? "light" : "dark";
    setTheme(initial);
    applyTheme(initial);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
    if (onChange) onChange(next);
  };

  return (
    <label className="toggle-switch" aria-label="Toggle dark/light theme">
      <input
        type="checkbox"
        checked={theme === "light"}
        onChange={toggle}
      />
      <span className="toggle-switch-track">
        <span className="toggle-switch-thumb" />
      </span>
    </label>
  );
};

/**
 * ThemeStatusIcon - small helper you can render alongside ThemeToggle
 * to show the current theme's icon (sun/moon).
 */
export const ThemeStatusIcon = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const stored = localStorage.getItem(THEME_KEY);
    setTheme(stored === "light" ? "light" : "dark");

    const handleChange = (e) => setTheme(e.detail);
    window.addEventListener(THEME_EVENT, handleChange);
    return () => window.removeEventListener(THEME_EVENT, handleChange);
  }, []);

  return theme === "light" ? <FiSun /> : <FiMoon />;
};

export default ThemeToggle;
