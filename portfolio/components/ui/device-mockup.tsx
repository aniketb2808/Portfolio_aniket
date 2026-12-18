"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface DeviceMockupProps {
  type: "browser" | "desktop";
  children?: ReactNode;
  title?: string;
  delay?: number;
}

export function BrowserMockup({ title = "localhost:3000", delay = 0 }: Omit<DeviceMockupProps, "type"> & { type?: "browser" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="w-full bg-slate-950 rounded-lg overflow-hidden shadow-2xl border border-slate-800"
    >
      {/* Browser chrome */}
      <div className="bg-gradient-to-b from-slate-800 to-slate-900 p-3 space-y-2">
        {/* Address bar section */}
        <div className="flex items-center gap-2 bg-slate-900 rounded px-3 py-2">
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex-1 text-xs text-slate-400 font-mono text-center">
            {title}
          </div>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 px-2">
          <div className="px-3 py-1.5 bg-slate-800 rounded-t text-xs text-slate-300 border-b border-slate-700">
            Portfolio
          </div>
          <div className="px-3 py-1.5 text-xs text-slate-500">+</div>
        </div>
      </div>

      {/* Content area */}
      <div className="bg-slate-900 aspect-video flex items-center justify-center relative overflow-hidden">
        {/* Placeholder with gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-electric-500/10 via-slate-900 to-purple-500/10" />
        <div className="relative z-10 text-center">
          <div className="text-sm text-slate-400 mb-2">Web App Preview</div>
          <div className="text-xs text-slate-500 font-mono">Screenshot • TODO</div>
        </div>
      </div>
    </motion.div>
  );
}

export function DesktopMockup({ title = "SnapStore", delay = 0 }: Omit<DeviceMockupProps, "type"> & { type?: "desktop" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="w-full bg-slate-950 rounded-t-xl overflow-hidden shadow-2xl"
    >
      {/* Window chrome */}
      <div className="bg-gradient-to-b from-slate-700 to-slate-800 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-xs text-slate-300 font-semibold">{title}</span>
        </div>
      </div>

      {/* Content area */}
      <div className="bg-slate-900 aspect-video flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-slate-900 to-cyan-500/10" />
        <div className="relative z-10 text-center">
          <div className="text-sm text-slate-400 mb-2">Desktop App Preview</div>
          <div className="text-xs text-slate-500 font-mono">Screenshot • TODO</div>
        </div>
      </div>

      {/* Taskbar simulation */}
      <div className="bg-slate-950 h-8 border-t border-slate-800 flex items-center px-2">
        <div className="flex gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={`h-1 rounded-full ${i === 0 ? "w-6 bg-blue-500" : "w-2 bg-slate-600"}`}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function DeviceMockup({ type, children, title, delay = 0 }: DeviceMockupProps) {
  if (type === "browser") {
    return <BrowserMockup title={title} delay={delay} />;
  }
  return <DesktopMockup title={title} delay={delay} />;
}
