import { WRAPPED_HEADLINE_STATS } from "@/constants/experience";
import Reveal from "./Reveal";

export default function ImpactSlide() {
  return (
    <div>
      <Reveal>
        <h2 className="title text-[clamp(26px,3vw,44px)]">The numbers so far</h2>
      </Reveal>
      <dl className="mt-[clamp(18px,4.5svh,48px)] grid grid-cols-1 gap-x-10 gap-y-6 min-[420px]:grid-cols-2 sm:gap-y-[clamp(14px,4svh,40px)]">
        {WRAPPED_HEADLINE_STATS.map((stat, i) => (
          <Reveal key={stat.label} order={i + 1} className="flex flex-col-reverse justify-end">
            <dt className="mt-2">
              <span className="block text-[clamp(17px,1.5vw,22px)] font-bold">{stat.label}</span>
              <span className="block">{stat.sublabel}</span>
            </dt>
            <dd className="display text-[clamp(60px,min(12vw,17.5svh),208px)] [font-stretch:80%]">{stat.value}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
