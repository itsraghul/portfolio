"use client";

import { useRef } from "react";
import Portrait from "@/components/portrait/Portrait";
import { FIELDS, FIELD_CYCLE } from "@/constants/theme";

/** The head behind the name. Clicking it repaints the site's colour field. */
export default function HeroPortrait() {
  const step = useRef(0);

  const repaint = () => {
    step.current = (step.current + 1) % FIELD_CYCLE.length;
    document.documentElement.style.setProperty("--field", FIELDS[FIELD_CYCLE[step.current]]);
  };

  return (
    <div className="hero-head absolute left-1/2 -translate-x-1/2">
      <button
        type="button"
        onClick={repaint}
        aria-label="Portrait of Raghul. Press to change the site colour."
        className="hero-rise group relative block h-full w-full rounded-[40%] focus-visible:outline-none"
      >
        <Portrait
          mouth={false}
          className="h-full w-full transition-transform duration-200 active:scale-[0.98]"
        />
        {/* Keyboard focus rings the star on the head; a ring round the whole head would cut the copy. */}
        <span
          aria-hidden="true"
          className="absolute left-[39.3%] top-[7.2%] hidden aspect-square w-[17%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink group-focus-visible:block"
        />
      </button>
    </div>
  );
}
