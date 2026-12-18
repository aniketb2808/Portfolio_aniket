"use client";

import { motion } from "framer-motion";
import { education } from "@/data/education";
import { SectionHeading } from "@/components/ui/section-heading";
import { BookOpen, GraduationCap } from "lucide-react";

export function Education() {
  // Sort education in reverse chronological order (MCA first)
  const sortedEducation = [...education].sort((a, b) => {
    const startA = parseInt(a.startDate);
    const startB = parseInt(b.startDate);
    return startB - startA;
  });

  return (
    <section id="education" className="relative py-20 md:py-32 px-4 md:px-8">
      {/* Background gradient elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-20">
          <SectionHeading
            subtitle="Learning Journey"
            title="Education"
            description="From chemistry to code—a continuous journey of learning and growth"
          />
        </div>

        {/* Journey statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 p-6 md:p-8 rounded-2xl border border-electric-400/10 bg-gradient-to-r from-electric-500/5 via-transparent to-purple-500/5 backdrop-blur-md"
        >
          <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
            <span className="text-electric-400 font-semibold">Chemistry</span>
            {" → "}
            <span className="text-electric-400 font-semibold">MCA</span>
            {" → "}
            <span className="text-electric-400 font-semibold">Professional Software Engineer</span>
          </p>
          <p className="text-sm text-slate-400 mt-3">
            A journey from understanding molecular structures to architecting scalable systems. Each step building the foundation for the next.
          </p>
        </motion.div>

        {/* Education cards - Stepped/Stacking layout */}
        <div className="relative space-y-6 md:space-y-8">
          {/* Timeline line (desktop only) */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-electric-400/20 via-electric-400/50 to-electric-400/20" />

          {sortedEducation.map((edu, idx) => {
            const isMCA = edu.id === "mca";
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative ${
                  isMCA ? "md:scale-105 md:z-10" : ""
                }`}
              >
                {/* Desktop alternating layout */}
                <div
                  className={`hidden md:grid md:grid-cols-2 gap-8 items-center ${
                    !isLeft ? "flex flex-row-reverse" : ""
                  }`}
                >
                  {/* Left side spacer or card */}
                  <div className={isLeft ? "col-start-1" : "col-start-2"}>
                    {isLeft && (
                      <EducationCard education={edu} isMCA={isMCA} index={idx} />
                    )}
                  </div>

                  {/* Timeline node */}
                  <div className="flex justify-center">
                    <motion.div
                      animate={
                        isMCA
                          ? {
                              scale: [1, 1.5, 1],
                              boxShadow: [
                                "0 0 0 0 rgba(0, 217, 255, 0.4)",
                                "0 0 0 20px rgba(0, 217, 255, 0)",
                              ],
                            }
                          : {}
                      }
                      transition={{
                        duration: 2,
                        repeat: isMCA ? Infinity : 0,
                      }}
                      className={`w-4 h-4 rounded-full border-2 ${
                        isMCA
                          ? "bg-electric-400 border-electric-400 shadow-lg shadow-electric-400"
                          : "bg-slate-700 border-slate-600"
                      }`}
                    />
                  </div>

                  {/* Right side spacer or card */}
                  <div className={!isLeft ? "col-start-1" : "col-start-2"}>
                    {!isLeft && (
                      <EducationCard education={edu} isMCA={isMCA} index={idx} />
                    )}
                  </div>
                </div>

                {/* Mobile stacking layout */}
                <div className="md:hidden">
                  <EducationCard education={edu} isMCA={isMCA} index={idx} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Learning highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-20 p-8 md:p-12 rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md"
        >
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <BookOpen size={28} className="text-electric-400" />
            Key Learning Areas
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-electric-400">
                Academic Foundation
              </h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">▸</span>
                  <span>Chemistry: Molecular structures and analytical thinking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">▸</span>
                  <span>Science foundation: Problem-solving and logical reasoning</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-electric-400">
                Professional Growth
              </h4>
              <ul className="space-y-2 text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">▸</span>
                  <span>MCA: Full-stack development & system architecture</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold">▸</span>
                  <span>Industry experience: Production-grade applications</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface EducationCardProps {
  education: (typeof education)[0];
  isMCA: boolean;
  index: number;
}

function EducationCard({ education: edu, isMCA, index }: EducationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative rounded-2xl border backdrop-blur-md p-6 md:p-8 overflow-hidden transition-all duration-300 ${
        isMCA
          ? "border-electric-400/50 bg-gradient-to-br from-electric-500/10 via-slate-900/50 to-purple-500/10 shadow-lg shadow-electric-400/20 hover:shadow-xl hover:shadow-electric-400/30"
          : "border-slate-700/30 bg-gradient-to-br from-slate-900/50 to-slate-900/20 hover:border-electric-400/30 hover:bg-slate-900/60"
      }`}
    >
      {/* Glow effect for MCA */}
      {isMCA && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-electric-400/5 to-transparent" />
        </div>
      )}

      <div className="relative z-10 space-y-4">
        {/* Header with icon and badge */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 flex-1">
            <div
              className={`p-3 rounded-lg flex-shrink-0 ${
                isMCA
                  ? "bg-electric-500/20"
                  : "bg-slate-800/50"
              }`}
            >
              <GraduationCap
                size={24}
                className={isMCA ? "text-electric-400" : "text-slate-400"}
              />
            </div>
            <div>
              <h3 className={`text-xl font-bold ${
                isMCA ? "text-electric-400" : "text-white"
              }`}>
                {edu.degree}
              </h3>
              <p className="text-sm text-slate-400">{edu.field}</p>
            </div>
          </div>

          {/* Score badge */}
          {edu.score && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              viewport={{ once: true }}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                isMCA
                  ? "bg-electric-500/20 text-electric-400 border border-electric-400/30"
                  : "bg-slate-800/50 text-slate-300 border border-slate-700/30"
              }`}
            >
              {edu.score}
            </motion.div>
          )}
        </div>

        {/* Institution and location */}
        <div className="space-y-1">
          <p className="text-sm font-semibold text-white">{edu.institution}</p>
          <p className="text-xs text-slate-400">{edu.location}</p>
        </div>

        {/* Duration */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="inline-block w-1 h-1 rounded-full bg-slate-600" />
          {edu.startDate} – {edu.endDate}
        </div>

        {/* Focus/Details for MCA */}
        {isMCA && edu.focus && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            viewport={{ once: true }}
            className="pt-4 border-t border-electric-400/20"
          >
            <p className="text-sm font-semibold text-electric-400 mb-2">
              {edu.focus}
            </p>
            {edu.details && (
              <ul className="space-y-2">
                {edu.details.map((detail, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.1 + 0.4 + idx * 0.05,
                    }}
                    viewport={{ once: true }}
                    className="flex items-start gap-2 text-xs text-slate-300"
                  >
                    <span className="text-electric-400 font-bold">▸</span>
                    <span>{detail}</span>
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
