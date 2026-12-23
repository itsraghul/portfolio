import { useState } from "react";
import Portrait from "@/components/portrait/Portrait";
import type { Experience } from "@/constants/experience";
import { WRAPPED_HEADLINE_STATS } from "@/constants/experience";
import Reveal from "./Reveal";

interface SummarySlideProps {
  experiences: Experience[];
  onReadList: () => void;
}

export default function SummarySlide({ experiences, onReadList }: SummarySlideProps) {
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="grid items-center gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
      <Reveal className="max-lg:hidden">
        <Portrait confetti className="w-[min(100%,58svh)]" />
      </Reveal>
      <div>
        <Reveal order={1}>
          <h2 className="display text-[clamp(52px,min(8vw,13svh),144px)]">Raghul S</h2>
          <p className="mt-3 text-[clamp(18px,1.5vw,22px)] font-medium">The Systems Architect</p>
        </Reveal>
        <Reveal order={2}>
          <dl className="mt-[clamp(12px,3svh,28px)] grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
            {WRAPPED_HEADLINE_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="text-[15px] leading-snug">{stat.label}</dt>
                <dd className="title text-[clamp(28px,2.7vw,42px)] [font-stretch:85%]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal order={3}>
          <ol className="mt-[clamp(12px,3svh,28px)]">
            {experiences.map((exp) => (
              <li key={exp.id} className="flex flex-wrap justify-between gap-x-6 border-t-2 border-ink py-[clamp(5px,1.2svh,10px)]">
                <span className="font-bold">{exp.company}</span>
                <span>{exp.role.split(" — ")[0]}</span>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal order={4} className="mt-[clamp(6px,2.2svh,24px)] flex flex-wrap gap-x-8 gap-y-1 text-[18px] font-bold">
          <button type="button" onClick={copyLink} className="ink-link min-h-11">
            <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
          </button>
          <button type="button" onClick={onReadList} className="ink-link min-h-11">
            Read the full list
          </button>
        </Reveal>
      </div>
    </div>
  );
}
