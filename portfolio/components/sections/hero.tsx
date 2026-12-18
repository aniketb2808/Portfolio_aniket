"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Code2, Heart, Download, ArrowRight } from "lucide-react";
import { SplitText } from "@/components/ui/split-text";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Marquee } from "@/components/ui/marquee";
import { profile } from "@/data/profile";
import { RotatingRoles } from "./rotating-roles";
import { Suspense } from "react";

// Lazy load 3D scene
const HeroScene = dynamic(
  () => import("@/components/three/hero-scene").then((mod) => mod.HeroScene),
  {
    ssr: false,
    loading: () => <HeroSceneFallback />,
  }
);

function HeroSceneFallback() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-electric-400/20 via-transparent to-glow-500/10" />
  );
}

export function Hero() {
  const coreSkills = [
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "Prisma",
    "MySQL",
    "Tailwind CSS",
    "Tauri",
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden pt-24 md:pt-32 pb-16"
      >
        {/* 3D Background */}
        <div className="absolute inset-0 opacity-50 md:opacity-100">
          <Suspense fallback={<HeroSceneFallback />}>
            <HeroScene />
          </Suspense>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 h-[calc(100vh-200px)] flex flex-col justify-center">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-8 flex items-center gap-2 text-sm md:text-base text-gray-400"
            >
              <span className="inline-block w-8 h-0.5 bg-gradient-to-r from-electric-400 to-transparent" />
              <span>
                Associate Software Engineer
                <span className="text-electric-400 mx-1">·</span>
                Pune
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
                <SplitText
                  text={`${profile.name}`}
                  delay={0.3}
                  staggerDelay={0.05}
                  className="block mb-4"
                />

                {/* Gradient Shimmer Word */}
                <motion.span
                  className="inline-block relative"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                >
                  <span className="bg-gradient-to-r from-electric-400 via-glow-500 to-electric-400 bg-clip-text text-transparent animate-pulse">
                    Developer
                  </span>

                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    animate={{
                      x: ["0%", "100%", "0%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(90deg, transparent, black, transparent)",
                      maskImage:
                        "linear-gradient(90deg, transparent, black, transparent)",
                    }}
                  />
                </motion.span>
              </h1>
            </motion.div>

            {/* Rotating Roles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-12 flex items-center gap-3 h-8"
            >
              <RotatingRoles />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-12 flex-wrap"
            >
              <MagneticButton
                variant="primary"
                href="#projects"
                className="flex items-center gap-2 group"
              >
                View Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                variant="outline"
                href={profile.resumeUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Download size={16} />
                Download Resume
              </MagneticButton>

              {/* Social Icons */}
              <div className="flex gap-2">
                <motion.a
                  href={profile.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  data-cursor="GitHub"
                  className="p-3 rounded-full bg-gray-900/50 border border-electric-400/20 hover:bg-electric-400/10 hover:border-electric-400/50 transition-all"
                  aria-label="GitHub"
                >
                  <Code2 size={18} className="text-electric-400" />
                </motion.a>

                <motion.a
                  href={profile.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  data-cursor="LinkedIn"
                  className="p-3 rounded-full bg-gray-900/50 border border-glow-500/20 hover:bg-glow-500/10 hover:border-glow-500/50 transition-all"
                  aria-label="LinkedIn"
                >
                  <Heart size={18} className="text-glow-500" />
                </motion.a>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-base md:text-lg text-gray-300 max-w-2xl leading-relaxed"
            >
              {profile.bio}
            </motion.p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-500 uppercase tracking-widest">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 border border-electric-400/30 rounded-full flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-electric-400 rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Tech Stack Marquee */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 py-12 md:py-16 border-t border-b border-electric-400/10 bg-gradient-to-r from-electric-400/5 via-transparent to-glow-500/5"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-6">
            <span className="text-sm uppercase tracking-widest text-gray-500">
              Core Tech Stack
            </span>
          </div>

          <Marquee speed={40} pauseOnHover className="mask-gradient">
            {coreSkills.map((skill) => (
              <motion.span
                key={skill}
                className="inline-block px-4 py-2 rounded-full bg-electric-400/10 border border-electric-400/30 text-electric-400 font-medium whitespace-nowrap mx-2"
                whileHover={{ scale: 1.05, borderColor: "#00d9ff" }}
              >
                {skill}
              </motion.span>
            ))}
          </Marquee>
        </div>
      </motion.section>
    </>
  );
}
