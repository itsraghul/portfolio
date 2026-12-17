"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS } from "@/constants/projects";
import ProjectCardModern from "@/components/ProjectCard/ProjectCardModern";
import {
  staggerContainer,
  fadeInUp,
  DEFAULT_TRANSITION,
  APPLE_EASE,
} from "@/lib/animations";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "tools", label: "Tools" },
  { id: "game", label: "Game" },
  { id: "blockchain", label: "Blockchain" },
] as const;

export default function ProjectsContent() {
  const [filter, setFilter] = useState<string>("all");

  // PROJECTS is ordered strictly newest -> oldest
  const latestProject = PROJECTS[0];
  const recentFeatured = PROJECTS.slice(1, 3);
  const restProjects =
    filter === "all"
      ? PROJECTS.slice(3)
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="max-w-6xl mx-auto w-full px-5 sm:px-8 pt-16 sm:pt-24 pb-24">
      {/* Editorial Header */}
      <motion.div
        className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={DEFAULT_TRANSITION}
      >
        <div>
          <p className="eyebrow mb-3">Selected Work · Newest First</p>
          <h1 className="display-heading text-4xl sm:text-6xl text-foreground mb-4">
            Projects
          </h1>
          <p className="text-[16px] sm:text-[18px] text-muted-foreground max-w-xl leading-relaxed">
            A chronological showcase of web apps, security CLIs, browser arcades,
            AI workflows, and decentralized products — starting with what I built
            most recently.
          </p>
        </div>

        {/* Apple Segmented Filter */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-nowrap items-center p-1 rounded-full bg-secondary/80 border border-border/70 self-start md:self-auto shrink-0 max-w-full overflow-x-auto"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={`relative px-3.5 sm:px-4 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ duration: 0.35, ease: APPLE_EASE }}
                    className="absolute inset-0 rounded-full bg-card shadow-sm border border-border/60 -z-0"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Latest project spotlight + next two newest when viewing All */}
      {filter === "all" && latestProject && (
        <motion.div
          className="space-y-5 mb-5"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <ProjectCardModern project={latestProject} featuredLayout />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {recentFeatured.map((project) => (
              <ProjectCardModern
                key={project.name}
                project={project}
                featuredLayout
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Remaining projects in newest -> oldest order */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <AnimatePresence mode="popLayout">
          {restProjects.map((project) => (
            <ProjectCardModern key={project.name} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
