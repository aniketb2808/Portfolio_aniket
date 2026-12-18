"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

interface LineRevealProps {
  text: string;
  delay?: number;
  staggerDelay?: number;
  className?: string;
}

export function LineReveal({
  text,
  delay = 0,
  staggerDelay = 0.1,
  className = "",
}: LineRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const lines = text.split("\n");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const line: Variants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        type: "tween",
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={container}
      className={className}
    >
      {lines.map((lineText, i) => (
        <motion.p key={i} variants={line}>
          {lineText}
        </motion.p>
      ))}
    </motion.div>
  );
}
