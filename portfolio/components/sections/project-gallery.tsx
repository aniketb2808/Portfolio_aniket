"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Project } from "@/data/projects";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface ProjectGalleryProps {
  project: Project;
}

// Placeholder screenshot data
const galleryPlaceholders = {
  invoiceflow: [
    { title: "Dashboard Overview", description: "Real-time invoice analytics and metrics" },
    { title: "Invoice Management", description: "Create, edit, and manage invoices" },
    { title: "Customer Directory", description: "Comprehensive customer management system" },
    { title: "Payment Tracking", description: "Track payment status and due dates" },
  ],
  silverleaf: [
    { title: "Patient Management", description: "Register and manage patient information" },
    { title: "Test Ordering", description: "Order and track pathology tests" },
    { title: "Results Dashboard", description: "View and report test results" },
    { title: "Billing System", description: "Generate and manage bills" },
  ],
  snapstore: [
    { title: "Store Dashboard", description: "Inventory overview and management" },
    { title: "Product Catalog", description: "Browse and manage products" },
    { title: "Offline Sync", description: "Automatic synchronization" },
    { title: "Reports", description: "Generate business reports" },
  ],
};

export function ProjectGallery({ project }: ProjectGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const gallery = galleryPlaceholders[project.slug as keyof typeof galleryPlaceholders] || [];

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Project Gallery
          </h2>
          <p className="text-slate-400 mt-2">
            Screenshots and interface previews
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {gallery.map((image, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
              }}
              viewport={{ once: true, margin: "-100px" }}
              onClick={() => setSelectedImage(idx)}
              className="group cursor-pointer"
            >
              <div className="relative rounded-xl overflow-hidden border border-electric-400/10 group-hover:border-electric-400/30 transition-all duration-300 h-72 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-sm">
                {/* Placeholder image with gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-electric-500/10 via-slate-900 to-purple-500/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-5xl mb-2">📸</div>
                    <div className="text-sm text-slate-400">
                      Screenshot • TODO
                    </div>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <h3 className="text-lg font-bold text-white mb-1">
                    {image.title}
                  </h3>
                  <p className="text-sm text-slate-300">{image.description}</p>
                  <div className="mt-3 inline-flex items-center gap-2 text-electric-400 text-sm font-semibold">
                    View Full <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage !== null && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedImage(null)}
                className="fixed inset-0 bg-black/90 backdrop-blur-sm z-40"
              />

              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 transition-colors"
                >
                  <X size={24} className="text-white" />
                </button>

                {/* Image Container */}
                <div className="relative max-w-4xl w-full">
                  {/* Image Placeholder */}
                  <div className="rounded-lg overflow-hidden border border-electric-400/30 bg-gradient-to-br from-slate-900 to-slate-950 aspect-video flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-8xl mb-4">📸</div>
                      <div className="text-slate-400">
                        Screenshot • TODO
                      </div>
                    </div>
                  </div>

                  {/* Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-6 text-center"
                  >
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {gallery[selectedImage].title}
                    </h3>
                    <p className="text-slate-400">
                      {gallery[selectedImage].description}
                    </p>
                  </motion.div>

                  {/* Navigation */}
                  <div className="mt-6 flex items-center justify-between">
                    <button
                      onClick={() =>
                        setSelectedImage(
                          selectedImage === 0 ? gallery.length - 1 : selectedImage - 1
                        )
                      }
                      className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 transition-colors"
                    >
                      <ChevronLeft size={24} className="text-white" />
                    </button>

                    <div className="text-slate-400 text-sm">
                      {selectedImage + 1} / {gallery.length}
                    </div>

                    <button
                      onClick={() =>
                        setSelectedImage(
                          selectedImage === gallery.length - 1 ? 0 : selectedImage + 1
                        )
                      }
                      className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700 transition-colors"
                    >
                      <ChevronRight size={24} className="text-white" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
