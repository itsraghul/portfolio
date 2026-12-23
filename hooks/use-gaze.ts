import { useEffect, useRef } from "react";

/**
 * Points an SVG's eyes at whatever the visitor is doing: the pointer, a tap, or the
 * element that keyboard focus lands on. Writes --gx / --gy (-1 to 1) on the element.
 */
export function useGaze<T extends SVGElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const lookAt = (x: number, y: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = el.getBoundingClientRect();
        if (!box.width) return;
        const dx = x - (box.left + box.width / 2);
        const dy = y - (box.top + box.height * 0.6);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, distance / (box.width * 0.45));
        el.style.setProperty("--gx", ((dx / distance) * reach).toFixed(3));
        el.style.setProperty("--gy", ((dy / distance) * reach).toFixed(3));
      });
    };

    const onPointer = (e: PointerEvent) => lookAt(e.clientX, e.clientY);
    const onFocus = (e: FocusEvent) => {
      if (!(e.target instanceof Element) || !e.target.matches(":focus-visible")) return;
      const box = e.target.getBoundingClientRect();
      lookAt(box.left + box.width / 2, box.top + box.height / 2);
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("focusin", onFocus);
    };
  }, []);

  return ref;
}
