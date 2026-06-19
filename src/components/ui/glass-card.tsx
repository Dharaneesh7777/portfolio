"use client";

import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

/**
 * Reusable glassmorphism card with optional hover lift effect.
 */
export function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, scale: 1.01 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`glass rounded-2xl p-6 transition-shadow duration-300 ${
        hover ? "hover:shadow-lg hover:shadow-primary/5 cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}
