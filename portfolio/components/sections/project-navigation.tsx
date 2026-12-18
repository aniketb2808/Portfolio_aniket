"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ProjectNavigationProps {
  previousProject: Project | null;
  nextProject: Project | null;
}

export function ProjectNavigation({
  previousProject,
  nextProject,
}: ProjectNavigationProps) {
  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8 border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Previous Project */}
          {previousProject ? (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link href={`/projects/${previousProject.slug}`}>
                <div className="group cursor-pointer p-6 rounded-xl border border-slate-700/30 hover:border-electric-400/30 transition-all duration-300 hover:bg-slate-900/50">
                  <div className="flex items-center gap-2 mb-3 text-sm text-slate-400 group-hover:text-electric-400 transition-colors">
                    <ArrowLeft size={16} />
                    Previous Project
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-electric-400 transition-colors">
                    {previousProject.title}
                  </h3>
                  <p className="text-slate-400 text-sm">
                    {previousProject.tagline}
                  </p>
                </div>
              </Link>
            </motion.div>
          ) : (
            <div />
          )}

          {/* Next Project */}
          {nextProject ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="md:col-start-2"
            >
              <Link href={`/projects/${nextProject.slug}`}>
                <div className="group cursor-pointer p-6 rounded-xl border border-slate-700/30 hover:border-electric-400/30 transition-all duration-300 hover:bg-slate-900/50 text-right">
                  <div className="flex items-center justify-end gap-2 mb-3 text-sm text-slate-400 group-hover:text-electric-400 transition-colors">
                    Next Project
                    <ArrowRight size={16} />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-electric-400 transition-colors">
                    {nextProject.title}
                  </h3>
                  <p className="text-slate-400 text-sm">
                    {nextProject.tagline}
                  </p>
                </div>
              </Link>
            </motion.div>
          ) : (
            <div />
          )}
        </div>

        {/* Back to projects link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-electric-500/20 to-purple-500/20 border border-electric-400/30 text-electric-400 hover:border-electric-400/60 font-semibold transition-all group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            Back to All Projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
