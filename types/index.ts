import type { FieldName } from "@/constants/theme";

export type ProjectGlyphName =
  | "signboard"
  | "disguise"
  | "balloon"
  | "stump"
  | "loop"
  | "broom"
  | "joystick"
  | "padlock"
  | "dice"
  | "flow"
  | "bowl"
  | "cross"
  | "tent"
  | "blocks"
  | "question"
  | "planet";

export type Project = {
  /** "Title — tagline". Split it with splitProjectName(). */
  name: string;
  /** Colour field the project sits on when it is hovered or open. */
  field: FieldName;
  /** Drawing shown when the project is open. */
  glyph: ProjectGlyphName;
  stack: string;
  description: string;
  githubLink?: string;
  websiteLink?: string;
  category?: string;
  featured?: boolean;
  latest?: boolean;
  techDescriptions?: Record<string, string>;
};

export type Card = {
  index: number;
  color: string;
  name: string;
  logo: string;
};
