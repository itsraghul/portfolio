import { ArrowRightIcon } from "lucide-react";
import Portrait from "@/components/portrait/Portrait";
import Reveal from "./Reveal";

export default function IntroSlide({ onNext }: { onNext: () => void }) {
  return (
    <div className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div>
        <Reveal>
          <h1 className="display text-[clamp(52px,min(9vw,14.5svh),168px)]">
            Three years. Every chapter counted.
          </h1>
        </Reveal>
        <Reveal order={1}>
          <p className="mt-[clamp(14px,3svh,28px)] max-w-[44ch] text-pretty text-[clamp(18px,1.5vw,22px)] font-medium leading-[1.4]">
            From a cloud internship, to enterprise scale at Zoho, to founding engineer at Velt.
          </p>
        </Reveal>
        <Reveal order={2}>
          <button
            type="button"
            onClick={onNext}
            className="ink-link mt-[clamp(8px,2.6svh,28px)] inline-flex min-h-11 items-center gap-2 text-[22px] font-bold tracking-[-0.02em]"
          >
            Start
            <ArrowRightIcon className="h-6 w-6" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </Reveal>
      </div>
      <Reveal order={2}>
        <Portrait confetti className="ml-auto w-[min(62vw,34svh)] lg:mx-auto lg:w-[min(100%,62svh)]" />
      </Reveal>
    </div>
  );
}
