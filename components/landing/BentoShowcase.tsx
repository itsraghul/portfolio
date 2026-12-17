"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, PlayIcon } from "lucide-react";
import { CURRENTLY_BUILDING, FEATURED_STATS } from "@/constants";
import {
  fadeInUp,
  staggerContainer,
  DEFAULT_TRANSITION,
  VIEWPORT_ONCE,
} from "@/lib/animations";

const CORE_STACK = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Firebase",
  "Google Cloud",
  "Redis",
  "BigQuery",
  "Java",
  "Playwright",
] as const;

export default function BentoShowcase() {
  return (
    <motion.section
      className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
    >
      <motion.div
        variants={fadeInUp}
        transition={DEFAULT_TRANSITION}
        className="mb-10 sm:mb-12"
      >
        <p className="eyebrow mb-3">At a Glance</p>
        <h2 className="display-heading text-3xl sm:text-5xl text-foreground max-w-2xl text-balance">
          Crafted for scale, designed with restraint.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Card 1: Career Wrapped Spotlight */}
        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="lg:col-span-7"
        >
          <Link
            href="/experience"
            className="group relative flex flex-col justify-between min-h-[340px] rounded-[28px] overflow-hidden p-7 sm:p-9 bg-[#0a0a0e] text-white border border-white/10 hover:border-white/25 transition-all duration-500 shadow-xl"
          >
            {/* Atmospheric Spotify-Wrapped-inspired obsidian gradient */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-90 group-hover:opacity-100 transition-opacity duration-700"
              style={{
                background:
                  "radial-gradient(circle at 82% 18%, rgba(99, 102, 241, 0.42), transparent 52%), radial-gradient(circle at 18% 88%, rgba(244, 63, 94, 0.28), transparent 48%), linear-gradient(145deg, #0d0d14 0%, #050507 100%)",
              }}
            />

            {/* Mini story progress bars */}
            <div className="relative z-10 flex items-center gap-1.5 mb-8">
              {[1, 2, 3, 4, 5, 6].map((bar) => (
                <div
                  key={bar}
                  className="h-[3px] flex-1 rounded-full bg-white/20 overflow-hidden"
                >
                  <div
                    className="h-full rounded-full bg-white"
                    style={{
                      width: bar === 1 ? "100%" : bar === 2 ? "65%" : "0%",
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="relative z-10 my-auto">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 mb-3">
                Experience · Wrapped Edition
              </p>
              <h3 className="display-heading text-3xl sm:text-4xl text-white mb-3 max-w-md">
                Four chapters. One interactive story.
              </h3>
              <p className="text-[15px] text-white/65 max-w-md leading-relaxed">
                Step through my journey across Velt, Zoho, and Microsoft —
                metrics, architecture milestones, and top stack, Spotify Wrapped style.
              </p>
            </div>

            <div className="relative z-10 mt-8 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-[13px] font-medium group-hover:scale-[1.02] transition-transform">
                <PlayIcon className="w-3.5 h-3.5 fill-current" />
                Launch Career Wrapped
              </span>
              <span className="font-mono text-[11px] text-white/50">
                2021 — PRESENT
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Card 2: Currently Building at Velt */}
        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="lg:col-span-5"
        >
          <div className="apple-card apple-card-hover h-full min-h-[340px] p-7 sm:p-9 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-zinc-950 border border-white/10 flex items-center justify-center p-2 shadow-sm">
                  <Image
                    src="/images/logos/velt.svg"
                    alt="Velt"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-[14px] font-medium text-foreground">Velt</p>
                  <p className="text-[12px] text-muted-foreground">
                    Founding Engineer
                  </p>
                </div>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground px-2.5 py-1 rounded-full bg-secondary">
                NOW
              </span>
            </div>

            <div className="my-6">
              <p className="eyebrow mb-2.5">Current Focus</p>
              <h3 className="text-2xl font-semibold tracking-[-0.025em] leading-snug text-foreground mb-3">
                {CURRENTLY_BUILDING.text}
              </h3>
              <p className="text-[14px] text-muted-foreground leading-relaxed">
                Architecting multi-tenant real-time workflows, two-way sync engines,
                and AI processing nodes across Firebase, Cloud Run, and BigQuery.
              </p>
            </div>

            <a
              href={CURRENTLY_BUILDING.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:opacity-75 transition-opacity"
            >
              Visit velt.dev
              <ArrowUpRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Card 3: Impact Metrics */}
        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="lg:col-span-5"
        >
          <div className="apple-card apple-card-hover h-full p-7 sm:p-9 flex flex-col justify-between">
            <p className="eyebrow mb-6">Measured Impact</p>

            <div className="grid grid-cols-2 gap-6">
              {FEATURED_STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-foreground tabular-nums-clean">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="text-[13px] font-medium text-foreground/90">
                    {stat.label}
                  </p>
                  <p className="text-[12px] text-muted-foreground leading-snug">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Card 4: Technical Stack & Craft */}
        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="lg:col-span-7"
        >
          <div className="apple-card apple-card-hover h-full p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="eyebrow mb-3">Toolkit</p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-foreground mb-3">
                Full-stack precision, from pixel to cloud pipeline.
              </h3>
              <p className="text-[14px] text-muted-foreground leading-relaxed max-w-xl mb-6">
                Type-safe React interfaces backed by resilient distributed services,
                caching layers, and automated verification.
              </p>

              <div className="flex flex-wrap gap-2">
                {CORE_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-full text-[12px] font-medium bg-secondary/80 text-foreground/90 border border-border/60"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-border/60 flex items-center justify-between">
              <Link
                href="/skills"
                className="group inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:opacity-75 transition-opacity"
              >
                Explore full stack &amp; 3D orbit
                <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/about"
                className="text-[13px] text-muted-foreground hover:text-foreground transition-colors"
              >
                About me
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
