"use client";

import { ReactNode } from "react";
import { SplitText } from "./split-text";
import { Reveal } from "./reveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  description?: string;
  variant?: "default" | "centered" | "gradient";
  className?: string;
  titleClassName?: string;
  subtitleClassName?: string;
}

const variants = {
  default: {
    container: "text-left",
    title: "text-5xl md:text-7xl font-bold tracking-tight",
    subtitle: "text-sm uppercase tracking-widest text-electric-400 mb-4",
    description: "text-lg text-gray-400 max-w-2xl mt-6",
  },
  centered: {
    container: "text-center",
    title: "text-5xl md:text-6xl font-bold tracking-tight",
    subtitle: "text-sm uppercase tracking-widest text-electric-400 mb-4 mx-auto",
    description: "text-lg text-gray-400 max-w-2xl mt-6 mx-auto",
  },
  gradient: {
    container: "text-center",
    title:
      "text-5xl md:text-7xl font-bold bg-gradient-to-r from-electric-400 via-electric-300 to-glow-500 bg-clip-text text-transparent",
    subtitle: "text-sm uppercase tracking-widest text-electric-400 mb-4 mx-auto",
    description: "text-lg text-gray-400 max-w-2xl mt-6 mx-auto",
  },
};

export function SectionHeading({
  title,
  subtitle,
  description,
  variant = "default",
  className = "",
  titleClassName = "",
  subtitleClassName = "",
}: SectionHeadingProps) {
  const styles = variants[variant];

  return (
    <div className={`${styles.container} ${className}`}>
      {subtitle && (
        <Reveal delay={0}>
          <div className={`${styles.subtitle} ${subtitleClassName}`}>
            {subtitle}
          </div>
        </Reveal>
      )}

      <Reveal delay={0.1}>
        <SplitText
          text={title}
          delay={0.1}
          as="h2"
          className={`${styles.title} ${titleClassName}`}
        />
      </Reveal>

      {description && (
        <Reveal delay={0.2}>
          <p className={styles.description}>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
