"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Premium immersive background effects including:
 * - Subtle noise texture overlay
 * - Slow-moving, multi-layered gradient blobs with scroll-based parallax
 * - Soft animated light rays
 */
export function FloatingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Scroll parallax transforms for different layers
  const yBlob1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yBlob2 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const yBlob3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.025] mix-blend-overlay noise-bg" />

      {/* Ambient Light Rays */}
      <div className="absolute inset-0 bg-light-rays opacity-20 dark:opacity-[0.07] animate-pulse-slow" />

      {/* Parallax Gradient Blobs */}
      <motion.div
        style={{ y: yBlob1 }}
        className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 dark:bg-primary/20 blur-[120px] -top-40 -left-40 animate-blob-float"
      />
      <motion.div
        style={{ y: yBlob2 }}
        transition={{ delay: 1 }}
        className="absolute w-[500px] h-[500px] rounded-full bg-secondary/5 dark:bg-secondary/15 blur-[100px] top-[40%] -right-20 animate-blob-float-reverse"
      />
      <motion.div
        style={{ y: yBlob3 }}
        className="absolute w-[400px] h-[400px] rounded-full bg-accent/5 dark:bg-accent/10 blur-[90px] bottom-10 left-[20%] animate-blob-float"
      />
    </div>
  );
}
