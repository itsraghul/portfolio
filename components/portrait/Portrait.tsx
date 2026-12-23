"use client";

import { useId } from "react";
import {
  PORTRAIT_CONFETTI_FILL,
  PORTRAIT_CONFETTI_INK,
  PORTRAIT_FACE,
  PORTRAIT_HALFTONE,
  PORTRAIT_INK,
  PORTRAIT_MOUTH,
} from "@/constants/portrait";
import { useGaze } from "@/hooks/use-gaze";
import { cn } from "@/lib/utils";

const INK = "#0b0b0b";

/** Lid line and resting pupil position of each eye, on the portrait's 1600 grid. */
const EYES = [
  { lid: "M638 885l76 2", x: 676, y: 886 },
  { lid: "M836 884l70-2", x: 869, y: 883 },
] as const;

interface PortraitProps {
  className?: string;
  /** Adds the loose ribbons and sparkle around the head. */
  confetti?: boolean;
  /** Set false when something covers the lower face and half a mouth would show. */
  mouth?: boolean;
}

/** The ink portrait. Decorative by default: wrap it in a labelled element if it means something. */
export default function Portrait({ className, confetti = false, mouth = true }: PortraitProps) {
  const ref = useGaze<SVGSVGElement>();
  const clipId = useId();

  return (
    <svg
      ref={ref}
      viewBox={confetti ? "205 262 1130 1078" : "270 262 1064 1024"}
      aria-hidden="true"
      className={cn("block", className)}
    >
      <g fill="#fff" fillRule="evenodd">
        <path d={PORTRAIT_FACE} />
        {confetti && <path d={PORTRAIT_CONFETTI_FILL} />}
      </g>
      <g fill={INK} fillRule="evenodd">
        <path d={PORTRAIT_INK} />
        <path d={PORTRAIT_HALFTONE} />
        {mouth && <path d={PORTRAIT_MOUTH} />}
        {confetti && <path d={PORTRAIT_CONFETTI_INK} />}
      </g>
      {EYES.map((eye, i) => (
        <g key={eye.x} className="portrait-lid">
          <clipPath id={`${clipId}-${i}`}>
            <rect x={eye.x - 60} y={eye.y} width={120} height={60} />
          </clipPath>
          <g clipPath={`url(#${clipId}-${i})`}>
            <g className="portrait-blink">
              <circle className="portrait-pupil" cx={eye.x} cy={eye.y + 8} r={23} fill={INK} />
            </g>
          </g>
          <path d={eye.lid} stroke={INK} strokeWidth={17} strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
}
