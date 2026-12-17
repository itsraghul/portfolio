"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlobeIcon, LayoutGridIcon } from "lucide-react";
import Skills3DWrapper from "@/components/skills/Skills3DWrapper";
import SoundToggle from "@/components/skills/SoundToggle";
import { SKILL_DOMAINS } from "@/constants/about";
import {
  fadeInUp,
  staggerContainer,
  DEFAULT_TRANSITION,
  APPLE_EASE,
} from "@/lib/animations";

export default function SkillsContent() {
  const [mode, setMode] = useState<"architecture" | "orbit">("architecture");

  return (
    <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 pt-16 sm:pt-24 pb-24">
      {/* Header + Segmented Toggle */}
      <motion.div
        className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={DEFAULT_TRANSITION}
      >
        <div>
          <p className="eyebrow mb-3">Technical Capabilities</p>
          <h1 className="display-heading text-4xl sm:text-6xl text-foreground mb-4">
            Skills &amp; Architecture
          </h1>
          <p className="text-[16px] sm:text-[18px] text-muted-foreground max-w-xl leading-relaxed">
            The languages, frameworks, and cloud infrastructure I rely on to ship
            reliable software at scale.
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-full bg-secondary/80 border border-border/70 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setMode("architecture")}
            className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
              mode === "architecture"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {mode === "architecture" && (
              <motion.span
                layoutId="skills-mode-pill"
                transition={{ duration: 0.35, ease: APPLE_EASE }}
                className="absolute inset-0 rounded-full bg-card shadow-sm border border-border/60"
              />
            )}
            <LayoutGridIcon className="relative z-10 w-3.5 h-3.5" />
            <span className="relative z-10">Overview</span>
          </button>

          <button
            type="button"
            onClick={() => setMode("orbit")}
            className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
              mode === "orbit"
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {mode === "orbit" && (
              <motion.span
                layoutId="skills-mode-pill"
                transition={{ duration: 0.35, ease: APPLE_EASE }}
                className="absolute inset-0 rounded-full bg-card shadow-sm border border-border/60"
              />
            )}
            <GlobeIcon className="relative z-10 w-3.5 h-3.5" />
            <span className="relative z-10">3D Orbit</span>
          </button>
        </div>
      </motion.div>

      {mode === "architecture" ? (
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {SKILL_DOMAINS.map((domain, idx) => (
            <motion.section
              key={domain.title}
              variants={fadeInUp}
              transition={DEFAULT_TRANSITION}
              className="apple-card apple-card-hover p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground mb-3">
                  0{idx + 1}
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.025em] text-foreground mb-2">
                  {domain.title}
                </h2>
                <p className="text-[14px] text-muted-foreground mb-7">
                  {domain.subtitle}
                </p>

                <div className="space-y-3">
                  {domain.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-4 p-3.5 rounded-2xl bg-secondary/45 border border-border/50 hover:border-foreground/15 transition-colors"
                    >
                      {item.logo && (
                        <div className="w-10 h-10 rounded-xl bg-background border border-border/60 flex items-center justify-center p-2 shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.logo}
                            alt={item.name}
                            className="w-5 h-5 object-contain"
                            loading="lazy"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-[14px] font-medium text-foreground">
                          {item.name}
                        </p>
                        <p className="text-[12.5px] text-muted-foreground truncate">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>
          ))}
        </motion.div>
      ) : (
        <div className="relative w-full h-[72svh] min-h-[520px] rounded-[28px] overflow-hidden border border-border/70 bg-black">
          <Skills3DWrapper />
          <SoundToggle />
          <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-xl border border-white/15 text-[12px] text-white/75">
            Drag to orbit · Click any skill card to inspect
          </div>
        </div>
      )}
    </div>
  );
}
