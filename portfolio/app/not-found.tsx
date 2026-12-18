"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Home, Mail } from "lucide-react";

export default function NotFound() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  // Floating animation for 404 text
  const floatVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main content */}
      <motion.div
        className="relative z-10 text-center max-w-2xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 404 Text with floating animation */}
        <motion.div variants={itemVariants}>
          <motion.div
            className="text-9xl md:text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-4 leading-none"
            variants={floatVariants}
            animate="animate"
          >
            404
          </motion.div>
        </motion.div>

        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          variants={itemVariants}
        >
          Page Not Found
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-lg text-slate-300 mb-8 max-w-md mx-auto leading-relaxed"
          variants={itemVariants}
        >
          Oops! It looks like you wandered into uncharted territory. The page
          you're looking for doesn't exist or has been moved.
        </motion.p>

        {/* Animated divider */}
        <motion.div
          className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mb-8 rounded-full"
          variants={itemVariants}
          animate={{
            scaleX: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-cyan-400 to-cyan-500 text-slate-950 font-semibold hover:shadow-lg hover:shadow-cyan-400/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <Home size={20} />
            Back to Home
          </Link>

          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-purple-400 text-purple-200 font-semibold hover:bg-purple-400/10 transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            <Mail size={20} />
            Contact Me
          </Link>
        </motion.div>

        {/* Additional helpful text */}
        <motion.div
          className="mt-12 pt-8 border-t border-slate-700/50"
          variants={itemVariants}
        >
          <p className="text-sm text-slate-400 mb-4">
            Or check out these popular sections:
          </p>
          <motion.div
            className="flex flex-wrap gap-3 justify-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { label: "Portfolio", href: "/#projects" },
              { label: "Resume", href: "/resume" },
              { label: "About", href: "/#about" },
              { label: "Skills", href: "/#skills" },
            ].map((link) => (
              <motion.div key={link.href} variants={itemVariants}>
                <Link
                  href={link.href}
                  className="inline-block px-4 py-2 rounded-lg bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-cyan-300 transition-all duration-300 text-sm font-medium border border-slate-700/50 hover:border-cyan-400/50"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Floating particles animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full"
            animate={{
              y: [-100, 500, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
            style={{
              top: `${i * 20}%`,
              left: `${i * 25}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
