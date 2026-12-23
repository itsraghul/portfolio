"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ClassicExperienceView from "@/components/experience/ClassicExperienceView";
import StoryControls from "@/components/experience/StoryControls";
import WrappedProgressBar from "@/components/experience/WrappedProgressBar";
import ImpactSlide from "@/components/experience/slides/ImpactSlide";
import IntroSlide from "@/components/experience/slides/IntroSlide";
import RoleSlide from "@/components/experience/slides/RoleSlide";
import StackSlide from "@/components/experience/slides/StackSlide";
import SummarySlide from "@/components/experience/slides/SummarySlide";
import TextToggle from "@/components/TextToggle/TextToggle";
import type { Experience } from "@/constants/experience";
import { FIELDS } from "@/constants/theme";
import { useStory } from "@/hooks/use-story";

const VIEWS = [
  { label: "Story", value: "wrapped" },
  { label: "List", value: "classic" },
] as const;

type ViewMode = (typeof VIEWS)[number]["value"];

interface Slide {
  label: string;
  background: string;
  content: ReactNode;
}

export default function WrappedExperience({ experiences }: { experiences: Experience[] }) {
  const [viewMode, setViewMode] = useState<ViewMode>("wrapped");
  const isStory = viewMode === "wrapped";
  // Intro, numbers, one slide per role, stack, summary.
  const story = useStory(experiences.length + 4, isStory, useReducedMotion() ?? false);
  const { next } = story;

  // ?view=classic opens the list directly.
  useEffect(() => {
    const view = new URLSearchParams(window.location.search).get("view");
    if (view === "classic" || view === "compact") setViewMode("classic");
  }, []);

  const switchMode = useCallback((mode: ViewMode) => {
    setViewMode(mode);
    const url = new URL(window.location.href);
    if (mode === "classic") url.searchParams.set("view", "classic");
    else url.searchParams.delete("view");
    window.history.replaceState({}, "", url.toString());
  }, []);

  const slides: Slide[] = useMemo(
    () => [
      { label: "Intro", background: "var(--field)", content: <IntroSlide onNext={next} /> },
      { label: "Numbers", background: FIELDS.marigold, content: <ImpactSlide /> },
      ...experiences.map((exp) => ({
        label: `${exp.company}, ${exp.role}`,
        background: FIELDS[exp.field],
        content: <RoleSlide exp={exp} />,
      })),
      { label: "Top stack", background: FIELDS.marigold, content: <StackSlide /> },
      {
        label: "Summary",
        background: "var(--field)",
        content: <SummarySlide onReadList={() => switchMode("classic")} />,
      },
    ],
    [experiences, next, switchMode]
  );

  const toggle = <TextToggle label="View" options={VIEWS} value={viewMode} onChange={switchMode} />;

  if (!isStory) return <ClassicExperienceView experiences={experiences} toggle={toggle} />;

  return (
    <section
      ref={story.stageRef}
      {...story.stageProps}
      aria-label="My career as a story"
      className="band flex min-h-[calc(100svh-var(--nav-h))] cursor-pointer select-none flex-col text-ink transition-[background-color] duration-500"
      style={{ backgroundColor: slides[story.index].background }}
    >
      <div className="flex items-center gap-6 pt-2 sm:gap-10">
        <WrappedProgressBar
          labels={slides.map((slide) => slide.label)}
          currentIndex={story.index}
          isPaused={story.isPaused}
          isLast={story.isLast}
          onSelect={story.goTo}
          onElapsed={story.next}
        />
        <div className="shrink-0">{toggle}</div>
      </div>

      <div className="flex flex-1 items-center py-[clamp(6px,2.4svh,24px)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={story.index} exit={{ opacity: 0 }} transition={{ duration: 0.15 }} className="w-full">
            {slides[story.index].content}
          </motion.div>
        </AnimatePresence>
      </div>

      <StoryControls
        index={story.index}
        total={slides.length}
        isPaused={story.isPaused}
        isLast={story.isLast}
        onPrev={story.prev}
        onNext={story.next}
        onTogglePause={story.togglePause}
        onReplay={story.replay}
      />
    </section>
  );
}
