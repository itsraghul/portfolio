"use client";

import { motion } from "framer-motion";
import { ArrowUpRightIcon, Code2Icon } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { fadeInUp, DEFAULT_TRANSITION } from "@/lib/animations";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectCardModernProps {
  project: Project;
  featuredLayout?: boolean;
  className?: string;
}

export default function ProjectCardModern({
  project,
  featuredLayout = false,
  className = "",
}: ProjectCardModernProps) {
  const {
    name,
    stack,
    description,
    githubLink,
    websiteLink,
    category,
    techDescriptions,
  } = project;

  const [title, subtitle] = name.split(" — ");
  const techPills = stack
    .split("|")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <motion.article
      layout
      variants={fadeInUp}
      transition={DEFAULT_TRANSITION}
      className={cn(
        "group apple-card apple-card-hover flex flex-col justify-between p-6 sm:p-8",
        featuredLayout && "min-h-[290px]",
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {category ?? "web"}
          </span>
          {project.latest ? (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-foreground text-background">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Latest
            </span>
          ) : featuredLayout ? (
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-secondary text-foreground/80">
              Featured
            </span>
          ) : null}
        </div>

        <h3
          className={cn(
            "font-semibold tracking-[-0.025em] text-foreground leading-snug mb-1",
            featuredLayout ? "text-2xl sm:text-[26px]" : "text-xl"
          )}
        >
          {title}
        </h3>

        {subtitle && (
          <p className="text-[13.5px] text-muted-foreground mb-4">{subtitle}</p>
        )}

        <p className="text-[14px] text-muted-foreground leading-relaxed mb-6">
          {description}
        </p>
      </div>

      <div className="pt-5 border-t border-border/60 flex flex-col gap-4">
        <TooltipProvider delayDuration={180}>
          <div className="flex flex-wrap gap-1.5">
            {techPills.map((tech) => {
              const desc = techDescriptions?.[tech];
              const pill = (
                <span
                  key={tech}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {tech}
                </span>
              );

              if (!desc) return pill;
              return (
                <Tooltip key={tech}>
                  <TooltipTrigger asChild>{pill}</TooltipTrigger>
                  <TooltipContent side="top" className="text-[12px]">
                    <span className="font-medium">{tech}</span> — {desc}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </div>
        </TooltipProvider>

        <div className="flex items-center gap-4">
          {websiteLink && (
            <a
              href={websiteLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-foreground hover:opacity-70 transition-opacity"
            >
              Visit Live
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              <Code2Icon className="w-3.5 h-3.5" />
              Source
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
