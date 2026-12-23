import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { APPLE_EASE } from "@/lib/animations";

interface RevealProps {
  children: ReactNode;
  /** Position in the slide's entrance order. */
  order?: number;
  className?: string;
}

/** Entrance used by every block on a story slide. */
export default function Reveal({ children, order = 0, className }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.06 + order * 0.08, ease: APPLE_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
