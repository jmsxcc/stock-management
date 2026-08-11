"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
      setDark(true);
    } else if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
      setDark(false);
    } else {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

      document.documentElement.classList.toggle("dark", isDark);
      setDark(isDark);
    }
  }, []);

  const toggleTheme = () => {
    const newDark = !dark;

    document.documentElement.classList.toggle("dark", newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");

    setDark(newDark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="
        w-10 h-10
        flex items-center justify-center
        rounded-lg
        bg-gray-200 hover:bg-gray-300
        dark:bg-gray-800 dark:hover:bg-gray-700
        text-gray-700 dark:text-gray-200
        cursor-pointer
        transition
      "
      aria-label="Toggle theme"
    >
      {dark ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M21.64 13a1 1 0 0 0-1.05-.14A8 8 0 0 1 11.14 3.4a1 1 0 0 0-1.18-1.18A10 10 0 1 0 22.78 14a1 1 0 0 0-1.14-1Z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0V3a1 1 0 0 0-1-1Zm0 17a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0v-1a1 1 0 0 0-1-1ZM4.22 3.81a1 1 0 0 0-1.41 1.41l.71.71a1 1 0 0 0 1.41-1.41l-.71-.71Zm16.97 14.14a1 1 0 0 0-1.41 1.41l.71.71a1 1 0 0 0 1.41-1.41l-.71-.71ZM2 11a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2H2Zm19 0a1 1 0 0 0 0 2h1a1 1 0 0 0 0-2h-1ZM4.93 17.07l-.71.71a1 1 0 0 0 1.41 1.41l.71-.71a1 1 0 0 0-1.41-1.41ZM18.36 3.81l-.71.71a1 1 0 0 0 1.41 1.41l.71-.71a1 1 0 0 0-1.41-1.41ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z" />
        </svg>
      )}
    </button>
  );
}
