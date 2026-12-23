import { cn } from "@/lib/utils";

const SLIDE_SECONDS = 8.5;

interface WrappedProgressBarProps {
  labels: string[];
  currentIndex: number;
  isPaused: boolean;
  isLast: boolean;
  onSelect: (index: number) => void;
  /** Called when the current slide's time runs out. */
  onElapsed: () => void;
}

/** Story segments. The current one's fill animation is also the slide timer. */
export default function WrappedProgressBar({
  labels,
  currentIndex,
  isPaused,
  isLast,
  onSelect,
  onElapsed,
}: WrappedProgressBarProps) {
  return (
    <div className="flex w-full items-center gap-1.5" role="group" aria-label="Story slides">
      {labels.map((label, i) => (
        <button
          key={`${label}-${i}`}
          type="button"
          onClick={() => onSelect(i)}
          aria-current={i === currentIndex}
          aria-label={`Slide ${i + 1}: ${label}`}
          className="group flex h-11 flex-1 items-center"
        >
          <span className="block h-1 w-full overflow-hidden bg-ink/25 transition-[height] group-hover:h-2">
            <span
              key={i === currentIndex ? "current" : "idle"}
              onAnimationEnd={onElapsed}
              className={cn("block h-full origin-left bg-ink", i > currentIndex && "scale-x-0")}
              style={
                i === currentIndex && !isLast
                  ? {
                      animation: `story-progress ${SLIDE_SECONDS}s linear both`,
                      animationPlayState: isPaused ? "paused" : "running",
                    }
                  : undefined
              }
            />
          </span>
        </button>
      ))}
    </div>
  );
}
