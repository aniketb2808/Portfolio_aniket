"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { ChevronDown } from "lucide-react";

interface ProjectHeroProps {
  project: Project;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: project.accentColor }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-15"
          style={{ backgroundColor: project.accentColor }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 md:px-8 text-center">
        {/* Year badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-6 px-4 py-2 rounded-full bg-gradient-to-r from-electric-500/20 to-purple-500/20 border border-electric-400/30 text-sm font-semibold text-electric-400"
        >
          {project.year}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          {project.title}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto"
        >
          {project.tagline}
        </motion.p>

        {/* Meta info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-12"
        >
          <div>
            <div className="text-sm text-slate-400 mb-1">Status</div>
            <div
              className="text-lg font-semibold"
              style={{ color: project.accentColor }}
            >
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Role</div>
            <div className="text-lg font-semibold text-white">
              {project.role}
            </div>
          </div>
          <div>
            <div className="text-sm text-slate-400 mb-1">Type</div>
            <div className="text-lg font-semibold text-white">
              {project.slug === "snapstore" ? "Desktop App" : "Web App"}
            </div>
          </div>
        </motion.div>

        {/* Featured tech */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mb-16"
        >
          {project.stack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1.5 text-xs font-medium rounded-full bg-electric-500/10 border border-electric-400/30 text-slate-300"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 5 && (
            <span className="px-3 py-1.5 text-xs font-medium text-slate-400">
              +{project.stack.length - 5} more
            </span>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown size={24} className="text-slate-400" />
      </motion.div>
    </section>
  );
}
