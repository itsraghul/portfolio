"use client";

import { useState } from "react";
import ProjectRow from "@/components/projects/ProjectRow";
import type { Project } from "@/types";

interface ProjectListProps {
  projects: Project[];
  headingLevel?: "h2" | "h3";
}

/** Full-bleed accordion of projects. One row is open at a time, starting with the first. */
export default function ProjectList({ projects, headingLevel = "h2" }: ProjectListProps) {
  const [openName, setOpenName] = useState<string | null>(projects[0]?.name ?? null);

  return (
    <ul className="border-b border-border">
      {projects.map((project) => (
        <ProjectRow
          key={project.name}
          project={project}
          headingLevel={headingLevel}
          isOpen={openName === project.name}
          onToggle={() => setOpenName((name) => (name === project.name ? null : project.name))}
        />
      ))}
    </ul>
  );
}
