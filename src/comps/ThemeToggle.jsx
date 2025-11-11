import { useEffect, useState } from "react";

const THEME_OPTIONS = {
  LIGHT: "light",
  DARK: "dark",
  SYSTEM: "system",
};

function getInitialTheme() {
  if (typeof window === "undefined") {
    return THEME_OPTIONS.SYSTEM;
  }
  if ("theme" in localStorage) {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme === THEME_OPTIONS.DARK) {
      return THEME_OPTIONS.DARK;
    }
    if (storedTheme === THEME_OPTIONS.LIGHT) {
      return THEME_OPTIONS.LIGHT;
    }
  }
  return THEME_OPTIONS.SYSTEM;
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    if (theme === THEME_OPTIONS.SYSTEM) {
      localStorage.removeItem("theme");

      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else if (theme === THEME_OPTIONS.DARK) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", THEME_OPTIONS.DARK);
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", THEME_OPTIONS.LIGHT);
    }
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = () => {
      if (theme === THEME_OPTIONS.SYSTEM) {
        if (mediaQuery.matches) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]); 

  const cycleTheme = () => {
    if (theme === THEME_OPTIONS.SYSTEM) {
      setTheme(THEME_OPTIONS.LIGHT);
    } else if (theme === THEME_OPTIONS.LIGHT) {
      setTheme(THEME_OPTIONS.DARK);
    } else {
      setTheme(THEME_OPTIONS.SYSTEM);
    }
  };

  const getButtonText = () => {
    if (theme === THEME_OPTIONS.LIGHT) return "Light Mode";
    if (theme === THEME_OPTIONS.DARK) return "Dark Mode";
    return "System";
  };

  return (
    <button
      onClick={cycleTheme}
      className="px-4 py-2 rounded-md bg-gray-200 dark:bg-gray-700 dark:text-white transition"
    >
      {getButtonText()}
    </button>
  );
}
