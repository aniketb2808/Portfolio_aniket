"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const roles = [
  "Full-Stack Developer",
  "React & Next.js Specialist",
  "Node.js & Prisma Expert",
];

export function RotatingRoles() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-gray-300">
      <motion.span
        key={currentRoleIndex}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.5 }}
      >
        {roles[currentRoleIndex]}
      </motion.span>
      <span className="text-electric-400">·</span>
    </div>
  );
}
