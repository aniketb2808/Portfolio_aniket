"use client";

import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { skills } from "@/data/skills";
import { education } from "@/data/education";
import { projects } from "@/data/projects";
import { Download, Mail, Phone, MapPin, Code2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ResumePage() {
  const handlePrintPDF = () => {
    // Open print dialog
    window.print();
  };

  const handleDownloadPDF = () => {
    // For now, trigger print dialog which can save as PDF
    // In production, you could use a library like jsPDF or puppeteer
    window.open("/resume.pdf", "_blank");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header with navigation & download button */}
      <div className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {profile.name}
            </h1>
            <p className="text-sm text-slate-600">{profile.title}</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handlePrintPDF}
              className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors font-medium text-sm flex items-center gap-2"
            >
              🖨️ Print
            </button>
            <a
              href="/resume.pdf"
              download="Aniket_Barapatre_Resume.pdf"
              className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors font-medium text-sm flex items-center gap-2"
            >
              <Download size={16} />
              Download PDF
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Contact Info */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border-b-2 border-slate-200 pb-6"
        >
          <div className="flex flex-wrap gap-6 text-sm">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <Mail size={16} />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <Phone size={16} />
              {profile.phone}
            </a>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin size={16} />
              {profile.location}
            </div>
            <a
              href={profile.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <Code2 size={16} />
              {profile.github.handle}
            </a>
          </div>
        </motion.section>

        {/* Professional Summary */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-2"
        >
          <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider">
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {profile.bio}
          </p>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider">
            Experience
          </h2>
          {experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
              className="border-l-4 border-blue-500 pl-4"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-slate-900">{exp.position}</h3>
                  <p className="text-sm text-slate-600">{exp.company}</p>
                </div>
                <div className="text-right text-sm text-slate-600">
                  <p>
                    {exp.startDate} – {exp.endDate || "Present"}
                  </p>
                  <p className="text-xs">{exp.location}</p>
                </div>
              </div>
              <ul className="text-sm text-slate-700 space-y-1 mb-3">
                {exp.description.map((desc, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-blue-500 flex-shrink-0">•</span>
                    <span>{desc}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* Projects */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider">
            Featured Projects
          </h2>
          {projects.map((proj, idx) => (
            <motion.div
              key={proj.slug}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
              className="border-l-4 border-purple-500 pl-4"
            >
              <h3 className="font-bold text-slate-900">{proj.title}</h3>
              <p className="text-sm text-slate-700 mb-2">{proj.tagline}</p>
              <div className="flex flex-wrap gap-1">
                {proj.stack?.slice(0, 6).map((tech: string) => (
                  <span
                    key={tech}
                    className="inline-block px-2 py-1 bg-slate-100 text-slate-700 rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="space-y-3"
        >
          <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider">
            Technical Skills
          </h2>
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + idx * 0.05 }}
            >
              <div className="flex gap-4">
                <div className="font-semibold text-slate-900 w-32 flex-shrink-0">
                  {skillGroup.category}
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 bg-slate-100 text-slate-700 rounded text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* Education */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="space-y-3"
        >
          <h2 className="text-xl font-bold text-slate-900 uppercase tracking-wider">
            Education
          </h2>
          {education
            .sort((a, b) => parseInt(b.startDate) - parseInt(a.startDate))
            .map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + idx * 0.05 }}
                className="border-l-4 border-green-500 pl-4"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900">{edu.degree}</h3>
                    <p className="text-sm text-slate-600">{edu.field}</p>
                    <p className="text-sm text-slate-600">{edu.institution}</p>
                  </div>
                  <div className="text-right text-sm text-slate-600">
                    <p className="font-semibold">{edu.score}</p>
                    <p className="text-xs">
                      {edu.startDate} – {edu.endDate}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
        </motion.section>

        {/* Print-only footer */}
        <div className="hidden print:block mt-12 pt-6 border-t-2 border-slate-200 text-center text-xs text-slate-600">
          <p>
            For the latest version of this resume and portfolio, visit:{" "}
            <a href="https://aniket-portfolio.com" className="text-blue-600">
              aniket-portfolio.com
            </a>
          </p>
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body {
            background: white;
            margin: 0;
            padding: 0;
          }
          .sticky {
            position: static;
          }
          button, a[download] {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
