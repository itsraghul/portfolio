"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Portrait from "@/components/portrait/Portrait";
import { SOCIAL_LINKS } from "@/constants";
import { FOOTER_NAV } from "@/constants/navigation";

const EMAIL_ADDRESS = SOCIAL_LINKS.EMAIL.replace("mailto:", "");

export default function Footer() {
  const pathname = usePathname();

  if (pathname === "/terminal") return null;

  return (
    <footer className="band relative overflow-hidden bg-field pt-14 text-ink transition-colors duration-500 sm:pt-20">
      <a href={SOCIAL_LINKS.EMAIL} className="group inline-block">
        <span className="display block text-[clamp(64px,14.5vw,232px)] [font-stretch:88%] transition-[font-stretch] duration-500 ease-soft group-hover:[font-stretch:100%]">
          Say hello
        </span>
        <span className="ink-link mt-6 inline-block text-[clamp(20px,2.2vw,32px)] font-semibold tracking-[-0.02em]">
          {EMAIL_ADDRESS}
        </span>
      </a>

      <div className="mt-16 grid min-h-[210px] content-end gap-y-5 pb-[var(--gutter)] pr-[164px] text-[16px] font-semibold sm:mt-20 sm:min-h-[240px] sm:pr-[38%]">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={SOCIAL_LINKS.LINKEDIN} target="_blank" rel="noopener noreferrer" className="ink-link">
            LinkedIn
          </a>
          <a href={SOCIAL_LINKS.GITHUB} target="_blank" rel="noopener noreferrer" className="ink-link">
            GitHub
          </a>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-[auto_auto] justify-start gap-x-5 gap-y-2 sm:flex sm:flex-wrap sm:gap-x-6">
          {FOOTER_NAV.map((item) => (
            <Link key={item.href} href={item.href} className="decoration-2 underline-offset-[0.3em] hover:underline">
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="font-medium">© {new Date().getFullYear()} Raghul S</p>
      </div>

      {/* Peeks over the bottom edge of the page. */}
      <Portrait className="pointer-events-none absolute -bottom-[9%] right-[var(--gutter)] w-[156px] sm:w-[clamp(180px,30vw,460px)] translate-y-[8%]" />
    </footer>
  );
}
