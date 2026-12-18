"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ExperienceItem } from "@/data/experience";

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
}

const TIME_NODES = [0.2, 0.8]; // Positions for two nodes on timeline

export function ExperienceTimeline({ experiences }: ExperienceTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Scroll-based path drawing
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPrefersReducedMotion(reduced);
    }
  }, []);

  return (
    <div ref={containerRef} className="relative">
      {/* Desktop: Alternating layout with SVG timeline */}
      <div className="hidden md:block relative min-h-96">
        {/* SVG Timeline with self-drawing path */}
        <svg
          ref={svgRef}
          className="absolute left-1/2 top-0 w-1 h-full -translate-x-1/2 pointer-events-none"
          viewBox="0 0 2 1000"
          preserveAspectRatio="none"
        >
          {/* Background line */}
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="1000"
            stroke="#334155"
            strokeWidth="1"
            opacity="0.3"
          />

          {/* Animated glowing line */}
          <motion.path
            ref={pathRef}
            d="M 1 0 L 1 1000"
            stroke="url(#timelineGradient)"
            strokeWidth="2"
            fill="none"
            strokeDasharray="1000"
            style={{
              strokeDashoffset: prefersReducedMotion
                ? 0
                : (pathLength as any),
            }}
            filter="url(#glowFilter)"
          />

          {/* SVG Gradients and Filters */}
          <defs>
            {/* Timeline gradient: cyan to purple */}
            <linearGradient id="timelineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00d9ff" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#00d9ff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0.8" />
            </linearGradient>

            {/* Glow effect */}
            <filter id="glowFilter">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Glowing node circles */}
          {TIME_NODES.map((nodePosition, idx) => (
            <g key={`node-${idx}`}>
              {/* Outer glow rings */}
              <circle
                cx="1"
                cy={nodePosition * 1000}
                r="12"
                fill="#00d9ff"
                opacity="0.1"
              />
              <motion.circle
                cx="1"
                cy={nodePosition * 1000}
                r="8"
                fill="none"
                stroke="#00d9ff"
                strokeWidth="2"
                opacity="0.3"
                animate={
                  !prefersReducedMotion
                    ? {
                        r: [8, 14, 8],
                        opacity: [0.3, 0.1, 0.3],
                      }
                    : undefined
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: idx * 0.3,
                }}
              />

              {/* Inner solid node */}
              <motion.circle
                cx="1"
                cy={nodePosition * 1000}
                r="4"
                fill="#c084fc"
                animate={
                  !prefersReducedMotion
                    ? { scale: [1, 1.3, 1] }
                    : undefined
                }
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: idx * 0.3,
                }}
              />
            </g>
          ))}
        </svg>

        {/* Experience cards - Alternating layout */}
        <div className="space-y-20">
          {experiences.map((exp, idx) => (
            <ExperienceCard
              key={exp.id}
              experience={exp}
              index={idx}
              isAlternating={idx % 2 === 0}
            />
          ))}
        </div>
      </div>

      {/* Mobile: Left-aligned layout */}
      <div className="md:hidden space-y-8">
        {/* Mobile timeline line */}
        <svg
          className="absolute left-6 top-0 w-1 h-full pointer-events-none"
          viewBox="0 0 2 1200"
          preserveAspectRatio="none"
        >
          <line
            x1="1"
            y1="0"
            x2="1"
            y2="1200"
            stroke="#00d9ff"
            strokeWidth="2"
            opacity="0.4"
          />

          {/* Mobile nodes */}
          {Array.from({ length: experiences.length }).map((_, idx) => (
            <g key={`mobile-node-${idx}`}>
              <circle
                cx="1"
                cy={100 + idx * 300}
                r="6"
                fill="#c084fc"
                opacity="0.6"
              />
              <circle
                cx="1"
                cy={100 + idx * 300}
                r="10"
                fill="none"
                stroke="#00d9ff"
                strokeWidth="1"
                opacity="0.3"
              />
            </g>
          ))}
        </svg>

        {/* Mobile cards */}
        <div className="pl-12">
          {experiences.map((exp, idx) => (
            <MobileExperienceCard
              key={exp.id}
              experience={exp}
              index={idx}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// Desktop Card Component
function ExperienceCard({
  experience,
  index,
  isAlternating,
}: {
  experience: ExperienceItem;
  index: number;
  isAlternating: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`grid grid-cols-2 gap-12 items-start ${
        !isAlternating ? "flex flex-row-reverse" : ""
      }`}
    >
      {/* Left content area (or right if alternating) */}
      <div className={isAlternating ? "text-right pr-12" : "text-left pl-12"}>
        <div className="space-y-3">
          {/* Position badge */}
          {experience.current && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 + 0.1 }}
              viewport={{ once: true }}
              className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-electric-500/20 to-purple-500/20 border border-electric-400/30 text-xs font-semibold text-electric-400"
            >
              Current Role
            </motion.div>
          )}

          {/* Position title */}
          <h3 className="text-2xl font-bold text-white">{experience.position}</h3>

          {/* Company and location */}
          <p className="text-sm text-slate-400">
            {experience.company} · {experience.location}
          </p>

          {/* Date range */}
          <p className="text-xs text-slate-500 font-mono">
            {experience.startDate} – {experience.endDate || "Present"}
          </p>

          {/* Promoted badge (between internship and current role) */}
          {index === 1 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mt-4 px-3 py-2 rounded-lg bg-gradient-to-r from-electric-500/10 to-transparent border border-electric-400/30"
            >
              <div className="w-2 h-2 rounded-full bg-electric-400 animate-pulse" />
              <span className="text-xs font-semibold text-electric-400 uppercase tracking-wider">
                Promoted
              </span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Right content area (or left if alternating) */}
      <div className={isAlternating ? "text-left pl-12" : "text-right pr-12"}>
        {/* Description bullets */}
        <motion.div className="space-y-3 mb-6">
          {experience.description.map((bullet, bulletIdx) => (
            <motion.div
              key={bulletIdx}
              initial={{ opacity: 0, x: isAlternating ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.1 + 0.15 + bulletIdx * 0.05,
                duration: 0.4,
              }}
              viewport={{ once: true }}
              className="flex items-start gap-3"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-electric-400 flex-shrink-0 mt-2" />
              <p className="text-sm text-slate-300 leading-relaxed">{bullet}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology chips */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 + 0.35, duration: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-2"
        >
          {experience.technologies.slice(0, 6).map((tech, techIdx) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                delay: index * 0.1 + 0.35 + techIdx * 0.03,
                duration: 0.3,
              }}
              viewport={{ once: true }}
              className="px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-electric-500/10 to-purple-500/10 border border-electric-400/20 text-slate-300 hover:border-electric-400/50 transition-all"
            >
              {tech}
            </motion.span>
          ))}
          {experience.technologies.length > 6 && (
            <span className="px-3 py-1 text-xs font-medium text-slate-400">
              +{experience.technologies.length - 6} more
            </span>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

// Mobile Card Component
function MobileExperienceCard({
  experience,
  index,
}: {
  experience: ExperienceItem;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      viewport={{ once: true, margin: "-50px" }}
      className="mb-12"
    >
      {/* Card container */}
      <div className="rounded-xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md p-6 hover:border-electric-400/30 transition-all duration-300">
        {/* Position and company */}
        <div className="mb-4">
          {experience.current && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.15 + 0.05 }}
              viewport={{ once: true }}
              className="inline-block mb-2 px-2 py-1 rounded-full bg-electric-500/20 border border-electric-400/30 text-xs font-semibold text-electric-400"
            >
              Current
            </motion.div>
          )}

          <h3 className="text-xl font-bold text-white mb-1">
            {experience.position}
          </h3>
          <p className="text-sm text-slate-400 mb-1">
            {experience.company}
          </p>
          <p className="text-xs text-slate-500 font-mono">
            {experience.startDate} – {experience.endDate || "Present"}
          </p>
        </div>

        {/* Promoted badge */}
        {index === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 + 0.1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 mb-4 px-2 py-1 rounded-lg bg-electric-500/10 border border-electric-400/30"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-electric-400 animate-pulse" />
            <span className="text-xs font-semibold text-electric-400 uppercase">
              Promoted
            </span>
          </motion.div>
        )}

        {/* Description bullets */}
        <motion.div className="space-y-2 mb-4">
          {experience.description.slice(0, 3).map((bullet, bulletIdx) => (
            <motion.div
              key={bulletIdx}
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.15 + 0.1 + bulletIdx * 0.05,
                duration: 0.3,
              }}
              viewport={{ once: true }}
              className="flex items-start gap-2"
            >
              <div className="w-1 h-1 rounded-full bg-purple-400 flex-shrink-0 mt-2" />
              <p className="text-xs text-slate-300 leading-relaxed">{bullet}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Technology chips */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.15 + 0.25, duration: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-1.5"
        >
          {experience.technologies.slice(0, 4).map((tech, techIdx) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-medium rounded-full bg-electric-500/10 border border-electric-400/20 text-slate-300"
            >
              {tech}
            </span>
          ))}
          {experience.technologies.length > 4 && (
            <span className="px-2 py-1 text-xs font-medium text-slate-400">
              +{experience.technologies.length - 4}
            </span>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
