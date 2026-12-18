"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function Preloader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide preloader after 2 seconds
    const timer = setTimeout(() => setIsVisible(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-slate-950 flex items-center justify-center z-50"
    >
      <motion.svg
        width="120"
        height="120"
        viewBox="0 0 120 120"
        className="text-electric-400"
      >
        {/* Animated SVG stroke for "AB" */}
        <motion.text
          x="60"
          y="75"
          fontSize="64"
          fontWeight="800"
          textAnchor="middle"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          initial={{ strokeDashoffset: 500, strokeDasharray: 500, opacity: 0 }}
          animate={{
            strokeDashoffset: 0,
            opacity: 1,
          }}
          transition={{
            duration: 1.2,
            ease: "easeInOut",
          }}
        >
          AB
        </motion.text>

        {/* Animated circle around text */}
        <motion.circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="2"
          initial={{ strokeDasharray: 314, strokeDashoffset: 314 }}
          animate={{ strokeDasharray: 314, strokeDashoffset: 0 }}
          transition={{
            duration: 1.5,
            ease: "easeInOut",
            delay: 0.3,
          }}
        />

        {/* Gradient definition */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d9ff" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Loading text */}
      <motion.div
        className="absolute bottom-20 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <motion.div
          className="text-sm text-gray-500 tracking-widest uppercase"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Loading
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
