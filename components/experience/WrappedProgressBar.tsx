"use client";

interface WrappedProgressBarProps {
  total: number;
  currentIndex: number;
  progress: number; // 0 to 100 for current slide
  labels: string[];
  onSelect: (index: number) => void;
}

export default function WrappedProgressBar({
  total,
  currentIndex,
  progress,
  labels,
  onSelect,
}: WrappedProgressBarProps) {
  return (
    <div
      className="flex items-center gap-1.5 sm:gap-2 w-full"
      role="tablist"
      aria-label="Career Wrapped chapters"
    >
      {Array.from({ length: total }).map((_, idx) => {
        const fillWidth =
          idx < currentIndex ? 100 : idx === currentIndex ? progress : 0;

        return (
          <button
            key={idx}
            type="button"
            role="tab"
            aria-selected={idx === currentIndex}
            aria-label={`Jump to slide ${idx + 1}: ${labels[idx] ?? ""}`}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(idx);
            }}
            className="group relative flex-1 py-2.5 focus:outline-none"
          >
            <div className="h-[3px] w-full rounded-full bg-white/20 overflow-hidden group-hover:bg-white/30 transition-colors">
              <div
                className="h-full rounded-full bg-white transition-[width] duration-75 ease-linear"
                style={{ width: `${fillWidth}%` }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
