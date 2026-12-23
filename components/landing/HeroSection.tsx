import Link from "next/link";
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";
import HeroPortrait from "@/components/landing/HeroPortrait";
import { HOMEPAGE_INFO } from "@/constants";

const LETTERS = Array.from("RAGHUL");

export default function HeroSection() {
  return (
    <section className="hero relative overflow-hidden bg-field text-ink transition-colors duration-500">
      <div className="hero-stage band flex h-full flex-col pb-[var(--gutter)]">
        <div className="pointer-events-none relative z-10 flex flex-wrap items-end gap-x-10 gap-y-4 pt-3 min-[1200px]:flex-1 min-[1200px]:justify-between min-[1200px]:pb-[calc(var(--cap-h)+36px)] min-[1200px]:pt-0">
          <p className="max-w-[24ch] text-pretty text-[clamp(23px,1.75vw,28px)] font-medium leading-[1.2] tracking-[-0.02em] max-[1199px]:max-w-[34ch] min-[1200px]:max-w-[15em]">
            {HOMEPAGE_INFO.INTRO}
          </p>
          <nav
            aria-label="Start here"
            className="pointer-events-auto flex flex-wrap gap-x-7 gap-y-2 text-[17px] font-semibold min-[1200px]:flex-col min-[1200px]:items-end"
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

        {/* The head comes up from behind them. */}
        <div className="pointer-events-none absolute inset-0">
          <HeroPortrait />
          <h1 className="hero-name absolute bottom-[var(--gutter)] left-[var(--gutter)] whitespace-nowrap">
            <span className="sr-only">{HOMEPAGE_INFO.NAME_INFO}</span>
            <span aria-hidden="true">
              {LETTERS.map((letter, i) => (
                <span key={i} className="hero-letter" style={{ "--i": i } as React.CSSProperties}>
                  {letter}
                </span>
              ))}
            </span>
          </h1>
        </div>
      </div>
    </section>
  );
}
