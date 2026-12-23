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
        className="hero-rise pointer-events-auto block h-full w-full rounded-[40%] focus-visible:outline-offset-[-12px]"
      >
        <Portrait
          mouth={false}
          className="h-full w-full transition-transform duration-200 active:scale-[0.98]"
        />
      </button>
    </div>
  );
}
