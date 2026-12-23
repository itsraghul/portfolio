import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import ProjectList from "@/components/projects/ProjectList";
import { PROJECTS } from "@/constants/projects";

const FEATURED = PROJECTS.filter((project) => project.featured);

export default function FeaturedWork() {
  return (
    <section id="work" className="pt-20 sm:pt-28">
      <div className="band flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 pb-8 sm:pb-12">
        <h2 className="display text-[clamp(48px,7vw,112px)]">Work</h2>
        <Link
          href="/projects"
          className="ink-link inline-flex items-center gap-1.5 text-[17px] font-semibold"
        >
          All {PROJECTS.length} projects
          <ArrowRightIcon className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
        </Link>
      </div>
      <ProjectList projects={FEATURED} headingLevel="h3" />
    </section>
  );
}
