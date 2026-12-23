import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import HeroPortrait from "@/components/landing/HeroPortrait";
import { HOMEPAGE_INFO } from "@/constants";

const LETTERS = Array.from("RAGHUL");

export default function HeroSection() {
  return (
    <section className="hero relative overflow-hidden bg-field text-ink transition-colors duration-500">
      <div className="flex h-full flex-col justify-end">
        {/* Overlaps the head's box on wide screens, so it must not swallow clicks meant for the head. */}
        <div className="hero-copy band pointer-events-none z-10 flex shrink-0 flex-wrap items-end gap-x-10 gap-y-3 pt-2 min-[1200px]:justify-between">
          <p className="max-w-[15em] text-pretty text-[clamp(21px,5.9vw,26px)] font-medium leading-[1.2] tracking-[-0.02em] sm:max-w-[22em] min-[1200px]:max-w-[15em] min-[1200px]:text-[clamp(22px,1.75vw,32px)]">
            {HOMEPAGE_INFO.INTRO}
          </p>
          <nav
            aria-label="Start here"
            className="pointer-events-auto flex flex-wrap gap-x-6 gap-y-2 text-[clamp(15px,4.3vw,17px)] font-semibold min-[1200px]:flex-col min-[1200px]:items-end"
          >
            <a href="#work" className="ink-link inline-flex items-center gap-1.5">
              See the work
              <ArrowDownIcon className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
            </a>
            <Link href="/experience" className="ink-link inline-flex items-center gap-1.5">
              My career as a story
              <ArrowRightIcon className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </nav>
        </div>

        <div className="hero-region relative w-full">
          <HeroPortrait />
        </div>
      </div>

      {/* In front of the head, which comes up from behind it. */}
      <h1 className="hero-name pointer-events-none absolute bottom-[var(--gutter)] left-[var(--gutter)] whitespace-nowrap">
        <span className="sr-only">{HOMEPAGE_INFO.NAME_INFO}</span>
        <span aria-hidden="true">
          {LETTERS.map((letter, i) => (
            <span key={i} className="hero-letter" style={{ "--i": i } as CSSProperties}>
              {letter}
            </span>
          ))}
        </span>
      </h1>
    </section>
  );
}
