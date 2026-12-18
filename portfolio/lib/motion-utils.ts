/**
 * Motion utilities with reduced-motion support
 */

export function getPrefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-motion: reduce)").matches;
}

/**
 * Returns animation config that respects prefers-reduced-motion
 */
export const animationConfig = {
  fast: {
    duration: 0.2,
    ease: "easeInOut",
  },
  normal: {
    duration: 0.4,
    ease: "easeInOut",
  },
  slow: {
    duration: 0.6,
    ease: "easeInOut",
  },
  verySlow: {
    duration: 0.8,
    ease: "easeInOut",
  },
};

/**
 * Spring animation that respects motion preferences
 */
export const springConfig = {
  bouncy: { stiffness: 300, damping: 10, mass: 0.5 },
  smooth: { stiffness: 100, damping: 20, mass: 1 },
  molasses: { stiffness: 50, damping: 25, mass: 1.5 },
};

/**
 * Transition variants that respect prefers-reduced-motion
 */
export const getTransition = (type: "fast" | "normal" | "slow" | "verySlow") => {
  const prefersReduced = getPrefersReducedMotion();

  if (prefersReduced) {
    return {
      duration: 0.01,
      ease: "linear",
    };
  }

  return animationConfig[type];
};

/**
 * Common entrance animation variants
 */
export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const slideInUpVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

export const slideInDownVariants = {
  hidden: { opacity: 0, y: -60 },
  visible: { opacity: 1, y: 0 },
};

export const slideInLeftVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0 },
};

export const slideInRightVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
};

export const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};
