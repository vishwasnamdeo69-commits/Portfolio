"use client";

import { motion } from "framer-motion";

type Props = {
  text: string;
  className?: string;
};

/**
 * Hero headline reveal — single-element, transform-only (no per-word layout).
 * Apple / Linear-style: subtle rise + fade, no blur or scramble.
 */
export default function HeroNameReveal({ text, className }: Props) {
  return (
    <motion.h1
      className={className}
      initial={{ opacity: 0, y: 24, filter: "blur(12px)", scale: 0.98 }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      transition={{
        duration: 1.4,
        delay: 0.35,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ willChange: "transform, opacity, filter" }}
    >
      {text}
    </motion.h1>
  );
}
