"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  ListIcon,
  RotateCcwIcon,
  SparklesIcon,
} from "lucide-react";
import { useState } from "react";
import type { Experience } from "@/constants/experience";
import {
  WRAPPED_HEADLINE_STATS,
  WRAPPED_TOP_STACK,
} from "@/constants/experience";
import { APPLE_EASE } from "@/lib/animations";

const itemReveal = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: APPLE_EASE },
});

export function IntroSlide({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center text-center max-w-3xl mx-auto px-2">
      <motion.div
        {...itemReveal(0.05)}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.2em] text-white/80 mb-8"
      >
        <SparklesIcon className="w-3.5 h-3.5 text-indigo-300" />
        Career Wrapped · 2021 — Present
      </motion.div>

      <motion.h1
        {...itemReveal(0.14)}
        className="display-heading text-5xl sm:text-7xl lg:text-[82px] text-white text-balance mb-6"
      >
        Three years.
        <span className="block mt-1 bg-gradient-to-r from-indigo-300 via-white to-rose-200 bg-clip-text text-transparent">
          Every chapter counted.
        </span>
      </motion.h1>

      <motion.p
        {...itemReveal(0.24)}
        className="text-[16px] sm:text-[19px] text-white/65 max-w-xl leading-relaxed mb-10 text-balance"
      >
        From cloud internships to enterprise scale at Zoho to founding
        engineering at Velt — here&apos;s the highlight reel of Raghul S.
      </motion.p>

      <motion.div
        {...itemReveal(0.32)}
        className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
      >
        {["Velt", "ZOHO Corporation", "Microsoft Azure"].map((org) => (
          <span
            key={org}
            className="px-4 py-1.5 rounded-full text-[12px] font-medium bg-white/[0.07] border border-white/10 text-white/80"
          >
            {org}
          </span>
        ))}
      </motion.div>

      <motion.button
        {...itemReveal(0.4)}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="group inline-flex items-center gap-2.5 h-12 px-7 rounded-full bg-white text-black text-[14px] font-medium hover:bg-white/90 transition-all shadow-lg shadow-black/30"
      >
        Start the Story
        <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      </motion.button>
    </div>
  );
}

