import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, TouchEvent } from "react";

const SWIPE_PX = 45;
/** Clicks in this left share of the stage go back; the rest go forward. */
const BACK_ZONE = 0.28;

/** Slide position, pause state and pointer, swipe and keyboard control for a story deck. */
export function useStory(total: number, isActive: boolean, startPaused: boolean) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const last = total - 1;

  useEffect(() => {
    if (startPaused) setIsPaused(true);
  }, [startPaused]);

  const goTo = useCallback((next: number) => setIndex(Math.max(0, Math.min(last, next))), [last]);
  const next = useCallback(() => setIndex((i) => Math.min(last, i + 1)), [last]);
  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const togglePause = useCallback(() => setIsPaused((paused) => !paused), []);
  const replay = useCallback(() => {
    setIndex(0);
    setIsPaused(false);
  }, []);

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
      // Leave Space alone on a focused control, where it has to press that control.
      else if (e.key === " " && !(e.target as Element).closest("a, button")) togglePause();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isActive, next, prev, togglePause]);

  const stageProps = {
    onClick: (e: MouseEvent<HTMLElement>) => {
      if ((e.target as Element).closest("a, button")) return;
      const box = e.currentTarget.getBoundingClientRect();
      if ((e.clientX - box.left) / box.width < BACK_ZONE) prev();
      else next();
    },
    onTouchStart: (e: TouchEvent) => {
      touchX.current = e.touches[0]?.clientX ?? null;
    },
    onTouchEnd: (e: TouchEvent) => {
      if (touchX.current === null) return;
      const delta = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
      touchX.current = null;
      if (Math.abs(delta) >= SWIPE_PX) (delta < 0 ? next : prev)();
    },
  };

  return { index, isPaused, isLast: index === last, goTo, next, prev, togglePause, replay, stageProps };
}
