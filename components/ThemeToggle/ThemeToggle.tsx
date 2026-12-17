"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
      className="inline-flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
    >
      {mounted ? (
        isDark ? (
          <SunIcon className="w-[15px] h-[15px]" strokeWidth={1.75} />
        ) : (
          <MoonIcon className="w-[15px] h-[15px]" strokeWidth={1.75} />
        )
      ) : (
        <span className="w-[15px] h-[15px]" />
      )}
    </button>
  );
}
