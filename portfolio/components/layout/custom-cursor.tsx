"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface CursorState {
  x: number;
  y: number;
  isHovering: boolean;
  label: string;
}

export function CustomCursor() {
  const [cursor, setCursor] = useState<CursorState>({
    x: 0,
    y: 0,
    isHovering: false,
    label: "",
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursor((prev) => ({
        ...prev,
        x: e.clientX,
        y: e.clientY,
      }));
    };

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      const label = target.getAttribute("data-cursor");

      if (label) {
        setCursor((prev) => ({
          ...prev,
          isHovering: true,
          label,
        }));
      }
    };

    const handleMouseLeave = () => {
      setCursor((prev) => ({
        ...prev,
        isHovering: false,
        label: "",
      }));
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Add listeners to all elements with data-cursor
    const elements = document.querySelectorAll("[data-cursor]");
    elements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
    };
  }, []);

  // Check for reduced motion preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) return null;

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-50"
        animate={{
          x: cursor.x - 8,
          y: cursor.y - 8,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        <div className="w-4 h-4 bg-gradient-to-r from-electric-400 to-electric-500 rounded-full shadow-lg shadow-electric-400/50" />
      </motion.div>

      {/* Hover circle background */}
      {cursor.isHovering && (
        <motion.div
          className="pointer-events-none fixed top-0 left-0 z-40"
          animate={{
            x: cursor.x - 32,
            y: cursor.y - 32,
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 30,
            mass: 1,
          }}
        >
          <motion.div
            className="w-16 h-16 border-2 border-electric-400/50 rounded-full"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
          />
        </motion.div>
      )}

      {/* Label text */}
      {cursor.isHovering && cursor.label && (
        <motion.div
          className="pointer-events-none fixed top-0 left-0 z-40 text-sm font-medium text-electric-400"
          animate={{
            x: cursor.x + 24,
            y: cursor.y - 12,
          }}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 28,
            mass: 0.3,
          }}
          initial={{ opacity: 0 }}
          exit={{ opacity: 0 }}
        >
          {cursor.label}
        </motion.div>
      )}

      {/* Hide default cursor */}
      <style>{`
        * {
          cursor: none;
        }
        a, button, [role="button"], [data-cursor] {
          cursor: none;
        }
      `}</style>
    </>
  );
}
