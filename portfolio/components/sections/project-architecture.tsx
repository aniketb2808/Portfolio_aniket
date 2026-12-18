"use client";

import { motion } from "framer-motion";

interface ProjectArchitectureProps {
  slug: string;
}

export function ProjectArchitecture({ slug }: ProjectArchitectureProps) {
  const architectures = {
    invoiceflow: {
      title: "InvoiceFlow Architecture",
      description: "Multi-tenant SaaS with scalable cloud deployment",
      stages: [
        { label: "Next.js", color: "#00d9ff", delay: 0 },
        { label: "Express API", color: "#00d9ff", delay: 0.1 },
        { label: "Prisma ORM", color: "#c084fc", delay: 0.2 },
        { label: "MySQL", color: "#c084fc", delay: 0.3 },
        { label: "VPS (Nginx)", color: "#00b8e6", delay: 0.4 },
        { label: "PM2", color: "#00b8e6", delay: 0.5 },
      ],
    },
    silverleaf: {
      title: "SilverLeaf Architecture",
      description: "Full-stack lab management system with multi-role access",
      stages: [
        { label: "React/Vite", color: "#00d9ff", delay: 0 },
        { label: "Express API", color: "#00d9ff", delay: 0.1 },
        { label: "JWT + RBAC", color: "#c084fc", delay: 0.2 },
        { label: "Prisma ORM", color: "#c084fc", delay: 0.3 },
        { label: "MySQL", color: "#00b8e6", delay: 0.4 },
        { label: "Utilities", color: "#00b8e6", delay: 0.5 },
      ],
    },
    snapstore: {
      title: "SnapStore Architecture",
      description: "Offline-first desktop application with local database",
      stages: [
        { label: "React/Tauri", color: "#00d9ff", delay: 0 },
        { label: ".NET Backend", color: "#00d9ff", delay: 0.1 },
        { label: "SQLite DB", color: "#c084fc", delay: 0.2 },
        { label: "Local Sync", color: "#c084fc", delay: 0.3 },
        { label: "Windows App", color: "#00b8e6", delay: 0.4 },
        { label: "Offline Ready", color: "#00b8e6", delay: 0.5 },
      ],
    },
  };

  const arch = architectures[slug as keyof typeof architectures];

  if (!arch) {
    return null;
  }

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8">
      {/* Background */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
            {arch.title}
          </h2>
          <p className="text-lg text-slate-300">{arch.description}</p>
        </motion.div>

        {/* Architecture Flow Diagram */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative"
        >
          {/* SVG Connection Lines */}
          <svg
            viewBox="0 0 1200 300"
            className="w-full h-auto mb-8 opacity-20 absolute top-0 left-0 pointer-events-none"
          >
            <defs>
              <linearGradient
                id="lineGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#00d9ff" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
            {arch.stages.map((_, idx) => {
              if (idx === arch.stages.length - 1) return null;
              const x1 = (idx + 0.5) * (1200 / arch.stages.length);
              const x2 = (idx + 1.5) * (1200 / arch.stages.length);
              return (
                <line
                  key={`line-${idx}`}
                  x1={x1}
                  y1="150"
                  x2={x2}
                  y2="150"
                  stroke="url(#lineGradient)"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                />
              );
            })}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#c084fc" />
              </marker>
            </defs>
          </svg>

          {/* Architecture boxes */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 relative z-10">
            {arch.stages.map((stage, idx) => (
              <motion.div
                key={stage.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: stage.delay,
                }}
                viewport={{ once: true }}
                className="group"
              >
                <div
                  className="p-4 rounded-xl border-2 bg-slate-900/80 backdrop-blur-sm text-center hover:scale-105 transition-transform cursor-default h-24 flex items-center justify-center"
                  style={{
                    borderColor: stage.color + "40",
                    boxShadow: `0 0 20px ${stage.color}20`,
                  }}
                >
                  <span
                    className="font-semibold text-sm"
                    style={{ color: stage.color }}
                  >
                    {stage.label}
                  </span>
                </div>

                {/* Animated glow */}
                <motion.div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    boxShadow: `0 0 30px ${stage.color}80`,
                  }}
                  animate={{
                    boxShadow: [
                      `0 0 20px ${stage.color}40`,
                      `0 0 40px ${stage.color}60`,
                      `0 0 20px ${stage.color}40`,
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technical Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 p-8 rounded-2xl border border-electric-400/10 bg-gradient-to-r from-electric-500/5 via-transparent to-purple-500/5 backdrop-blur-md"
        >
          <h3 className="text-xl font-bold text-white mb-4">Architecture Highlights</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {slug === "invoiceflow" && (
              <>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    Multi-tenant data isolation with tenant-specific databases
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    VPS deployment with Nginx reverse proxy and PM2 process management
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    RESTful API with JWT authentication and role-based access
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    Scalable MySQL schema with proper indexing for performance
                  </span>
                </li>
              </>
            )}
            {slug === "silverleaf" && (
              <>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    Role-based access control (Admin, Lab Staff, Doctor)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    JWT authentication with secure password hashing (bcryptjs)
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    Automated workflows with Nodemailer email notifications
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    PDF report generation using jsPDF for lab test results
                  </span>
                </li>
              </>
            )}
            {slug === "snapstore" && (
              <>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    Fully offline-first architecture with local SQLite database
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    Desktop app via Tauri with native Windows performance
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    .NET backend for business logic and data management
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-electric-400 font-bold">→</span>
                  <span className="text-slate-300">
                    Sync capabilities when connection is available
                  </span>
                </li>
              </>
            )}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
