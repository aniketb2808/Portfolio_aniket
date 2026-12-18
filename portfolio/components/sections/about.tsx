"use client";

import { motion } from "framer-motion";
import { MapPin, Pencil, Calendar, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { BentoTile } from "@/components/ui/bento-tile";
import { Counter } from "@/components/ui/counter";
import { LineReveal } from "@/components/ui/line-reveal";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { interests } from "@/data/interests";

export function About() {
  return (
    <section id="about" className="relative z-10 py-20 md:py-32">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <SectionHeading
          subtitle="Who I Am"
          title="About Me"
          variant="centered"
          className="mb-16"
        />

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-3 gap-6 md:gap-12 mb-20 text-center"
        >
          <Counter value={3} label="Projects Built" delay={0} />
          <Counter value={2} label="Roles Experience" delay={0.1} />
          <Counter value={2026} label="Year Started" delay={0.2} />
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {/* Bio Tile - 2x2 */}
          <BentoTile
            className="md:col-span-2 md:row-span-2"
            delay={0}
          >
            <div className="h-full flex flex-col justify-between">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-electric-400">
                  Full-Stack Developer
                </h3>
                <LineReveal
                  text={profile.bio}
                  delay={0.2}
                  staggerDelay={0.05}
                  className="space-y-4 text-gray-300 leading-relaxed"
                />
              </div>
            </div>
          </BentoTile>

          {/* Currently Building Tile */}
          <BentoTile
            className="relative md:col-span-1"
            delay={0.1}
          >
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <p className="text-sm uppercase tracking-widest text-electric-400 font-semibold mb-2">
                  Currently Building
                </p>
                <h4 className="text-lg md:text-xl font-bold text-white">
                  SnapStore
                </h4>
                <p className="text-sm text-gray-400 mt-2">
                  Desktop app for inventory management
                </p>
              </div>
              <motion.div
                className="w-3 h-3 bg-electric-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
          </BentoTile>

          {/* Location Tile */}
          <BentoTile delay={0.2}>
            <div className="space-y-4">
              <MapPin size={24} className="text-glow-500" />
              <div>
                <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">
                  Location
                </p>
                <h4 className="text-lg font-bold text-white">
                  {profile.location.split(" ").slice(0, 1).join(" ")}
                </h4>
                <p className="text-sm text-gray-400">
                  {profile.location.split(" ").slice(1).join(" ")}
                </p>
              </div>

              {/* Subtle Map Graphic */}
              <svg
                viewBox="0 0 200 100"
                className="w-full h-16 mt-4 opacity-30"
              >
                <circle cx="50" cy="50" r="30" fill="#c084fc" opacity="0.3" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="#c084fc" strokeWidth="1" />
                <circle cx="50" cy="50" r="2" fill="#c084fc" />
              </svg>
            </div>
          </BentoTile>

          {/* Education Tile */}
          <BentoTile delay={0.3}>
            <div className="space-y-3">
              <Calendar size={24} className="text-electric-400" />
              <div>
                <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">
                  Latest Degree
                </p>
                <h4 className="text-lg font-bold text-white mb-1">
                  {education[0].degree}
                </h4>
                <p className="text-sm text-gray-400">
                  {education[0].field}
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  {education[0].institution} · {education[0].score}
                </p>
              </div>
            </div>
          </BentoTile>

          {/* Interests Tile */}
          <BentoTile
            className="md:col-span-2"
            delay={0.4}
          >
            <div>
              <p className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-6">
                Personal Interests
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {interests.map((interest, i) => (
                  <motion.div
                    key={interest.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-lg bg-gradient-to-br from-electric-400/5 to-glow-500/5 border border-electric-400/10 text-center group hover:border-electric-400/30 transition-all"
                  >
                    <motion.div
                      className="text-2xl mb-2"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                    >
                      {interest.name === "Drawing" && "✏️"}
                      {interest.name === "Event Management" && "🎯"}
                      {interest.name === "Travelling & Exploring" && "✈️"}
                    </motion.div>
                    <p className="text-sm font-medium text-gray-300 group-hover:text-electric-400 transition-colors">
                      {interest.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </BentoTile>
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
          className="rounded-2xl border border-electric-400/10 bg-gradient-to-r from-electric-400/5 via-transparent to-glow-500/5 backdrop-blur-md p-8 md:p-12"
        >
          <div className="flex items-start gap-4 mb-6">
            <Zap size={28} className="text-electric-400 flex-shrink-0" />
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">
                What I Value
              </h3>
              <LineReveal
                text="Building production-grade applications that solve real problems. Clean code, thoughtful architecture, and seamless user experiences. I thrive when collaborating with talented teams and learning new technologies.\n\nOwning features end-to-end, from database design to polished UI, while maintaining an obsession with performance and accessibility."
                delay={0.2}
                staggerDelay={0.05}
                className="space-y-4 text-gray-300 leading-relaxed"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
