"use client";

import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Code2,
  Heart,
  ArrowUpRight,
} from "lucide-react";

interface ContactMethod {
  icon: string;
  label: string;
  value: string;
  href: string;
}

interface ContactCardProps {
  method: ContactMethod;
  index: number;
}

const iconMap = {
  phone: Phone,
  map: MapPin,
  github: Code2,
  linkedin: Heart,
};

export function ContactCard({ method, index }: ContactCardProps) {
  const Icon = iconMap[method.icon as keyof typeof iconMap];
  const isExternal = method.href.startsWith("http");

  return (
    <motion.a
      href={method.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -8,
        boxShadow: "0 20px 40px rgba(0, 217, 255, 0.15)",
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      viewport={{ once: true }}
      className="group relative p-6 rounded-2xl border border-slate-700/30 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md hover:border-electric-400/50 transition-all duration-300 cursor-pointer"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-electric-400/5 to-transparent rounded-2xl" />
      </div>

      <div className="relative z-10 space-y-4">
        {/* Icon */}
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
          className="p-3 w-fit rounded-lg bg-electric-500/10 border border-electric-400/30"
        >
          <Icon size={24} className="text-electric-400" />
        </motion.div>

        {/* Label */}
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {method.label}
          </p>
        </div>

        {/* Value and arrow */}
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold text-slate-200 group-hover:text-electric-400 transition-colors duration-300 break-words">
            {method.value}
          </p>
          <ArrowUpRight
            size={16}
            className="text-electric-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 mt-1"
          />
        </div>
      </div>
    </motion.a>
  );
}
