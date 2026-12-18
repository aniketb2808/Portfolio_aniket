"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`hidden md:flex fixed top-0 left-0 right-0 z-40 items-center justify-center pt-6 px-4 transition-all duration-300 ${
          scrolled ? "pt-3" : "pt-6"
        }`}
      >
        <motion.div
          layout
          className={`glass rounded-full px-6 ${
            scrolled ? "py-3" : "py-4"
          } transition-all duration-300 flex items-center gap-8`}
        >
          {/* Logo */}
          <Link href="/" className="text-sm font-bold text-electric-400">
            AB
          </Link>

          {/* Nav Items */}
          <div className="hidden lg:flex gap-1">
            {navItems.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                onClick={() => setActiveSection(item.label.toLowerCase())}
                className={`relative px-4 py-2 text-sm font-medium transition-colors ${
                  activeSection === item.label.toLowerCase()
                    ? "text-electric-400"
                    : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {item.label}
                {activeSection === item.label.toLowerCase() && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute bottom-1 left-4 right-4 h-0.5 bg-gradient-to-r from-electric-400 to-transparent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            ))}
          </div>

          {/* Theme Toggle & Resume */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 hover:bg-electric-400/10 rounded-full transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun size={18} className="text-yellow-400" />
              ) : (
                <Moon size={18} className="text-gray-600" />
              )}
            </motion.button>

            <a
              href="TODO: resume"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-medium text-electric-400 border border-electric-400/30 rounded-full hover:bg-electric-400/10 transition-all"
            >
              Resume
            </a>
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 right-4 z-50 flex gap-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 hover:bg-electric-400/10 rounded-full transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <Sun size={18} className="text-yellow-400" />
          ) : (
            <Moon size={18} className="text-gray-600" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-electric-400/10 rounded-full transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="md:hidden fixed inset-0 z-40 bg-slate-950/95 backdrop-blur-md pt-24 px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex flex-col gap-4"
            >
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.label.toLowerCase());
                    setIsOpen(false);
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`text-lg font-medium py-3 px-4 rounded-lg transition-colors ${
                    activeSection === item.label.toLowerCase()
                      ? "text-electric-400 bg-electric-400/10"
                      : "text-gray-300 hover:text-electric-400 hover:bg-electric-400/5"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}

              <motion.a
                href="TODO: resume"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.1 }}
                className="mt-4 px-6 py-3 text-center font-medium text-electric-400 border border-electric-400 rounded-full hover:bg-electric-400/10 transition-all"
              >
                Download Resume
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
