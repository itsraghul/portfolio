import Link from "next/link";
import { PlayIcon } from "lucide-react";
import { experience } from "@/constants/experience";
import { FIELDS } from "@/constants/theme";

export default function ExperienceBrief() {
  return (
    <section className="pt-24 sm:pt-36">
      <div className="band">
        <h2 className="display pb-8 text-[clamp(48px,7vw,112px)] sm:pb-12">Experience</h2>
        <ol>
          {experience.map((job) => (
            <li
              key={job.id}
              className="grid gap-x-8 gap-y-3 border-t border-border py-7 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_12rem] lg:py-8"
            >
              <div>
                <h3 className="title text-[clamp(26px,2.8vw,42px)]">{job.company}</h3>
                <p className="mt-2 text-muted-foreground">{job.role}</p>
              </div>
              <p className="max-w-[36ch] text-pretty">
                <strong className="font-bold">{job.wrapped.heroMetric}</strong>{" "}
                {job.wrapped.heroMetricLabel}
              </p>
              <p className="whitespace-nowrap text-muted-foreground md:col-start-2 lg:col-start-auto lg:text-right">
                {job.date}
              </p>
            </li>
          ))}
        </ol>
      </div>

      <Link
        href="/experience"
        className="group band mt-4 flex items-center justify-between gap-6 py-10 text-ink focus-visible:outline-offset-[-8px] sm:py-14"
        style={{ backgroundColor: FIELDS.lilac }}
      >
        <span className="title text-[clamp(32px,5.2vw,80px)] [font-stretch:88%] transition-[font-stretch] duration-500 ease-soft group-hover:[font-stretch:100%]">
          My career as a story
        </span>
        <PlayIcon
          aria-hidden="true"
          className="h-10 w-10 shrink-0 fill-current transition-transform duration-500 ease-soft group-hover:translate-x-1 sm:h-16 sm:w-16"
        />
      </Link>
    </section>
  );
}
