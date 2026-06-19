"use client";

import { motion } from "framer-motion";

/**
 * Premium footer with slow-moving animated gradient background
 * and floating particles continuing from the page.
 */
export function Footer() {
  return (
    <footer className="py-12 border-t border-card-border relative overflow-hidden bg-gradient-to-tr from-primary/[0.02] via-transparent to-accent/[0.02]">
      {/* Decorative slow-moving ambient light ray overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-secondary/[0.02] to-transparent animate-pulse-slow" />
      
      {/* Background shape */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-primary/5 blur-3xl pointer-events-none"
      />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center text-sm text-muted text-center"
        >
          <p>&copy; {new Date().getFullYear()} DHARANEESH. All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  );
}
