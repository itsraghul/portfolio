"use client";

import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ListIcon,
  PauseIcon,
  PlayIcon,
  SparklesIcon,
} from "lucide-react";
import type { Experience } from "@/constants/experience";
import WrappedProgressBar from "./WrappedProgressBar";
import {
  IntroSlide,
  ImpactSlide,
  RoleSlide,
  TopStackSlide,
  SummarySlide,
} from "./WrappedSlides";
import ClassicExperienceView from "./ClassicExperienceView";
import { APPLE_EASE } from "@/lib/animations";

const SLIDE_DURATION_MS = 8500;
const TICK_MS = 50;

interface WrappedExperienceProps {
  experiences: Experience[];
}

interface SlideTheme {
  label: string;
  background: string;
}

export default function WrappedExperience({
  experiences,
}: WrappedExperienceProps) {
  const [viewMode, setViewMode] = useState<"wrapped" | "classic">("wrapped");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const touchStartX = useRef<number | null>(null);

  // Build ordered slide list: Intro -> Impact -> Role[0..n-1] -> TopStack -> Summary
  const slideThemes: SlideTheme[] = useMemo(() => {
    const roleThemes: SlideTheme[] = experiences.map((exp) => ({
      label: exp.company,
      background: `radial-gradient(circle at 75% 18%, ${exp.wrapped.glowColor}38, transparent 52%), radial-gradient(circle at 15% 85%, ${exp.wrapped.accentFrom}88, transparent 55%), linear-gradient(160deg, ${exp.wrapped.accentFrom}40 0%, #050507 70%)`,
    }));

    return [
      {
        label: "Career Wrapped",
        background:
          "radial-gradient(circle at 75% 20%, rgba(99, 102, 241, 0.36), transparent 52%), radial-gradient(circle at 20% 80%, rgba(244, 63, 94, 0.24), transparent 50%), linear-gradient(160deg, #0b0b12 0%, #050507 100%)",
      },
      {
        label: "Impact Numbers",
        background:
          "radial-gradient(circle at 25% 20%, rgba(16, 185, 129, 0.28), transparent 50%), radial-gradient(circle at 80% 80%, rgba(56, 189, 248, 0.22), transparent 50%), linear-gradient(160deg, #061311 0%, #050507 100%)",
      },
      ...roleThemes,
      {
        label: "Top Stack",
        background:
          "radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.34), transparent 52%), radial-gradient(circle at 20% 82%, rgba(99, 102, 241, 0.22), transparent 52%), linear-gradient(160deg, #100b1d 0%, #050507 100%)",
      },
      {
        label: "Summary Card",
        background:
          "radial-gradient(circle at 50% 10%, rgba(99, 102, 241, 0.3), transparent 55%), radial-gradient(circle at 85% 85%, rgba(244, 63, 94, 0.24), transparent 52%), linear-gradient(160deg, #0c0c14 0%, #040406 100%)",
      },
    ];
  }, [experiences]);

  const totalSlides = slideThemes.length;
  const isLastSlide = activeIndex === totalSlides - 1;

  // Read optional ?view=classic query param on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "classic" || params.get("view") === "compact") {
      setViewMode("classic");
    }
  }, []);

  const switchMode = useCallback((mode: "wrapped" | "classic") => {
    setViewMode(mode);
    const url = new URL(window.location.href);
    if (mode === "classic") {
      url.searchParams.set("view", "classic");
    } else {
      url.searchParams.delete("view");
    }
    window.history.replaceState({}, "", url.toString());
  }, []);

  const goTo = useCallback(
    (nextIdx: number) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, nextIdx));
      setDirection(clamped >= activeIndex ? 1 : -1);
      setActiveIndex(clamped);
      setProgress(0);
    },
    [activeIndex, totalSlides]
  );

  const goNext = useCallback(() => {
    if (activeIndex < totalSlides - 1) {
      setDirection(1);
      setActiveIndex((prev) => prev + 1);
      setProgress(0);
    }
  }, [activeIndex, totalSlides]);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      setDirection(-1);
      setActiveIndex((prev) => prev - 1);
      setProgress(0);
    }
  }, [activeIndex]);

  const handleReplay = useCallback(() => {
    setDirection(-1);
    setActiveIndex(0);
    setProgress(0);
    setIsPaused(false);
  }, []);

  // Auto-advance timer
  useEffect(() => {
    if (viewMode !== "wrapped" || isPaused || isLastSlide) return;

    const step = (TICK_MS / SLIDE_DURATION_MS) * 100;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setDirection(1);
          setActiveIndex((idx) => Math.min(totalSlides - 1, idx + 1));
          return 0;
        }
        return prev + step;
      });
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [viewMode, isPaused, isLastSlide, totalSlides]);

  // Keyboard navigation
  useEffect(() => {
    if (viewMode !== "wrapped") return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPaused((p) => !p);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, goNext, goPrev]);

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.28) {
      goPrev();
    } else {
      goNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) goNext();
    else goPrev();
  };

  const renderSlide = () => {
    if (activeIndex === 0) return <IntroSlide onNext={goNext} />;
    if (activeIndex === 1) return <ImpactSlide />;
    const roleIndex = activeIndex - 2;
    if (roleIndex >= 0 && roleIndex < experiences.length) {
      return <RoleSlide exp={experiences[roleIndex]} />;
    }
    if (activeIndex === experiences.length + 2) return <TopStackSlide />;
    return (
      <SummarySlide
        experiences={experiences}
        onReplay={handleReplay}
        onSwitchClassic={() => switchMode("classic")}
      />
    );
  };

  return (
    <div className="relative w-full">
      {viewMode === "classic" ? (
        <ClassicExperienceView
          experiences={experiences}
          onSwitchWrapped={() => switchMode("wrapped")}
        />
      ) : (
        <section
          onClick={handleStageClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative min-h-[calc(100svh-52px)] w-full flex flex-col justify-between overflow-hidden bg-[#050507] text-white select-none cursor-pointer"
        >
          {/* Smoothly transitioning atmospheric background per chapter */}
          <AnimatePresence mode="sync">
            <motion.div
              key={activeIndex}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: APPLE_EASE }}
              className="pointer-events-none absolute inset-0"
              style={{ background: slideThemes[activeIndex]?.background }}
            />
          </AnimatePresence>

          {/* Subtle grain / ambient framing */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Top Bar: Stories Progress Bar + Inline Mode Switcher (zero overlap) */}
          <div className="relative z-20 max-w-5xl mx-auto w-full px-5 sm:px-8 pt-4 sm:pt-5 flex items-center gap-4">
            <div className="flex-1 min-w-0">
              <WrappedProgressBar
                total={totalSlides}
                currentIndex={activeIndex}
                progress={isLastSlide ? 100 : progress}
                labels={slideThemes.map((t) => t.label)}
                onSelect={goTo}
              />
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center p-1 rounded-full border border-white/15 bg-black/50 backdrop-blur-2xl shrink-0"
            >
              <button
                type="button"
                onClick={() => switchMode("wrapped")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium bg-white text-black shadow-sm transition-all"
              >
                <SparklesIcon className="w-3 h-3" />
                Wrapped
              </button>
              <button
                type="button"
                onClick={() => switchMode("classic")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium text-white/70 hover:text-white transition-all"
              >
                <ListIcon className="w-3 h-3" />
                Classic
              </button>
            </div>
          </div>

          {/* Main Animated Slide Stage */}
          <div className="relative z-10 flex-1 flex items-center justify-center max-w-5xl mx-auto w-full px-5 sm:px-8 py-4 sm:py-6">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeIndex}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 36 : -36, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: direction > 0 ? -36 : 36, scale: 0.98 }}
                transition={{ duration: 0.45, ease: APPLE_EASE }}
                className="w-full"
              >
                {renderSlide()}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Floating Control Dock */}
          <div className="relative z-20 max-w-5xl mx-auto w-full px-5 sm:px-8 pb-6 sm:pb-8 flex items-center justify-between gap-4">
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(totalSlides).padStart(2, "0")} ·{" "}
              {slideThemes[activeIndex]?.label}
            </span>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto sm:mx-0 inline-flex items-center gap-1.5 p-1.5 rounded-full bg-white/[0.08] border border-white/12 backdrop-blur-2xl"
            >
              <button
                type="button"
                onClick={goPrev}
                disabled={activeIndex === 0}
                aria-label="Previous slide"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ChevronLeftIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (isLastSlide) {
                    handleReplay();
                  } else {
                    setIsPaused((p) => !p);
                  }
                }}
                aria-label={
                  isLastSlide
                    ? "Replay Career Wrapped"
                    : isPaused
                    ? "Resume auto-play"
                    : "Pause auto-play"
                }
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-black hover:bg-white/90 transition-colors"
              >
                {isPaused || isLastSlide ? (
                  <PlayIcon className="w-3.5 h-3.5 fill-current ml-0.5" />
                ) : (
                  <PauseIcon className="w-3.5 h-3.5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={goNext}
                disabled={isLastSlide}
                aria-label="Next slide"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-white/80 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:pointer-events-none transition-colors"
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>

            <span className="hidden sm:inline font-mono text-[11px] text-white/40">
              Tap or use ← → keys
            </span>
          </div>
        </section>
      )}
    </div>
  );
}
