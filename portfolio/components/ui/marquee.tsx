"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  direction?: "left" | "right";
  gap?: number;
  pauseOnHover?: boolean;
  className?: string;
}

export function Marquee({
  children,
  speed = 50,
  direction = "left",
  gap = 24,
  pauseOnHover = false,
  className = "",
}: MarqueeProps) {
  const directionMultiplier = direction === "left" ? -1 : 1;

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex gap-6"
        animate={{
          x: directionMultiplier * -1000,
        }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
        whileHover={
          pauseOnHover
            ? {
                animationPlayState: "paused",
              }
            : undefined
        }
      >
        {/* Render children twice for seamless loop */}
        <div className="flex gap-6 flex-shrink-0">{children}</div>
        <div className="flex gap-6 flex-shrink-0" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
