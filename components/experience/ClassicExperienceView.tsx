"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRightIcon, ListIcon, SparklesIcon } from "lucide-react";
import type { Experience } from "@/constants/experience";
import { fadeInUp, staggerContainer, DEFAULT_TRANSITION } from "@/lib/animations";

interface ClassicExperienceViewProps {
  experiences: Experience[];
  onSwitchWrapped: () => void;
}

export default function ClassicExperienceView({
  experiences,
  onSwitchWrapped,
}: ClassicExperienceViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-24">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={DEFAULT_TRANSITION}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
      >
        <div>
          <p className="eyebrow mb-3">Career History</p>
          <h1 className="display-heading text-4xl sm:text-6xl text-foreground mb-4">
            Experience
          </h1>
          <p className="text-[16px] sm:text-[18px] text-muted-foreground max-w-2xl">
            3+ years engineering real-time collaboration platforms, enterprise web
            applications, and resilient cloud architectures.
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-full border border-border/80 bg-secondary/80 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={onSwitchWrapped}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <SparklesIcon className="w-3 h-3" />
            Wrapped
          </button>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium bg-card text-foreground shadow-sm border border-border/60">
            <ListIcon className="w-3 h-3" />
            Classic
          </span>
        </div>
      </motion.div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {experiences.map((exp) => (
          <motion.article
            key={exp.id}
            variants={fadeInUp}
            transition={DEFAULT_TRANSITION}
            className="apple-card p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-border/60">
              <div className="flex items-start gap-4">
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center p-2 shrink-0 ${
                    exp.company === "Velt"
                      ? "bg-zinc-950 border border-white/10"
                      : "bg-secondary border border-border/80"
                  }`}
                >
                  {exp.logo ? (
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      width={26}
                      height={26}
                      className="object-contain"
                    />
                  ) : (
                    <span className="font-semibold text-sm text-foreground">
                      {exp.company[0]}
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-foreground">
                    {exp.role}
                  </h2>
                  <p className="text-[14px] text-muted-foreground mt-0.5">
                    {exp.company}
                  </p>
                </div>
              </div>

              <span className="font-mono text-[12px] text-muted-foreground px-3 py-1 rounded-full bg-secondary self-start shrink-0">
                {exp.date}
              </span>
            </div>

            <ul className="mt-6 space-y-3">
              {exp.description.map((bullet, idx) => (
                <li
                  key={idx}
                  className="flex gap-3 text-[14.5px] leading-relaxed text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-foreground/40 shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {exp.wrapped.topTools.map((tool) => (
                  <span
                    key={tool}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-secondary/80 text-muted-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {exp.links.length > 0 && (
                <div className="flex items-center gap-3">
                  {exp.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-foreground hover:opacity-70 transition-opacity"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
