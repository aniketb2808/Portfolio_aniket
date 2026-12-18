"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";

interface SkillTiltCardProps {
  skill: string;
  proficiency?: "expert" | "advanced" | "intermediate";
  delay?: number;
}

export function SkillTiltCard({
  skill,
  proficiency = "advanced",
  delay = 0,
}: SkillTiltCardProps) {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotationX = (y - centerY) * 0.1;
    const rotationY = -(x - centerX) * 0.1;

    setRotateX(rotationX);
    setRotateY(rotationY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const proficiencyColor = {
    expert: "text-electric-400",
    advanced: "text-purple-400",
    intermediate: "text-slate-300",
  };

  const proficiencyBg = {
    expert: "bg-electric-500/10 border-electric-400/20",
    advanced: "bg-purple-500/10 border-purple-400/20",
    intermediate: "bg-slate-500/10 border-slate-400/20",
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      viewport={{ once: true, margin: "-50px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className="h-32 relative group cursor-pointer"
    >
      <motion.div
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        style={{
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full"
      >
        <div
          className={`relative w-full h-full rounded-xl border backdrop-blur-sm p-4 overflow-hidden transition-all duration-300 ${proficiencyBg[proficiency]}`}
          style={{
            transform: "translateZ(75px)",
            backfaceVisibility: "hidden",
          }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 to-slate-800/20" />

          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-between">
            <h3 className="text-sm md:text-base font-semibold text-slate-100 line-clamp-2">
              {skill}
            </h3>
            <div className="flex items-center justify-between pt-2">
              <span
                className={`text-xs font-medium uppercase tracking-wider ${proficiencyColor[proficiency]}`}
              >
                {proficiency}
              </span>
              <div className="flex gap-1">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1 w-2 rounded-full transition-colors ${
                      proficiency === "expert"
                        ? i < 3
                          ? "bg-electric-400"
                          : "bg-slate-700"
                        : proficiency === "advanced"
                          ? i < 2
                            ? "bg-purple-400"
                            : "bg-slate-700"
                          : i < 1
                            ? "bg-slate-400"
                            : "bg-slate-700"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Hover border glow effect */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl border border-electric-400/50" />
        </div>
      </motion.div>
    </motion.div>
  );
}
