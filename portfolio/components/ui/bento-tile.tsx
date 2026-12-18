"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface BentoTileProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tilt?: boolean;
}

export function BentoTile({
  children,
  className = "",
  delay = 0,
  tilt = false,
}: BentoTileProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={
        tilt
          ? {
              rotateX: 5,
              rotateY: 5,
              scale: 1.02,
            }
          : { scale: 1.02 }
      }
      className={`relative overflow-hidden rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md p-6 md:p-8 transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
