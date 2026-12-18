"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/projects";

interface ProjectOverviewProps {
  project: Project;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Overview card 1: Problem */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-100px" }}
            className="rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md p-8 group hover:border-electric-400/30 transition-all duration-300"
          >
            <div
              className="w-12 h-12 rounded-lg mb-6 flex items-center justify-center font-bold text-white text-xl"
              style={{ backgroundColor: project.accentColor + "20" }}
            >
              💭
            </div>
            <h3 className="text-xl font-bold text-white mb-3">The Problem</h3>
            <p className="text-slate-300 leading-relaxed">{project.problem}</p>
          </motion.div>

          {/* Overview card 2: Solution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md p-8 group hover:border-electric-400/30 transition-all duration-300"
          >
            <div
              className="w-12 h-12 rounded-lg mb-6 flex items-center justify-center font-bold text-white text-xl"
              style={{ backgroundColor: project.accentColor + "20" }}
            >
              💡
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Solution</h3>
            <p className="text-slate-300 leading-relaxed">{project.solution}</p>
          </motion.div>

          {/* Overview card 3: Impact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            className="rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md p-8 group hover:border-electric-400/30 transition-all duration-300"
          >
            <div
              className="w-12 h-12 rounded-lg mb-6 flex items-center justify-center font-bold text-white text-xl"
              style={{ backgroundColor: project.accentColor + "20" }}
            >
              🚀
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Impact</h3>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-electric-400 font-bold">✓</span>
                <span>Production-grade solution</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-electric-400 font-bold">✓</span>
                <span>Full-stack implementation</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-electric-400 font-bold">✓</span>
                <span>Real-world deployment</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
