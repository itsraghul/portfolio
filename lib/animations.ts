import { type Variants } from "framer-motion";

export const APPLE_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const DEFAULT_TRANSITION = {
  duration: 0.7,
  ease: APPLE_EASE,
};

export const FAST_TRANSITION = {
  duration: 0.4,
  ease: APPLE_EASE,
};

export const VIEWPORT_ONCE = { once: true, amount: 0.2 as const };

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0 },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0 },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const cardFlip: Variants = {
  front: { rotateY: 0, transition: { duration: 0.6 } },
  back: { rotateY: 180, transition: { duration: 0.6 } },
};

export const scorePopUp: Variants = {
  initial: { opacity: 0, y: 0, scale: 0.5 },
  animate: { opacity: 1, y: -30, scale: 1 },
  exit: { opacity: 0, y: -60 },
};

export const puzzleComplete: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", bounce: 0.4 } },
};
