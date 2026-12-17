"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { MenuIcon, TerminalIcon, XIcon } from "lucide-react";
import LogoLight from "../../public/images/PortfolioLogo-transparent.png";
import LogoDark from "../../public/images/PortfolioLogoDark-transparent.png";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import { cn } from "@/lib/utils";
import { APPLE_EASE } from "@/lib/animations";

const NAV_ITEMS = [
  { label: "Overview", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
] as const;

export default function NavBar() {
  const { resolvedTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Hide chrome on full-screen terminal
  if (pathname === "/terminal") return null;

  const logo = mounted && resolvedTheme === "dark" ? LogoDark : LogoLight;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[52px] apple-glass border-b border-border/60">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group focus:outline-none shrink-0"
        >
          <Image
            src={logo}
            alt="Raghul S"
            width={24}
            height={24}
            className="opacity-90 group-hover:opacity-100 transition-opacity"
          />
          <span className="text-[14px] font-medium tracking-[-0.02em] text-foreground whitespace-nowrap">
            Raghul S
          </span>
        </Link>

        {/* Centered Apple-style nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-0.5 lg:gap-1 min-w-0">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 lg:px-3.5 py-1.5 text-[13px] rounded-full transition-colors duration-200 whitespace-nowrap",
                  isActive
                    ? "text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="absolute inset-0 rounded-full bg-secondary/90 -z-10"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right utilities */}
        <div className="flex items-center gap-1 shrink-0">
          <Link
            href="/terminal"
            title="Interactive Terminal"
            aria-label="Open interactive terminal"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
          >
            <TerminalIcon className="w-[15px] h-[15px]" strokeWidth={1.75} />
          </Link>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-colors"
          >
            {mobileOpen ? (
              <XIcon className="w-[17px] h-[17px]" strokeWidth={1.75} />
            ) : (
              <MenuIcon className="w-[17px] h-[17px]" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: APPLE_EASE }}
            className="md:hidden border-b border-border/60 bg-background/95 backdrop-blur-2xl"
          >
            <nav aria-label="Mobile" className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-3.5 py-2.5 rounded-xl text-[15px] transition-colors",
                      isActive
                        ? "bg-secondary text-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/terminal"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[15px] text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                <TerminalIcon className="w-4 h-4" strokeWidth={1.75} />
                Terminal
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
