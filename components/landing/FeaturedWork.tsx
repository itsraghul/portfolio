"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, Code2Icon } from "lucide-react";
import { PROJECTS } from "@/constants/projects";
import {
  fadeInUp,
  staggerContainer,
  DEFAULT_TRANSITION,
  VIEWPORT_ONCE,
} from "@/lib/animations";

const SELECTED_PROJECTS = PROJECTS.slice(0, 4);

export default function FeaturedWork() {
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
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12"
      >
        <div>
          <p className="eyebrow mb-3">Selected Work</p>
          <h2 className="display-heading text-3xl sm:text-5xl text-foreground">
            Products built &amp; shipped.
          </h2>
        </div>

        <Link
          href="/projects"
          className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          View all {PROJECTS.length} projects
          <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SELECTED_PROJECTS.map((project, idx) => {
          const [title, subtitle] = project.name.split(" — ");
          const techPills = project.stack
            .split("|")
            .map((t) => t.trim())
            .filter(Boolean);

          return (
            <motion.article
              key={project.name}
              variants={fadeInUp}
              transition={DEFAULT_TRANSITION}
              className="group apple-card apple-card-hover p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.16em]">
                    0{idx + 1} · {project.category ?? "web"}
                  </span>
                  {project.latest ? (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-foreground text-background">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Latest
                    </span>
                  ) : project.featured ? (
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-secondary text-foreground/80">
                      Featured
                    </span>
                  ) : null}
                </div>

                <h3 className="text-2xl font-semibold tracking-[-0.025em] text-foreground mb-1">
                  {title}
                </h3>
                {subtitle && (
                  <p className="text-[14px] text-muted-foreground mb-4">
                    {subtitle}
                  </p>
                )}

                <p className="text-[14px] text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="pt-5 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {techPills.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-secondary/80 text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Code2Icon className="w-3.5 h-3.5" />
                      Code
                    </a>
                  )}
                  {project.websiteLink && (
                    <a
                      href={project.websiteLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-foreground hover:opacity-75 transition-opacity"
                    >
                      Live
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.section>
  );
}
