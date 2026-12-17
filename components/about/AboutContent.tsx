"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRightIcon, ArrowUpRightIcon, MailIcon } from "lucide-react";
import {
  ENGINEERING_PRINCIPLES,
  FEATURED_STATS,
  HOMEPAGE_INFO,
  SOCIAL_LINKS,
} from "@/constants";
import {
  fadeInUp,
  staggerContainer,
  DEFAULT_TRANSITION,
  VIEWPORT_ONCE,
} from "@/lib/animations";
import ProfilePortrait from "@/public/images/profile-portrait.png";

export default function AboutContent() {
  return (
    <div className="max-w-5xl mx-auto w-full px-5 sm:px-8 pt-16 sm:pt-24 pb-24 space-y-20">
      {/* Editorial Hero */}
      <motion.section
        className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="md:col-span-5 flex justify-center md:justify-start"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[32px] overflow-hidden border border-border/80 bg-secondary/40 shadow-2xl">
            <Image
              src={ProfilePortrait}
              alt="Raghul S"
              fill
              sizes="(max-width: 768px) 256px, 320px"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.div
          variants={fadeInUp}
          transition={DEFAULT_TRANSITION}
          className="md:col-span-7 space-y-6"
        >
          <div>
            <p className="eyebrow mb-3">About</p>
            <h1 className="display-heading text-4xl sm:text-6xl text-foreground mb-3">
              {HOMEPAGE_INFO.NAME_INFO}
            </h1>
            <p className="text-[16px] font-medium text-muted-foreground">
              {HOMEPAGE_INFO.ROLE}
            </p>
          </div>

          <p className="text-[16px] sm:text-[17px] text-muted-foreground leading-relaxed">
            I&apos;m a software engineer focused on building products where
            thoughtful architecture meets effortless user experience. Today at{" "}
            <span className="text-foreground font-medium">Velt</span>, I lead
            development across our developer console, real-time collaboration
            workflows, and AI automation pipelines.
          </p>

          <p className="text-[15.5px] text-muted-foreground leading-relaxed">
            Previously at{" "}
            <span className="text-foreground font-medium">ZOHO Corporation</span>
            , I worked on enterprise React applications and Java backend APIs for
            Zoho Desk — cutting server load by 80% with Redis caching and
            mentoring internal engineers through a custom onboarding program.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 h-11 px-6 rounded-full bg-foreground text-background text-[13.5px] font-medium hover:opacity-90 transition-opacity"
            >
              Experience Wrapped
              <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>

            <a
              href={SOCIAL_LINKS.EMAIL}
              className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full border border-border/80 bg-card/70 text-[13.5px] font-medium text-foreground hover:bg-secondary/80 transition-colors"
            >
              <MailIcon className="w-3.5 h-3.5" />
              Email
            </a>

            <a
              href={SOCIAL_LINKS.LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 h-11 px-5 rounded-full border border-border/80 bg-card/70 text-[13.5px] font-medium text-foreground hover:bg-secondary/80 transition-colors"
            >
              LinkedIn
              <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-60" />
            </a>

            <a
              href={SOCIAL_LINKS.GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 h-11 px-5 rounded-full border border-border/80 bg-card/70 text-[13.5px] font-medium text-foreground hover:bg-secondary/80 transition-colors"
            >
              GitHub
              <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-60" />
            </a>
          </div>
        </motion.div>
      </motion.section>

      {/* Metrics Row */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={fadeInUp}
        transition={DEFAULT_TRANSITION}
        className="apple-card p-7 sm:p-9"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl sm:text-4xl font-semibold tracking-[-0.04em] text-foreground tabular-nums-clean">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="text-[13.5px] font-medium text-foreground/90 mt-1">
                {stat.label}
              </p>
              <p className="text-[12px] text-muted-foreground mt-0.5">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Engineering Philosophy */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainer}
        className="space-y-8"
      >
        <motion.div variants={fadeInUp} transition={DEFAULT_TRANSITION}>
          <p className="eyebrow mb-3">Philosophy</p>
          <h2 className="display-heading text-3xl sm:text-4xl text-foreground">
            How I approach engineering.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {ENGINEERING_PRINCIPLES.map((principle) => (
            <motion.div
              key={principle.index}
              variants={fadeInUp}
              transition={DEFAULT_TRANSITION}
              className="apple-card p-7 space-y-3"
            >
              <span className="font-mono text-[11px] text-muted-foreground tracking-[0.16em]">
                {principle.index}
              </span>
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                {principle.title}
              </h3>
              <p className="text-[14px] text-muted-foreground leading-relaxed">
                {principle.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
