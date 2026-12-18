"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactCard } from "@/components/ui/contact-card";
import { ContactForm } from "@/components/ui/contact-form";
import { Mail, Copy, Check } from "lucide-react";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const contactMethods = [
    {
      icon: "phone",
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone}`,
    },
    {
      icon: "map",
      label: "Location",
      value: profile.location,
      href: "#",
    },
    {
      icon: "github",
      label: "GitHub",
      value: profile.github.handle,
      href: profile.github.url,
    },
    {
      icon: "linkedin",
      label: "LinkedIn",
      value: profile.linkedin.handle,
      href: profile.linkedin.url,
    },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-32 px-4 md:px-8">
      {/* Background gradient elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Headline with marquee effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 overflow-hidden">
            <motion.span
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="inline-block"
            >
              Let&apos;s build
            </motion.span>
            <br />
            <motion.span
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-400 to-purple-400">
                something amazing
              </span>
            </motion.span>
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-slate-400 max-w-2xl"
          >
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </motion.p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-20 flex flex-col sm:flex-row gap-4 items-start"
        >
          <MagneticButton
            href={`mailto:${profile.email}`}
            variant="primary"
            className="text-lg px-8 py-4"
          >
            <Mail size={20} className="inline mr-2" />
            Email me
          </MagneticButton>

          <button
            onClick={handleCopyEmail}
            className="px-8 py-4 rounded-lg border border-electric-400/50 text-electric-400 hover:bg-electric-400/10 transition-all duration-300 font-medium flex items-center gap-2 group"
          >
            {copied ? (
              <>
                <Check size={20} className="text-green-400" />
                <span className="text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <Copy size={20} />
                <span>Copy email</span>
              </>
            )}
          </button>

          {/* Availability badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="sm:ml-auto flex items-center gap-3 px-6 py-3 rounded-full border border-electric-400/30 bg-electric-400/5 backdrop-blur-md"
          >
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                opacity: [1, 0.5, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="w-3 h-3 rounded-full bg-green-400 shadow-lg shadow-green-400"
            />
            <span className="text-sm font-medium text-slate-200">
              Available for projects
            </span>
          </motion.div>
        </motion.div>

        {/* Contact Methods Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-20"
        >
          {contactMethods.map((method, idx) => (
            <ContactCard key={method.label} method={method} index={idx} />
          ))}
        </motion.div>

        {/* Contact Form (Optional) */}
        <ContactForm />
      </div>
    </section>
  );
}
