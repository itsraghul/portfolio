"use client";

import { motion } from "framer-motion";
import { ArrowUpRightIcon, MailIcon } from "lucide-react";
import { SOCIAL_LINKS } from "@/constants";
import { fadeInUp, DEFAULT_TRANSITION, VIEWPORT_ONCE } from "@/lib/animations";

export default function ContactCTA() {
  return (
    <motion.section
      className="max-w-4xl mx-auto px-5 sm:px-8 py-24 sm:py-32 text-center"
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={fadeInUp}
      transition={DEFAULT_TRANSITION}
    >
      <p className="eyebrow mb-4">Get in Touch</p>
      <h2 className="display-heading text-4xl sm:text-6xl text-foreground text-balance mb-5">
        Let&apos;s build something remarkable.
      </h2>
      <p className="text-[16px] sm:text-[18px] text-muted-foreground max-w-xl mx-auto mb-10 text-balance">
        Always open to discussing product engineering, distributed systems, AI
        workflows, or ambitious new ideas.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href={SOCIAL_LINKS.EMAIL}
          className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-foreground text-background text-[14px] font-medium hover:opacity-90 transition-opacity"
        >
          <MailIcon className="w-4 h-4" />
          Say Hello
        </a>
        <a
          href={SOCIAL_LINKS.LINKEDIN}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 h-11 px-6 rounded-full border border-border/80 bg-card/70 text-[14px] font-medium text-foreground hover:bg-secondary/80 transition-colors"
        >
          LinkedIn
          <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-60" />
        </a>
        <a
          href={SOCIAL_LINKS.GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 h-11 px-6 rounded-full border border-border/80 bg-card/70 text-[14px] font-medium text-foreground hover:bg-secondary/80 transition-colors"
        >
          GitHub
          <ArrowUpRightIcon className="w-3.5 h-3.5 opacity-60" />
        </a>
      </div>
    </motion.section>
  );
}
