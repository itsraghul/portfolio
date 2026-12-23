/**
 * Flat colour fields. Each one is light enough to carry black ink (contrast 6.3:1 or better),
 * so text and drawings on a field are always ink, in both themes.
 */
export const FIELDS = {
  vermilion: "#ff5a3c",
  marigold: "#ffbe1a",
  sky: "#6cc4ff",
  lilac: "#b9a2ff",
  pink: "#ff9cc2",
  leaf: "#5fd68b",
} as const;

export type FieldName = keyof typeof FIELDS;

/**
 * Order the hero portrait steps through when it is clicked. Starts at the site default.
 * Marigold and lilac are left out: fixed bands in those colours sit next to the site colour.
 */
export const FIELD_CYCLE: FieldName[] = [
  "vermilion",
  "sky",
  "pink",
  "leaf",
];
