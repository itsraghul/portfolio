import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ProjectGlyphName } from "@/types";

/**
 * One drawing per project, in the portrait's hand: ink outline, white fill, round ends.
 * Shapes marked `glyph-move` get a small loop from globals.css.
 */
const GLYPHS: Record<ProjectGlyphName, ReactNode> = {
  signboard: (
    <>
      <path d="M42 120v60M158 120v60" fill="none" />
      <rect x="16" y="14" width="168" height="106" rx="18" />
      <path d="M84 47c0-8 7-12 15-12 17 0 29 13 29 31 0 19-17 31-38 31-20 0-34-9-34-19 0-5 3-8 9-8h79M144 36v61" fill="none" />
      <circle cx="95" cy="47" r="11" />
      <g className="glyph-move glyph-hop">
        <rect x="74" y="140" width="52" height="46" rx="13" fill="#0b0b0b" />
        <circle cx="98" cy="163" r="8" fill="none" stroke="#fff" strokeWidth="6" />
        <path d="M108 154v18" fill="none" stroke="#fff" strokeWidth="6" />
      </g>
    </>
  ),
  disguise: (
    <>
      <path d="M36 44v112c0 14 29 26 64 26s64-12 64-26V44" />
      <ellipse cx="100" cy="44" rx="64" ry="24" />
      <path d="M36 156c0 14 29 26 64 26s64-12 64-26" fill="none" />
      <g className="glyph-move glyph-tilt">
        <path d="M46 94l-20-8M154 94l20-8" fill="none" />
        <circle cx="70" cy="98" r="22" />
        <circle cx="130" cy="98" r="22" />
        <g fill="#0b0b0b" stroke="none">
          <circle cx="75" cy="100" r="7.5" />
          <circle cx="135" cy="100" r="7.5" />
        </g>
        <path d="M92 98c-2 16-8 20-8 28 0 14 32 14 32 0 0-8-6-12-8-28" />
        <path d="M100 142c-10-10-28-8-34 2-4 6-10 8-16 6 8 16 38 16 50 2 12 14 42 14 50-2-6 2-12 0-16-6-6-10-24-12-34-2z" fill="#0b0b0b" strokeWidth="4" />
      </g>
    </>
  ),
  balloon: (
    <>
      <g className="glyph-move glyph-rise">
        <path d="M148 84c-8 12 6 18-4 34" fill="none" strokeWidth="6" />
        <path d="M148 12c20 0 33 15 33 34 0 18-17 32-33 38-16-6-33-20-33-38 0-19 13-34 33-34z" />
        <path d="M148 28c9 0 16 6 17 15" fill="none" strokeWidth="6" />
      </g>
      <path d="M40 88h120c14 0 22 9 22 22v36c0 13-8 22-22 22H86l-32 24v-24H40c-14 0-22-9-22-22v-36c0-13 8-22 22-22z" />
      <path d="M48 122v12M69 110v36M90 118v20M111 106v44M132 116v24M153 123v10" fill="none" strokeWidth="10" />
    </>
  ),
  stump: (
    <>
      <g className="glyph-move glyph-tilt">
        <path d="M100 122V46M100 98c0-22 46-10 46-36" fill="none" />
        <circle cx="100" cy="32" r="17" />
        <circle cx="146" cy="50" r="17" fill="#0b0b0b" />
      </g>
      <path d="M48 124c0 26-6 42-26 54h156c-20-12-26-28-26-54" />
      <ellipse cx="100" cy="124" rx="52" ry="18" />
      <path d="M76 124c0-8 48-8 48 0" fill="none" strokeWidth="6" />
      <path d="M78 158v8M118 154v12" fill="none" strokeWidth="6" />
    </>
  ),
  loop: (
    <>
      <circle cx="100" cy="100" r="52" />
      <g className="glyph-move glyph-spin">
        <path d="M22 100a78 78 0 0 1 138-50M178 100a78 78 0 0 1-138 50" fill="none" strokeWidth="13" />
        <path d="M166 20v32h-32M34 180v-32h32" fill="none" strokeWidth="13" />
      </g>
      <path d="M90 122V74l32-8v46" fill="none" />
      <circle cx="81" cy="122" r="10" fill="#0b0b0b" />
      <circle cx="113" cy="113" r="10" fill="#0b0b0b" />
    </>
  ),
  broom: (
    <>
      <path d="M14 180h172" fill="none" />
      <g fill="#0b0b0b" stroke="none">
        <circle cx="26" cy="164" r="8" />
        <circle cx="52" cy="158" r="11" />
        <circle cx="30" cy="136" r="6" />
      </g>
      <g className="glyph-move glyph-tilt">
        <path d="M122 84V18" fill="none" strokeWidth="13" />
        <path d="M94 104h56l20 70H74z" />
        <path d="M108 136l-6 36M136 136l6 36M122 136v36" fill="none" strokeWidth="6" />
        <rect x="86" y="82" width="72" height="26" rx="11" fill="#0b0b0b" />
      </g>
    </>
  ),
  joystick: (
    <>
      <path d="M36 128h128l14 44H22z" />
      <path d="M70 128c0-14 60-14 60 0z" fill="#0b0b0b" />
      <g className="glyph-move glyph-tilt">
        <path d="M100 124V66" fill="none" strokeWidth="13" />
        <circle cx="100" cy="46" r="25" />
        <path d="M89 41c2-5 6-8 11-8" fill="none" strokeWidth="6" />
      </g>
      <circle cx="146" cy="150" r="7" fill="#0b0b0b" />
    </>
  ),
  padlock: (
    <>
      <path d="M62 92V64c0-50 76-50 76 0v28" fill="none" strokeWidth="13" />
      <rect x="34" y="88" width="132" height="92" rx="20" />
      <path d="M64 122h24M112 122h24" fill="none" />
      <g className="glyph-move glyph-watch" stroke="none" fill="#0b0b0b">
        <path d="M67 122a9 11 0 0 0 18 0zM115 122a9 11 0 0 0 18 0z" />
      </g>
      <path d="M88 154c8 4 17 3 24-3" fill="none" />
    </>
  ),
  dice: (
    <>
      <g className="glyph-move glyph-tilt">
        <rect x="34" y="26" width="84" height="84" rx="16" transform="rotate(-14 76 68)" />
        <g fill="#0b0b0b" stroke="none">
          <circle cx="54" cy="55" r="8" />
          <circle cx="76" cy="68" r="8" />
          <circle cx="98" cy="81" r="8" />
        </g>
      </g>
      <rect x="88" y="98" width="78" height="78" rx="15" transform="rotate(10 127 137)" />
      <g fill="#0b0b0b" stroke="none">
        <circle cx="112" cy="117" r="7.5" />
        <circle cx="148" cy="123" r="7.5" />
        <circle cx="106" cy="151" r="7.5" />
        <circle cx="142" cy="157" r="7.5" />
      </g>
    </>
  ),
  flow: (
    <>
      <path d="M68 54h64M100 54v72c0 12 8 20 20 20h12" fill="none" />
      <rect x="14" y="28" width="56" height="52" rx="13" />
      <rect className="glyph-move glyph-hop" x="130" y="28" width="56" height="52" rx="13" fill="#0b0b0b" />
      <rect x="130" y="120" width="56" height="52" rx="13" />
      <path d="M30 54h24M146 146h24" fill="none" />
    </>
  ),
  bowl: (
    <>
      <path className="glyph-move glyph-rise" d="M74 72c-12-14 12-20 0-36M102 72c-12-14 12-20 0-36M130 72c-12-14 12-20 0-36" fill="none" />
      <path d="M22 96h156c0 44-34 68-78 68s-78-24-78-68z" />
      <path d="M70 178h60" fill="none" strokeWidth="13" />
      <path d="M46 116c4 12 12 20 24 26" fill="none" strokeWidth="6" />
    </>
  ),
  cross: (
    <>
      <path d="M76 30h48v46h46v48h-46v46H76v-46H30V76h46z" />
      <path className="glyph-move glyph-hop" d="M44 104h28l12-24 20 48 12-24h40" fill="none" />
    </>
  ),
  tent: (
    <>
      <path d="M100 48L26 168h148z" />
      <path d="M100 86l-30 82h60z" fill="#0b0b0b" />
      <path d="M100 48V20" fill="none" />
      <path className="glyph-move glyph-tilt" d="M100 20l34 10-34 12z" />
      <path d="M14 168h172" fill="none" />
    </>
  ),
  blocks: (
    <>
      <path d="M46 130l54-50 54 50" fill="none" />
      <rect x="14" y="112" width="60" height="60" rx="14" />
      <rect x="126" y="112" width="60" height="60" rx="14" />
      <rect className="glyph-move glyph-hop" x="70" y="40" width="60" height="60" rx="14" fill="#0b0b0b" />
      <path d="M34 142h20M146 142h20" fill="none" />
    </>
  ),
  question: (
    <>
      <path d="M46 26h108c16 0 26 10 26 26v66c0 16-10 26-26 26H98l-38 34v-34H46c-16 0-26-10-26-26V52c0-16 10-26 26-26z" />
      <path d="M80 68c2-26 42-24 40 0-1 14-20 14-20 30" fill="none" strokeWidth="12" />
      <circle className="glyph-move glyph-hop" cx="100" cy="118" r="7.5" fill="#0b0b0b" stroke="none" />
    </>
  ),
  planet: (
    <>
      <circle cx="100" cy="104" r="52" />
      <path d="M70 84c8-12 20-18 32-18" fill="none" strokeWidth="6" />
      <path d="M52 122C6 160 62 158 118 120s76-78 28-62" fill="none" />
      <path className="glyph-move glyph-hop" d="M44 26l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" strokeWidth="7" />
    </>
  ),
};

interface ProjectGlyphProps {
  name: ProjectGlyphName;
  className?: string;
}

export default function ProjectGlyph({ name, className }: ProjectGlyphProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      fill="#fff"
      stroke="#0b0b0b"
      strokeWidth={9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("block h-auto overflow-visible", className)}
    >
      {GLYPHS[name]}
    </svg>
  );
}
