"use client";

import { motion, useInView, type Variants } from "framer-motion";
import { createElement, useRef } from "react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
};

export default function WordsReveal({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  as = "h2",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const words = text.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };

  const word: Variants = {
    hidden: { y: "115%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return createElement(
    as,
    { ref, className: cn(className) },
    <motion.span
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={container}
      className="inline-block"
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-top"
          style={{ paddingBottom: "0.05em", marginRight: "0.25em" }}
        >
          <motion.span variants={word} className="inline-block">
            {w}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
