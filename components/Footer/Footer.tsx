"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRightIcon } from "lucide-react";
import { SOCIAL_LINKS } from "@/constants";

const FOOTER_NAV = [
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
  { label: "Terminal", href: "/terminal" },
] as const;

const FOOTER_SOCIALS = [
  { label: "LinkedIn", href: SOCIAL_LINKS.LINKEDIN },
  { label: "GitHub", href: SOCIAL_LINKS.GITHUB },
  { label: "Email", href: SOCIAL_LINKS.EMAIL },
] as const;

export default function Footer() {
  const pathname = usePathname();

  if (pathname === "/terminal") return null;

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-[13px] font-medium tracking-[-0.01em] text-foreground">
            Raghul S
          </p>
          <p className="text-[12px] text-muted-foreground">
            Founding Software Engineer @ Velt · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {FOOTER_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[12px] text-muted-foreground hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-5">
          {FOOTER_SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="inline-flex items-center gap-1 text-[12px] text-muted-foreground hover:text-foreground transition-colors"
            >
              {social.label}
              <ArrowUpRightIcon className="w-3 h-3 opacity-60" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
