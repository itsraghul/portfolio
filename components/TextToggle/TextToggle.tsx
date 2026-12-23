import { cn } from "@/lib/utils";

interface TextToggleProps<T extends string> {
  /** Names the group for screen readers. */
  label: string;
  options: readonly { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/** A row of plain text buttons where the chosen one is underlined. */
export default function TextToggle<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: TextToggleProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-x-6 gap-y-1", className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={cn(
            "min-h-11 text-[18px] font-semibold decoration-2 underline-offset-[0.35em] transition-opacity",
            value === option.value ? "underline" : "opacity-80 hover:opacity-100"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
