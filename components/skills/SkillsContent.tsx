"use client";

import { useState } from "react";
import Skills3DWrapper from "@/components/skills/Skills3DWrapper";
import SoundToggle from "@/components/skills/SoundToggle";
import TextToggle from "@/components/TextToggle/TextToggle";
import { SKILL_DOMAINS } from "@/constants/about";
import { FIELDS } from "@/constants/theme";

const VIEWS = [
  { label: "List", value: "list" },
  { label: "3D globe", value: "globe" },
] as const;

type View = (typeof VIEWS)[number]["value"];

export default function SkillsContent() {
  const [view, setView] = useState<View>("list");

  return (
    <div className="pt-12 sm:pt-20">
      <div className="band pb-10 sm:pb-14">
        <h1 className="display text-[clamp(60px,12.5vw,200px)]">Skills</h1>
        <TextToggle label="View" options={VIEWS} value={view} onChange={setView} className="mt-8 sm:mt-12" />
      </div>

      {view === "list" ? (
        SKILL_DOMAINS.map((domain) => (
          <section
            key={domain.title}
            className="band grid gap-x-8 gap-y-8 py-12 text-ink sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
            style={{ backgroundColor: FIELDS[domain.field] }}
          >
            <div>
              <h2 className="title max-w-[14ch] text-balance text-[clamp(26px,2.8vw,42px)]">{domain.title}</h2>
              <p className="mt-3 max-w-[32ch]">{domain.subtitle}</p>
            </div>
            <ul>
              {domain.items.map((item) => (
                <li
                  key={item.name}
                  className="grid items-baseline gap-x-8 gap-y-1 border-t-2 border-ink py-4 sm:grid-cols-2"
                >
                  <span className="title text-[clamp(22px,2vw,30px)]">{item.name}</span>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </section>
        ))
      ) : (
        <div className="relative h-[78svh] min-h-[520px] w-full overflow-hidden">
          <Skills3DWrapper />
          <SoundToggle />
          <p className="pointer-events-none absolute inset-x-0 bottom-5 text-center text-[16px] font-medium dark:text-white text-ink">
            Drag to orbit, click a card to read it
          </p>
        </div>
      )}
    </div>
  );
}
