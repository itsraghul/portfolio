import { useState } from "react";
import Portrait from "@/components/portrait/Portrait";
import { WRAPPED_HEADLINE_STATS } from "@/constants/experience";
import Reveal from "./Reveal";

interface SummarySlideProps {
  onReadList: () => void;
}

export default function SummarySlide({ onReadList }: SummarySlideProps) {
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
          <dl className="mt-[clamp(14px,4svh,40px)] grid grid-cols-2 gap-x-8 gap-y-[clamp(12px,3svh,28px)]">
            {WRAPPED_HEADLINE_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 font-semibold">{stat.label}</dt>
                <dd className="display text-[clamp(44px,min(6.4vw,11svh),112px)] [font-stretch:80%]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal order={3} className="mt-[clamp(6px,2.2svh,24px)] flex flex-wrap gap-x-8 gap-y-1 text-[18px] font-bold">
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
