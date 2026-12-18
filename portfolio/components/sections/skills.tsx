"use client";

import dynamic from "next/dynamic";
import { useState, useEffect } from "react";
import { skills } from "@/data/skills";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillTabs } from "@/components/ui/skill-tabs";
import { SkillTiltCard } from "@/components/ui/skill-tilt-card";

// Lazy-load 3D sphere with SSR disabled
const SkillSphereScene = dynamic(
  () =>
    import("@/components/three/skill-sphere").then(
      (mod) => mod.SkillSphereScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-96 md:h-[500px] rounded-2xl border border-electric-400/10 bg-gradient-to-br from-slate-900/50 to-slate-900/20 backdrop-blur-md flex items-center justify-center animate-pulse">
        <div className="text-slate-400 text-sm">Loading 3D Skill Sphere...</div>
      </div>
    ),
  }
);

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Check for reduced motion preference
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPrefersReducedMotion(reduced);
    }
  }, []);

  // Get unique categories from skills data
  const categories = ["All", ...Array.from(new Set(skills.map((s) => s.category)))];

  // Get filtered skills based on selected category
  const filteredSkills =
    selectedCategory === "All"
      ? skills.flatMap((s) => s.items.map((item) => ({ name: item, category: s.category, proficiency: s.proficiency })))
      : skills
          .filter((s) => s.category === selectedCategory)
          .flatMap((s) => s.items.map((item) => ({ name: item, category: s.category, proficiency: s.proficiency })));

  if (!isMounted) {
    return null;
  }

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-8">
      {/* Background gradient elements */}
      <div className="absolute top-0 right-0 -translate-y-1/2 w-96 h-96 bg-electric-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="mb-16 md:mb-20">
          <SectionHeading
            subtitle="What I Know"
            title="Skills & Expertise"
            description="A comprehensive overview of my technical capabilities and proficiencies"
          />
        </div>

        {/* Desktop Layout: 3D Sphere on left, Tabs + Grid on right */}
        <div className="hidden md:grid md:grid-cols-2 gap-12 items-start">
          {/* Left: 3D Sphere */}
          {!prefersReducedMotion && (
            <div className="h-[500px] sticky top-32">
              <SkillSphereScene selectedCategory={selectedCategory} />
            </div>
          )}

          {/* Right: Tabs and skill list */}
          <div>
            <SkillTabs
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <div className="mt-8 space-y-3">
              {filteredSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="p-3 rounded-lg border border-electric-400/10 bg-gradient-to-r from-slate-900/50 to-slate-900/20 backdrop-blur-sm hover:border-electric-400/30 transition-all duration-300 group cursor-default"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm md:text-base text-slate-200 group-hover:text-electric-400 transition-colors">
                      {skill.name}
                    </span>
                    <div className="flex gap-1">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 w-2.5 rounded-full transition-colors ${
                            skill.proficiency === "expert"
                              ? i < 3
                                ? "bg-electric-400"
                                : "bg-slate-700"
                              : skill.proficiency === "advanced"
                                ? i < 2
                                  ? "bg-purple-400"
                                  : "bg-slate-700"
                                : i < 1
                                  ? "bg-slate-400"
                                  : "bg-slate-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Layout: Tabs + Tilt Grid */}
        <div className="md:hidden">
          <SkillTabs
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredSkills.map((skill, index) => (
              <SkillTiltCard
                key={skill.name}
                skill={skill.name}
                proficiency={skill.proficiency}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
