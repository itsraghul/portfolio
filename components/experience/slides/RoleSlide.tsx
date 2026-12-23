import { ArrowUpRightIcon } from "lucide-react";
import type { Experience } from "@/constants/experience";
import Reveal from "./Reveal";

export default function RoleSlide({ exp }: { exp: Experience }) {
  const { company, role, date, links, wrapped } = exp;

  return (
    <div>
      <Reveal className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <h2 className="title text-[clamp(26px,3vw,44px)]">
          {company}, <span className="font-medium">{role}</span>
        </h2>
        <p className="text-[clamp(17px,1.4vw,20px)] font-medium">{date}</p>
      </Reveal>

      <Reveal order={1}>
        <p className="display mt-[clamp(16px,3.4svh,32px)] text-[clamp(104px,min(26vw,37svh),440px)] !leading-[0.8] [font-stretch:86%]">
          {wrapped.heroMetric}
        </p>
      </Reveal>

      <div className="mt-[clamp(18px,3.6svh,32px)] grid gap-x-10 gap-y-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Reveal order={2}>
          <p className="max-w-[26ch] text-balance text-[clamp(22px,2.3vw,34px)] font-bold leading-[1.15] tracking-[-0.025em]">
            {wrapped.heroMetricLabel}
          </p>
        </Reveal>
        <Reveal order={3} className="space-y-[clamp(6px,1.3svh,12px)] text-[clamp(17px,min(1.5vw,2.5svh),23px)] leading-[1.45]">
          <p>{wrapped.headline}</p>
          {wrapped.secondaryMetric && (
            <p>
              <strong>{wrapped.secondaryMetric}</strong> {wrapped.secondaryMetricLabel}
            </p>
          )}
          <p>{wrapped.topTools.join(", ")}</p>
          {links.length > 0 && (
            <p className="flex flex-wrap gap-x-6 gap-y-2 pt-1 font-bold">
              {links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-link inline-flex items-center gap-1"
                >
                  {link.label}
                  <ArrowUpRightIcon className="h-[18px] w-[18px]" strokeWidth={2.75} aria-hidden="true" />
                </a>
              ))}
            </p>
          )}
        </Reveal>
      </div>
    </div>
  );
}
