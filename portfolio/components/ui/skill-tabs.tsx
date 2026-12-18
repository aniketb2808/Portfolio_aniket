"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

interface SkillTabsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function SkillTabs({
  categories,
  selectedCategory,
  onSelectCategory,
}: SkillTabsProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const [indicatorWidth, setIndicatorWidth] = useState(0);
  const [indicatorX, setIndicatorX] = useState(0);

  useEffect(() => {
    const selectedButton = document.querySelector(
      `[data-category="${selectedCategory}"]`
    ) as HTMLElement;
    if (selectedButton) {
      setIndicatorWidth(selectedButton.offsetWidth);
      setIndicatorX(selectedButton.offsetLeft);
    }
  }, [selectedCategory]);

  return (
    <div className="mb-8 md:mb-0">
      <div className="relative inline-flex flex-wrap gap-2 md:flex-col md:gap-3 p-1 md:p-2 rounded-xl border border-electric-400/10 bg-gradient-to-br from-slate-900/30 to-slate-900/10 backdrop-blur-sm">
        {/* Animated indicator */}
        <motion.div
          className="absolute h-9 md:h-10 bg-gradient-to-r from-electric-500/20 to-purple-500/20 border border-electric-400/30 rounded-lg"
          layoutId="skill-tab-indicator"
          initial={false}
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 30,
          }}
        />

        {/* Tabs */}
        {categories.map((category) => (
          <button
            key={category}
            data-category={category}
            onClick={() => onSelectCategory(category)}
            className={`relative px-4 md:px-3 py-2 md:py-2.5 text-xs md:text-sm font-medium rounded-lg transition-all duration-200 whitespace-nowrap md:whitespace-normal ${
              selectedCategory === category
                ? "text-electric-400 font-semibold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
