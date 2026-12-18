"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { ChevronRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
  isFeatured?: boolean;
  onViewClick?: () => void;
}

export function ProjectCard({
  project,
  index,
  isFeatured = false,
  onViewClick,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<HTMLDivElement>(null);

  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareOpacity, setGlareOpacity] = useState(0);
  const [borderGradient, setBorderGradient] = useState("0deg");
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [showCursorLabel, setShowCursorLabel] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // 3D Tilt
    const rotationX = ((y - centerY) / centerY) * 15;
    const rotationY = ((x - centerX) / centerX) * 15;
    setRotateX(-rotationX);
    setRotateY(rotationY);

    // Glare effect
    const distance = Math.sqrt(
      Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
    );
    const maxDistance = Math.sqrt(
      Math.pow(centerX, 2) + Math.pow(centerY, 2)
    );
    const glare = 1 - distance / maxDistance;
    setGlareOpacity(glare * 0.6);

    // Gradient border follows cursor
    const angle = Math.atan2(y - centerY, x - centerX);
    setBorderGradient(`${(angle * 180) / Math.PI}`);

    // Cursor label position
    setCursorPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setShowCursorLabel(true);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareOpacity(0);
    setShowCursorLabel(false);
  };

  const statusColors = {
    completed: { bg: "bg-green-500/20", border: "border-green-400/50", text: "text-green-400" },
    "in-progress": { bg: "bg-blue-500/20", border: "border-blue-400/50", text: "text-blue-400" },
    concept: { bg: "bg-purple-500/20", border: "border-purple-400/50", text: "text-purple-400" },
  };

  const statusLabels = {
    completed: "Completed",
    "in-progress": "In Progress",
    concept: "Concept",
  };

  const colors = statusColors[project.status];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
      className={`group relative ${isFeatured ? "md:col-span-2 h-96" : "h-80"}`}
    >
      {/* Gradient border container */}
      <div
        ref={borderRef}
        className="absolute inset-0 rounded-2xl p-0.5 pointer-events-none"
        style={{
          background: `conic-gradient(from ${borderGradient}deg, 
            ${project.accentColor}00, 
            ${project.accentColor}80, 
            ${project.accentColor}00)`,
        }}
      >
        <div className="absolute inset-0 rounded-2xl bg-slate-900/90 backdrop-blur-md" />
      </div>

      {/* Main card content */}
      <motion.div
        animate={{
          rotateX,
          rotateY,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
        style={{
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/80 to-slate-900/40 backdrop-blur-md p-6 md:p-8 overflow-hidden"
      >
        {/* Glare effect */}
        <div
          ref={glareRef}
          className="absolute inset-0 opacity-0 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${cursorPosition.x}px ${cursorPosition.y}px, 
              rgba(255, 255, 255, 0.3) 0%, 
              rgba(255, 255, 255, 0) 50%)`,
            opacity: glareOpacity,
          }}
        />

        {/* Content container */}
        <div className="relative z-10 h-full flex flex-col justify-between">
          {/* Header section */}
          <div>
            {/* Status badge */}
            <div className="mb-4">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 + 0.1 }}
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border ${colors.border} ${colors.bg} ${colors.text}`}
              >
                {statusLabels[project.status]}
              </motion.span>
            </div>

            {/* Title */}
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.15 }}
              className={`${isFeatured ? "text-3xl md:text-4xl" : "text-2xl"} font-bold text-white mb-2`}
            >
              {project.title}
            </motion.h3>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              className="text-sm md:text-base text-slate-300 leading-relaxed"
            >
              {project.tagline}
            </motion.p>
          </div>

          {/* Footer section */}
          <div className="space-y-3">
            {/* Tech stack chips */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.25 }}
              className="flex flex-wrap gap-1.5"
            >
              {project.stack.slice(0, isFeatured ? 5 : 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-electric-500/10 to-purple-500/10 border border-electric-400/20 text-slate-300 hover:border-electric-400/50 transition-all"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > (isFeatured ? 5 : 3) && (
                <span className="px-2.5 py-1 text-xs font-medium text-slate-400">
                  +{project.stack.length - (isFeatured ? 5 : 3)} more
                </span>
              )}
            </motion.div>

            {/* CTA button */}
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              onClick={onViewClick}
              className="inline-flex items-center gap-2 text-sm font-semibold text-electric-400 hover:text-electric-300 group/btn transition-colors"
            >
              View Project
              <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
            </motion.button>
          </div>
        </div>

        {/* Cursor "View" label */}
        {showCursorLabel && cardRef.current && (
          <motion.div
            ref={cursorLabelRef}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="fixed px-3 py-1.5 text-xs font-bold text-white rounded-full backdrop-blur-md border border-electric-400/50 bg-slate-900/90 pointer-events-none z-50"
            style={{
              left: cursorPosition.x + cardRef.current.getBoundingClientRect().left - 20,
              top: cursorPosition.y + cardRef.current.getBoundingClientRect().top - 20,
            }}
          >
            View
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
