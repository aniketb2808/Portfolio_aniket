"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { X } from "lucide-react";
import { BrowserMockup, DesktopMockup } from "./device-mockup";

interface ProjectDetailProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectDetail({ project, isOpen, onClose }: ProjectDetailProps) {
  if (!project) return null;

  const isWebApp = project.slug !== "snapstore";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[90vw] md:max-w-5xl max-h-[90vh] bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-900 border border-electric-400/10 rounded-2xl overflow-hidden z-50"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-50 p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 transition-colors"
            >
              <X size={24} className="text-slate-400 hover:text-white" />
            </button>

            {/* Content */}
            <div className="overflow-y-auto max-h-[90vh] p-6 md:p-12">
              {/* Header */}
              <div className="mb-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider border border-electric-400/50 bg-electric-500/10 text-electric-400"
                >
                  {project.status}
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-4xl md:text-5xl font-bold text-white mb-3"
                >
                  {project.title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-slate-300"
                >
                  {project.tagline}
                </motion.p>
              </div>

              {/* Two column grid for desktop, single for mobile */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Device mockup */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  {isWebApp ? (
                    <BrowserMockup title={project.slug} />
                  ) : (
                    <DesktopMockup title={project.title} />
                  )}
                </motion.div>

                {/* Details section */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-6"
                >
                  {/* Year and role */}
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">
                      Project Details
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Year</div>
                        <div className="text-2xl font-bold text-white">
                          {project.year}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-slate-400 mb-1">Role</div>
                        <div className="text-sm font-semibold text-electric-400">
                          {project.role}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Problem */}
                  <div>
                    <div className="text-xs uppercase tracking-widest text-electric-400 font-semibold mb-2">
                      Problem
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.problem}
                    </p>
                  </div>

                  {/* Solution */}
                  <div>
                    <div className="text-xs uppercase tracking-widest text-purple-400 font-semibold mb-2">
                      Solution
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Features list */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="mb-8"
              >
                <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-4">
                  Key Features
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((feature, idx) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.35 + idx * 0.05 }}
                      className="flex items-start gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-800"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-electric-400 flex-shrink-0 mt-1.5" />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="text-xs uppercase tracking-widest text-slate-500 font-semibold mb-4">
                  Technology Stack
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech, idx) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + idx * 0.03 }}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-gradient-to-r from-electric-500/10 to-purple-500/10 border border-electric-400/20 text-slate-300 hover:border-electric-400/50 transition-all"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
