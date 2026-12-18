"use client";

import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  disabled?: boolean;
}

export function MagneticButton({
  children,
  onClick,
  href,
  target,
  rel,
  variant = "primary",
  className = "",
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distX = (e.clientX - centerX) * 0.3;
    const distY = (e.clientY - centerY) * 0.3;

    setMousePosition({ x: distX, y: distY });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
    setIsHovering(false);
  };

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-electric-400 to-electric-500 text-slate-950 font-semibold hover:shadow-glow-md",
    secondary:
      "bg-glow-500/20 text-glow-300 border border-glow-500 hover:bg-glow-500/30",
    outline:
      "border border-electric-400 text-electric-400 hover:bg-electric-400/10",
  };

  const baseClasses =
    "px-6 py-3 rounded-lg font-medium transition-all duration-300 relative overflow-hidden inline-block";

  if (href) {
    return (
      <motion.div
        animate={mousePosition}
        transition={{
          type: "spring",
          stiffness: 150,
          damping: 15,
          mass: 0.5,
        }}
        className="inline-block"
      >
        <a
          ref={ref as any}
          href={href}
          target={target}
          rel={rel}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onMouseEnter={() => setIsHovering(true)}
          className={`${baseClasses} ${variantClasses[variant]} ${className}`}
        >
          {isHovering && (
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{
                x: ["-100%", "100%"],
              }}
              transition={{
                duration: 0.6,
                ease: "easeInOut",
              }}
            />
          )}
          <span className="relative z-10">{children}</span>
        </a>
      </motion.div>
    );
  }

  return (
    <motion.div
      animate={mousePosition}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.5,
      }}
      className="inline-block"
    >
      <button
        ref={ref as any}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onMouseEnter={() => setIsHovering(true)}
        disabled={disabled}
        className={`${baseClasses} ${variantClasses[variant]} ${className} ${
          disabled ? "opacity-50 cursor-not-allowed" : ""
        }`}
      >
        {isHovering && !disabled && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 0.6,
              ease: "easeInOut",
            }}
          />
        )}
        <span className="relative z-10">{children}</span>
      </button>
    </motion.div>
  );
}
