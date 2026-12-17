"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, SparklesIcon } from "lucide-react";
import { HOMEPAGE_INFO, SOCIAL_LINKS } from "@/constants";
import { fadeInUp, staggerContainer, DEFAULT_TRANSITION } from "@/lib/animations";

export default function HeroSection() {
  return (
    <section className="relative min-h-[calc(100svh-52px)] flex items-center justify-center overflow-hidden px-5 sm:px-8">
      {/* Subtle Apple-style studio top light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[520px] -z-10 opacity-70 dark:opacity-50"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, hsl(var(--foreground) / 0.08), transparent 72%)",
        }}
      />

      <motion.div
        className="max-w-4xl mx-auto text-center py-24 sm:py-32"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {/* Subtle live status pill */}
        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="mb-8 flex justify-center"
        >
          <a
            href={SOCIAL_LINKS.VELT}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-border/80 bg-card/70 backdrop-blur-md text-[12px] text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>{HOMEPAGE_INFO.ROLE}</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        </motion.div>

        {/* Monumental Apple display heading */}
        <motion.h1
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="display-heading text-5xl sm:text-7xl lg:text-[84px] text-foreground text-balance mb-6"
        >
          {HOMEPAGE_INFO.NAME_INFO}.
          <span className="block mt-1 sm:mt-2 bg-gradient-to-b from-foreground/85 via-foreground/60 to-foreground/35 bg-clip-text text-transparent">
            {HOMEPAGE_INFO.HEADLINE}
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="text-[17px] sm:text-[19px] leading-relaxed text-muted-foreground max-w-2xl mx-auto text-balance mb-10 font-normal"
        >
          {HOMEPAGE_INFO.BASIC_DESC}
        </motion.p>

        {/* Clean pill CTAs */}
        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5"
        >
          <Link
            href={HOMEPAGE_INFO.CTA_PRIMARY.href}
            className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-foreground text-background text-[14px] font-medium tracking-[-0.01em] hover:opacity-90 transition-all shadow-sm w-full sm:w-auto"
          >
            <SparklesIcon className="w-4 h-4 opacity-80" />
            <span>{HOMEPAGE_INFO.CTA_PRIMARY.label}</span>
            <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href={HOMEPAGE_INFO.CTA_SECONDARY.href}
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-border/80 bg-card/60 backdrop-blur-md text-foreground text-[14px] font-medium tracking-[-0.01em] hover:bg-secondary/80 hover:border-foreground/20 transition-all w-full sm:w-auto"
          >
            <span>{HOMEPAGE_INFO.CTA_SECONDARY.label}</span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
