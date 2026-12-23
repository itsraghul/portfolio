import { WRAPPED_TOP_STACK } from "@/constants/experience";
import Reveal from "./Reveal";

/** Type size steps down with rank, so the list reads as a chart. */
const SIZES = [
  "text-[clamp(34px,min(6.9vw,10.5svh),120px)]",
  "text-[clamp(30px,min(5.7vw,9svh),98px)]",
  "text-[clamp(26px,min(4.6vw,7.4svh),80px)]",
  "text-[clamp(23px,min(3.6vw,6svh),62px)]",
  "text-[clamp(20px,min(2.8vw,5svh),48px)]",
] as const;

export default function StackSlide() {
  return (
    <div>
      <Reveal>
        <h2 className="title text-[clamp(26px,3vw,44px)]">Top stack, on repeat</h2>
      </Reveal>
      <ol className="mt-[clamp(14px,3.6svh,40px)]">
        {WRAPPED_TOP_STACK.map((item, i) => (
          <li key={item.rank}>
            <Reveal
              order={i + 1}
              className="flex flex-wrap items-baseline justify-between gap-x-6 border-t-2 border-ink py-[clamp(6px,1.3svh,12px)]"
            >
              <span className={`title [font-stretch:88%] ${SIZES[i]}`}>{item.name}</span>
              <span className="font-medium">{item.tag}</span>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
