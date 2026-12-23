import { type Variants } from "framer-motion";

export const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const DEFAULT_TRANSITION = {
  duration: 0.7,
  ease: APPLE_EASE,
};

export const VIEWPORT_ONCE = { once: true, amount: 0.2 as const };

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};
