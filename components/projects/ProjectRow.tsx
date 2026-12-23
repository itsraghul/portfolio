import { useId } from "react";
import { ArrowUpRightIcon, PlusIcon } from "lucide-react";
import ProjectGlyph from "@/components/projects/ProjectGlyph";
import { FIELDS } from "@/constants/theme";
import { cn, splitProjectName } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectRowProps {
  project: Project;
  headingLevel: "h2" | "h3";
  isOpen: boolean;
  onToggle: () => void;
}

export default function ProjectRow({ project, headingLevel: Heading, isOpen, onToggle }: ProjectRowProps) {
  const panelId = useId();
  const { title, tagline } = splitProjectName(project.name);
  const tech = project.stack.split(" | ");
  const links = [
    { label: "Visit site", href: project.websiteLink },
    { label: "Source", href: project.githubLink },
  ].filter((link) => link.href);

  return (
    <li
      data-open={isOpen}
      className={cn(
        "flood-row group relative border-t border-border transition-colors duration-200 hover:text-ink",
        isOpen && "text-ink"
      )}
    >
      <span
        aria-hidden="true"
        className="flood absolute inset-x-0 -top-px bottom-0"
        style={{ backgroundColor: FIELDS[project.field] }}
      />

      <Heading className="relative">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="band grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-8 py-5 text-left focus-visible:outline-offset-[-6px] sm:py-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_12rem]"
        >
          <span className="title text-[clamp(32px,5.2vw,80px)] [font-stretch:88%] transition-[font-stretch] duration-500 ease-soft group-hover:[font-stretch:100%] group-data-[open=true]:[font-stretch:100%]">
            {title}
          </span>
          <span className="order-3 col-span-2 mt-2 text-[17px] leading-snug opacity-80 lg:order-none lg:col-span-1 lg:mt-0">
            {tagline}
          </span>
          <PlusIcon
            aria-hidden="true"
            strokeWidth={2.25}
            className={cn(
              "h-7 w-7 shrink-0 justify-self-end transition-transform duration-500 ease-soft sm:h-9 sm:w-9",
              isOpen && "rotate-45"
            )}
          />
        </button>
      </Heading>

      <div id={panelId} className="fold relative">
        <div className="min-h-0 overflow-hidden">
          <div className="band grid gap-x-8 gap-y-8 pb-10 pt-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_12rem] lg:pb-16">
            <div>
              <p className="max-w-[58ch] text-pretty text-[clamp(18px,1.5vw,22px)] font-medium leading-[1.42]">
                {project.description}
              </p>
              <dl className="mt-8 grid max-w-[62ch] gap-x-8 gap-y-4 text-[15px] leading-snug sm:grid-cols-2">
                {tech.map((name) => (
                  <div key={name}>
                    <dt className="font-bold">{name}</dt>
                    <dd>{project.techDescriptions?.[name]}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 text-[20px] font-bold tracking-[-0.02em]">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ink-link inline-flex items-center gap-1"
                  >
                    {link.label}
                    <span className="sr-only">: {title} (opens in a new tab)</span>
                    <ArrowUpRightIcon className="h-5 w-5" strokeWidth={2.75} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
            <ProjectGlyph
              name={project.glyph}
              className="-order-1 w-[min(46vw,190px)] self-center justify-self-start lg:order-none lg:w-[min(24vw,360px)] lg:col-span-2 lg:justify-self-center"
            />
          </div>
        </div>
      </div>
    </li>
  );
}
