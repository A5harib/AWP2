// src/components/ThemeToggle.jsx
import { useEffect, useState } from "react";

// Define the theme types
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

  // This effect runs when the 'theme' state changes
  useEffect(() => {
    if (theme === THEME_OPTIONS.SYSTEM) {
      // 1. Remove the explicit theme choice
      localStorage.removeItem("theme");

      // 2. Check and apply the OS preference
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } else if (theme === THEME_OPTIONS.DARK) {
      // Apply dark mode and save preference
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", THEME_OPTIONS.DARK);
    } else {
      // Apply light mode and save preference
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", THEME_OPTIONS.LIGHT);
    }
  }, [theme]);

  // This effect listens for OS theme changes (only if theme is 'system')
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const handleChange = () => {
      // Only act if the user's preference is 'system'
      if (theme === THEME_OPTIONS.SYSTEM) {
        if (mediaQuery.matches) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    };

    // Add listener
    mediaQuery.addEventListener("change", handleChange);

    // Cleanup listener on component unmount
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [theme]); // Re-run if 'theme' changes (to add/remove listener)

  // You can now create any UI you want. A dropdown is common for 3 options.
  // Here is a simple button that cycles through: System -> Light -> Dark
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
