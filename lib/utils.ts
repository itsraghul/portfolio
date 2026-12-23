import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export const openLink = (url: string, target: string = "_blank") => {
  window.open(url, target);
}

/** Splits "Title — tagline" project names. */
export function splitProjectName(name: string) {
  const [title, tagline = ""] = name.split(" — ");
  return { title, tagline };
}
