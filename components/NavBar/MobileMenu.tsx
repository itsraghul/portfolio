import { useEffect } from "react";
import Link from "next/link";
import { FOOTER_NAV } from "@/constants/navigation";

interface MobileMenuProps {
  pathname: string;
  onClose: () => void;
}

/** Full-screen menu for small screens, on the site's colour field. */
export default function MobileMenu({ pathname, onClose }: MobileMenuProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <nav
      id="mobile-menu"
      aria-label="Menu"
      className="band flex h-[calc(100dvh-var(--nav-h))] flex-col justify-end gap-1 overflow-y-auto bg-field pb-8 text-ink md:hidden"
    >
      {FOOTER_NAV.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onClose}
          aria-current={pathname.startsWith(item.href) ? "page" : undefined}
          className="display py-1.5 text-[clamp(44px,14vw,72px)] decoration-[5px] underline-offset-[0.12em] aria-[current=page]:underline"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
