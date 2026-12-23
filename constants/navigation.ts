export const NAV_ITEMS = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "About", href: "/about" },
] as const;

export const FOOTER_NAV = [...NAV_ITEMS, { label: "Terminal", href: "/terminal" }] as const;
