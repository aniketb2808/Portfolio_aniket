"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

// Form schema with Zod
const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters"),
  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters")
    .max(100, "Subject must be less than 100 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(5000, "Message must be less than 5000 characters"),
  // Honeypot field (should remain empty)
  phone: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Check honeypot
    if (data.phone) {
      console.log("Honeypot triggered");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

      if (!web3formsKey) {
        throw new Error("Web3Forms key not configured");
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          from_name: data.name,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitStatus("success");
        reset();
        setTimeout(() => setSubmitStatus("idle"), 5000);
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "An error occurred"
      );
      console.error("Form submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // If Web3Forms key is not configured, show a note
  const showForm =
    typeof process.env.NEXT_PUBLIC_WEB3FORMS_KEY !== "undefined" &&
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY !== "";

  if (!showForm) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      viewport={{ once: true, margin: "-100px" }}
      className="max-w-2xl mx-auto p-8 md:p-12 rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md"
    >
      <h3 className="text-2xl font-bold text-white mb-6">Send me a message</h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name field */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            Name
          </label>
          <input
            {...register("name")}
            type="text"
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/30 text-slate-100 placeholder-slate-500 focus:border-electric-400 focus:outline-none focus:ring-1 focus:ring-electric-400/20 transition-all duration-300"
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
          )}
        </motion.div>

        {/* Email field */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          viewport={{ once: true }}
        >
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            Email
          </label>
          <input
            {...register("email")}
            type="email"
            placeholder="your.email@example.com"
            className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/30 text-slate-100 placeholder-slate-500 focus:border-electric-400 focus:outline-none focus:ring-1 focus:ring-electric-400/20 transition-all duration-300"
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
          )}
        </motion.div>

        {/* Subject field */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            Subject
          </label>
          <input
            {...register("subject")}
            type="text"
            placeholder="Project inquiry"
            className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/30 text-slate-100 placeholder-slate-500 focus:border-electric-400 focus:outline-none focus:ring-1 focus:ring-electric-400/20 transition-all duration-300"
          />
          {errors.subject && (
            <p className="text-red-400 text-xs mt-1">
              {errors.subject.message}
            </p>
          )}
        </motion.div>

        {/* Message field */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          viewport={{ once: true }}
        >
          <label className="block text-sm font-semibold text-slate-200 mb-2">
            Message
          </label>
          <textarea
            {...register("message")}
            placeholder="Tell me about your project..."
            rows={5}
            className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-700/30 text-slate-100 placeholder-slate-500 focus:border-electric-400 focus:outline-none focus:ring-1 focus:ring-electric-400/20 transition-all duration-300 resize-none"
          />
          {errors.message && (
            <p className="text-red-400 text-xs mt-1">
              {errors.message.message}
            </p>
          )}
        </motion.div>

        {/* Honeypot field (hidden) */}
        <input
          {...register("phone")}
          type="hidden"
          aria-label="Leave this empty"
        />

        {/* Status messages */}
        <AnimatePresence>
          {submitStatus === "success" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 rounded-lg bg-green-900/30 border border-green-500/50 flex items-start gap-3"
            >
              <CheckCircle size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-green-200 font-semibold">Message sent!</p>
                <p className="text-green-200/70 text-sm">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            </motion.div>
          )}

          {submitStatus === "error" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 rounded-lg bg-red-900/30 border border-red-500/50 flex items-start gap-3"
            >
              <AlertCircle size={20} className="text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-200 font-semibold">Error sending message</p>
                <p className="text-red-200/70 text-sm">{errorMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          viewport={{ once: true }}
          type="submit"
          disabled={isSubmitting}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full px-6 py-4 rounded-lg bg-gradient-to-r from-electric-400 to-electric-500 text-slate-950 font-semibold hover:shadow-lg hover:shadow-electric-400/50 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="w-5 h-5 border-2 border-transparent border-t-slate-950 rounded-full"
              />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send size={20} />
              <span>Send message</span>
            </>
          )}
        </motion.button>

        <p className="text-xs text-slate-400 text-center">
          Your message is sent directly to me. No spam, I promise.
        </p>
      </form>
    </motion.div>
  );
}
