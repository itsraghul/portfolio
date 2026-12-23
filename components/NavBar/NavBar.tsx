"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MenuIcon, XIcon } from "lucide-react";
import MobileMenu from "@/components/NavBar/MobileMenu";
import Portrait from "@/components/portrait/Portrait";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";
import { NAV_ITEMS } from "@/constants/navigation";
import { useOverHero } from "@/hooks/use-over-hero";
import { cn } from "@/lib/utils";

export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const overHero = useOverHero(pathname === "/");
  const onField = overHero || menuOpen;

  useEffect(() => setMenuOpen(false), [pathname]);

  // The terminal takes the whole screen.
  if (pathname === "/terminal") return null;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        onField ? "bg-field text-ink" : "bg-background text-foreground"
      )}
    >
      <div className="band flex h-[var(--nav-h)] items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center gap-3 font-bold tracking-[-0.02em]">
          <span
            className={cn(
              "h-10 w-10 overflow-hidden rounded-full bg-field transition-[width,margin] duration-300",
              onField && "-mr-3 w-0"
            )}
          >
            <Portrait className="ml-[2px] mt-[3px] w-[36px]" />
          </span>
          Raghul S
        </Link>

        <div className="flex items-center gap-2 md:gap-7">
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "py-2 text-[16px] font-semibold decoration-2 underline-offset-[0.35em] hover:underline",
                    isActive && "underline"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center md:hidden"
          >
            {menuOpen ? <XIcon className="h-6 w-6" strokeWidth={2.25} /> : <MenuIcon className="h-6 w-6" strokeWidth={2.25} />}
          </button>
        </div>
      </div>
      {menuOpen && <MobileMenu pathname={pathname} onClose={() => setMenuOpen(false)} />}
    </header>
  );
}
