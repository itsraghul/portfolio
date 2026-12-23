import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon, RotateCcwIcon } from "lucide-react";

interface StoryControlsProps {
  index: number;
  total: number;
  isPaused: boolean;
  isLast: boolean;
  onPrev: () => void;
  onNext: () => void;
  onTogglePause: () => void;
  onReplay: () => void;
}

const BUTTON = "inline-flex h-12 w-12 items-center justify-center disabled:opacity-30";

export default function StoryControls({
  index,
  total,
  isPaused,
  isLast,
  onPrev,
  onNext,
  onTogglePause,
  onReplay,
}: StoryControlsProps) {
  return (
    <div className="sticky bottom-0 flex items-center justify-between gap-4 bg-inherit pb-2 font-semibold sm:pb-4">
      <p className="tabular-nums">
        {index + 1} of {total}
      </p>
      <div className="-mr-3 flex items-center">
        <button type="button" onClick={onPrev} disabled={index === 0} aria-label="Previous slide" className={BUTTON}>
          <ChevronLeftIcon className="h-7 w-7" strokeWidth={2.25} />
        </button>
        {isLast ? (
          <button type="button" onClick={onReplay} aria-label="Replay the story" className={BUTTON}>
            <RotateCcwIcon className="h-6 w-6" strokeWidth={2.25} />
          </button>
        ) : (
          <button
            type="button"
            onClick={onTogglePause}
            aria-label={isPaused ? "Play" : "Pause"}
            className={BUTTON}
          >
            {isPaused ? <PlayIcon className="h-6 w-6 fill-current" /> : <PauseIcon className="h-6 w-6 fill-current" />}
          </button>
        )}
        <button type="button" onClick={onNext} disabled={isLast} aria-label="Next slide" className={BUTTON}>
          <ChevronRightIcon className="h-7 w-7" strokeWidth={2.25} />
        </button>
      </div>
    </div>
  );
}
