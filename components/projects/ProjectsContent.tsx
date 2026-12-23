"use client";

import { useState } from "react";
import ProjectList from "@/components/projects/ProjectList";
import TextToggle from "@/components/TextToggle/TextToggle";
import { PROJECTS } from "@/constants/projects";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Web", value: "web" },
  { label: "Tools", value: "tools" },
  { label: "Games", value: "game" },
  { label: "Blockchain", value: "blockchain" },
] as const;

type FilterValue = (typeof FILTERS)[number]["value"];

export default function ProjectsContent() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const visible = PROJECTS.filter((project) => filter === "all" || project.category === filter);

  return (
    <div className="pb-24 pt-12 sm:pb-32 sm:pt-20">
      <div className="band pb-10 sm:pb-14">
        <h1 className="display text-[clamp(60px,12.5vw,200px)]">Projects</h1>
        <TextToggle
          label="Filter projects"
          options={FILTERS}
          value={filter}
          onChange={setFilter}
          className="mt-8 sm:mt-12"
        />
      </div>
      <ProjectList key={filter} projects={visible} />
    </div>
  );
}
