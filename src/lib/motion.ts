import type { Variants, Transition } from "framer-motion";

// ─── Shared Timing & Spring Presets ──────────────────────────────────────────

export const EASE_EDITORIAL: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 28,
};

export const SPRING_GENTLE: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 26,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.08 as const,
};

// ─── Reusable Container & Item Variants ──────────────────────────────────────

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const fadeUpItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASE_EDITORIAL,
    },
  },
};

export const chipContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.06,
    },
  },
};

export const chipItem: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.32,
      ease: EASE_EDITORIAL,
    },
  },
};

// ─── Modal Variants ──────────────────────────────────────────────────────────

export const modalBackdrop: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const modalPanel: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 18 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.34, ease: EASE_EDITORIAL },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 12,
    transition: { duration: 0.2, ease: EASE_EDITORIAL },
  },
};

// ─── Button Micro-Interaction Props ──────────────────────────────────────────

export const buttonMotion = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
  transition: SPRING_SNAPPY,
};

