"use client";

import { ContrastIcon } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch between light and dark"
      className="inline-flex h-11 w-11 items-center justify-center"
    >
      <ContrastIcon
        aria-hidden="true"
        strokeWidth={2.25}
        className="h-5 w-5 transition-transform duration-500 dark:rotate-180"
      />
    </button>
  );
}
