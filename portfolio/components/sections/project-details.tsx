"use client";

import { motion } from "framer-motion";
import { Project } from "@/data/projects";

interface ProjectDetailsProps {
  project: Project;
}

const featureIcons = [
  "🎯",
  "🔐",
  "⚡",
  "📊",
  "🔄",
  "📱",
  "🌐",
  "💾",
  "🛠️",
  "✅",
];

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Key Features
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.features.map((feature, idx) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                }}
                viewport={{ once: true, margin: "-100px" }}
                className="group p-6 rounded-xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-sm hover:border-electric-400/30 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
                    {featureIcons[idx % featureIcons.length]}
                  </div>
                  <p className="text-slate-300 leading-relaxed">{feature}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">
            Technology Stack
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {project.stack.map((tech, idx) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                }}
                viewport={{ once: true, margin: "-100px" }}
                className="p-4 rounded-lg border border-electric-400/10 bg-gradient-to-br from-electric-500/5 to-purple-500/5 hover:border-electric-400/30 transition-all group cursor-default"
              >
                <p className="text-sm font-medium text-slate-300 group-hover:text-electric-400 transition-colors text-center">
                  {tech}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
