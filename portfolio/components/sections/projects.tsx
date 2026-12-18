"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import { ProjectDetail } from "@/components/ui/project-detail";
import { SectionHeading } from "@/components/ui/section-heading";

type FilterOption = "all" | string;

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>("all");

  // Extract unique tech from all projects
  const allTechs = useMemo(() => {
    const techs = new Set<string>();
    projects.forEach((p) => p.stack.forEach((t) => techs.add(t)));
    return Array.from(techs).sort();
  }, []);

  // Filter projects based on selected tech
  const filteredProjects = useMemo(() => {
    if (selectedFilter === "all") return projects;
    return projects.filter((p) => p.stack.includes(selectedFilter as string));
  }, [selectedFilter]);

  const selectedProjectData = projects.find((p) => p.slug === selectedProject);

  return (
    <section id="projects" className="relative py-20 md:py-32 px-4 md:px-8">
      {/* Background gradient elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 -translate-x-1/2 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20">
          <SectionHeading
            subtitle="Crafted with Care"
            title="Featured Projects"
            description="Production-grade applications built with modern tech stacks, deployed to real users"
          />
        </div>

        {/* Tech filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-wrap gap-2 md:gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedFilter("all")}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
              selectedFilter === "all"
                ? "bg-electric-500/30 border border-electric-400/50 text-electric-300"
                : "bg-slate-900/50 border border-slate-700/50 text-slate-400 hover:border-slate-600"
            }`}
          >
            All Projects
          </motion.button>

          {allTechs.map((tech, idx) => (
            <motion.button
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedFilter(tech)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                selectedFilter === tech
                  ? "bg-purple-500/30 border border-purple-400/50 text-purple-300"
                  : "bg-slate-900/50 border border-slate-700/50 text-slate-400 hover:border-slate-600"
              }`}
            >
              {tech}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid with AnimatePresence */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.1,
                }}
                layout
              >
                <ProjectCard
                  project={project}
                  index={idx}
                  isFeatured={project.slug === "invoiceflow"}
                  onViewClick={() => setSelectedProject(project.slug)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-slate-400 text-lg">
              No projects match the selected filter.
            </p>
          </motion.div>
        )}

        {/* CTA section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-electric-400/10 bg-gradient-to-r from-electric-500/5 via-transparent to-purple-500/5 backdrop-blur-md p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Interested in seeing more?
          </h3>
          <p className="text-slate-300 mb-6">
            Check out my GitHub for additional projects, contributions, and experiments.
          </p>
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-electric-500/20 to-purple-500/20 border border-electric-400/30 text-electric-400 hover:border-electric-400/60 font-semibold transition-all"
          >
            Explore on GitHub →
          </motion.a>
        </motion.div>
      </div>

      {/* Project detail modal */}
      <ProjectDetail
        project={selectedProjectData ?? null}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
