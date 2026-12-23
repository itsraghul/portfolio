import { useEffect, useState } from "react";

/** --nav-h in globals.css, plus a pixel for sub-pixel scroll positions. */
const NAV_BOTTOM_PX = 65;

/** True while a page that opens with the full-height hero is still showing it under the nav. */
export function useOverHero(hasHero: boolean) {
  const [overHero, setOverHero] = useState(hasHero);

  useEffect(() => {
    if (!hasHero) {
      setOverHero(false);
      return;
    }
    const update = () => {
      const hero = document.querySelector(".hero");
      setOverHero(!hero || hero.getBoundingClientRect().bottom > NAV_BOTTOM_PX);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [hasHero]);

  return overHero;
}
