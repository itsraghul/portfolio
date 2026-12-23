import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "lucide-react";
import type { Experience } from "@/constants/experience";

interface ClassicExperienceViewProps {
  experiences: Experience[];
  /** The story / list switch, owned by the page. */
  toggle: ReactNode;
}

export default function ClassicExperienceView({ experiences, toggle }: ClassicExperienceViewProps) {
  return (
    <div className="band pb-24 pt-12 sm:pb-32 sm:pt-20">
      <h1 className="display text-[clamp(56px,12.5vw,200px)]">Experience</h1>
      <div className="mb-10 mt-8 sm:mb-14 sm:mt-12">{toggle}</div>

      {experiences.map((exp) => (
        <article
          key={exp.id}
          className="grid gap-x-8 gap-y-7 border-t border-border py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
        >
          <div>
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+24px)]">
              <h2 className="title text-[clamp(30px,3.6vw,56px)]">{exp.company}</h2>
              <p className="mt-3 text-[clamp(18px,1.4vw,21px)] font-medium">{exp.role}</p>
              <p className="mt-1 text-muted-foreground">{exp.date}</p>
              {exp.links.length > 0 && (
                <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-semibold">
                  {exp.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ink-link inline-flex items-center gap-1"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="h-[18px] w-[18px]" strokeWidth={2.5} aria-hidden="true" />
                    </a>
                  ))}
                </p>
              )}
            </div>
          </div>
          <div className="max-w-[68ch]">
            <ul className="space-y-4 text-pretty">
              {exp.description.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-7 font-semibold">{exp.wrapped.topTools.join(", ")}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