export function ImpactSlide() {
  return (
    <div className="flex flex-col items-center text-center max-w-4xl mx-auto w-full px-2">
      <motion.p
        {...itemReveal(0.05)}
        className="font-mono text-[11px] uppercase tracking-[0.22em] text-emerald-300/90 mb-4"
      >
        IMPACT BY THE NUMBERS
      </motion.p>

      <motion.h2
        {...itemReveal(0.12)}
        className="display-heading text-4xl sm:text-6xl text-white mb-3 text-balance"
      >
        You built systems that scaled.
      </motion.h2>

      <motion.p
        {...itemReveal(0.2)}
        className="text-[15px] sm:text-[17px] text-white/60 max-w-xl mb-10"
      >
        Real engineering outcomes shipped into production across real-time
        platforms, APIs, and internal developer ecosystems.
      </motion.p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
        {WRAPPED_HEADLINE_STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.22 + idx * 0.09,
              ease: APPLE_EASE,
            }}
            className="rounded-3xl bg-white/[0.06] border border-white/12 backdrop-blur-xl p-6 sm:p-7 text-left"
          >
            <p className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-white tabular-nums-clean mb-2">
              {stat.value}
            </p>
            <p className="text-[15px] font-medium text-white/95">{stat.label}</p>
            <p className="text-[13px] text-white/55 mt-0.5">{stat.sublabel}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function RoleSlide({ exp }: { exp: Experience }) {
  const { company, role, date, description, links, logo, wrapped } = exp;

  return (
    <div className="max-w-4xl mx-auto w-full px-2">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Editorial Hero & Metric */}
        <div className="lg:col-span-6 space-y-5">
          <motion.div {...itemReveal(0.05)} className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-center p-2 shrink-0">
              {logo ? (
                <Image
                  src={logo}
                  alt={company}
                  width={26}
                  height={26}
                  className="object-contain"
                />
              ) : (
                <span className="font-semibold text-white text-sm">
                  {company[0]}
                </span>
              )}
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/60">
                {wrapped.eraLabel}
              </p>
              <p className="text-[13px] text-white/80 font-medium">{date}</p>
            </div>
          </motion.div>

          <motion.div {...itemReveal(0.12)}>
            <p className="text-[15px] font-medium text-white/65 mb-1">
              {company}
            </p>
            <h2 className="display-heading text-3xl sm:text-5xl text-white text-balance">
              {role}
            </h2>
          </motion.div>

          <motion.p
            {...itemReveal(0.2)}
            className="text-[15px] sm:text-[17px] text-white/70 leading-relaxed"
          >
            {wrapped.headline}
          </motion.p>

          {/* Hero Wrapped Stat Callout */}
          <motion.div
            {...itemReveal(0.28)}
            className="rounded-3xl bg-white/[0.07] border border-white/15 backdrop-blur-xl p-5 sm:p-6"
          >
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-4xl sm:text-5xl font-semibold tracking-[-0.04em] text-white tabular-nums-clean">
                {wrapped.heroMetric}
              </span>
              {wrapped.secondaryMetric && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/10 text-white/80">
                  {wrapped.secondaryMetric}
                </span>
              )}
            </div>
            <p className="text-[13px] text-white/65 mt-2 leading-relaxed">
              {wrapped.heroMetricLabel}
            </p>
          </motion.div>

          {/* External Links */}
          {links.length > 0 && (
            <motion.div
              {...itemReveal(0.36)}
              className="flex flex-wrap gap-2.5 pt-1"
            >
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[12px] font-medium text-white transition-colors"
                >
                  {link.label}
                  <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-75" />
                </a>
              ))}
            </motion.div>
          )}
        </div>

        {/* Right: Highlights & Tools */}
        <motion.div
          {...itemReveal(0.22)}
          className="lg:col-span-6 rounded-[28px] bg-black/35 border border-white/12 backdrop-blur-2xl p-6 sm:p-7 space-y-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
            Key Highlights
          </p>

          <ul className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
            {description.slice(0, 5).map((item, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.3 + idx * 0.07,
                  ease: APPLE_EASE,
                }}
                className="flex gap-3 text-[13.5px] sm:text-[14px] leading-relaxed text-white/80"
              >
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/60 shrink-0" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
            {wrapped.topTools.map((tool) => (
              <span
                key={tool}
                className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/[0.08] text-white/75"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function TopStackSlide() {
  return (
    <div className="max-w-3xl mx-auto w-full px-2">
      <div className="text-center mb-8 sm:mb-10">
        <motion.p
          {...itemReveal(0.05)}
          className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-300/90 mb-3"
        >
          YOUR ENGINEERING DNA
        </motion.p>
        <motion.h2
          {...itemReveal(0.12)}
          className="display-heading text-4xl sm:text-6xl text-white mb-3"
        >
          Top Stack on Repeat.
        </motion.h2>
        <motion.p
          {...itemReveal(0.18)}
          className="text-[15px] text-white/60"
        >
          Archetype:{" "}
          <span className="text-white font-medium">The Systems Architect</span>
        </motion.p>
      </div>

      <div className="space-y-3.5">
        {WRAPPED_TOP_STACK.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.2 + idx * 0.08,
              ease: APPLE_EASE,
            }}
            className="rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-xl px-5 py-4"
          >
            <div className="flex items-center justify-between gap-4 mb-2.5">
              <div className="flex items-center gap-3.5">
                <span className="font-mono text-[13px] text-white/45">
                  #{item.rank}
                </span>
                <span className="text-[15px] sm:text-[16px] font-medium text-white">
                  {item.name}
                </span>
              </div>
              <span className="hidden sm:inline font-mono text-[11px] text-white/50">
                {item.tag}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${item.share}%` }}
                transition={{
                  duration: 0.9,
                  delay: 0.35 + idx * 0.09,
                  ease: APPLE_EASE,
                }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-white to-rose-300"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

interface SummarySlideProps {
  experiences: Experience[];
  onReplay: () => void;
  onSwitchClassic: () => void;
}

export function SummarySlide({
  experiences,
  onReplay,
  onSwitchClassic,
}: SummarySlideProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="max-w-3xl mx-auto w-full px-2 flex flex-col items-center">
      <motion.p
        {...itemReveal(0.04)}
        className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/60 mb-5"
      >
        CAREER WRAPPED · SUMMARY CARD
      </motion.p>

      {/* Collectible Spotify Wrapped Poster Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: APPLE_EASE }}
        className="relative w-full rounded-[32px] overflow-hidden border border-white/15 bg-black/50 backdrop-blur-2xl p-6 sm:p-9 shadow-2xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-80"
          style={{
            background:
              "radial-gradient(circle at 90% 10%, rgba(99,102,241,0.35), transparent 50%), radial-gradient(circle at 10% 90%, rgba(244,63,94,0.25), transparent 50%)",
          }}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              raghuls.dev · Wrapped
            </p>
            <h2 className="display-heading text-3xl sm:text-4xl text-white mt-1">
              Raghul S
            </h2>
            <p className="text-[14px] text-white/65">
              Founding Software Engineer @ Velt
            </p>
          </div>

          <div className="text-left sm:text-right">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
              Archetype
            </p>
            <p className="text-[15px] font-medium text-white mt-0.5">
              The Systems Architect
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6">
          {/* Chapters */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
              Chapters
            </p>
            {experiences.map((exp, idx) => (
              <div
                key={exp.id}
                className="flex items-baseline justify-between gap-3 text-[13px]"
              >
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <span className="font-mono text-[11px] text-white/40">
                    0{idx + 1}
                  </span>
                  <span className="font-medium text-white truncate">
                    {exp.company}
                  </span>
                </div>
                <span className="text-white/55 text-[12px] shrink-0">
                  {exp.role.split(" — ")[0]}
                </span>
              </div>
            ))}
          </div>

          {/* Top Metrics */}
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
              Standout Metrics
            </p>
            <div className="grid grid-cols-2 gap-3">
              {WRAPPED_HEADLINE_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/[0.06] border border-white/10 p-3"
                >
                  <p className="text-xl font-semibold text-white tabular-nums-clean">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[13px] font-medium hover:bg-white/90 transition-colors"
            >
              {copied ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5" />
                  Link Copied
                </>
              ) : (
                <>
                  <CopyIcon className="w-3.5 h-3.5" />
                  Share Wrapped
                </>
              )}
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onReplay();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[13px] font-medium text-white transition-colors"
            >
              <RotateCcwIcon className="w-3.5 h-3.5" />
              Replay
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSwitchClassic();
            }}
            className="inline-flex items-center gap-1.5 text-[12px] text-white/60 hover:text-white transition-colors"
          >
            <ListIcon className="w-3.5 h-3.5" />
            Read Classic Résumé View
          </button>
        </div>
      </motion.div>
    </div>
  );
}
