"use client";

import { MouseEvent, useRef } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Hook to apply hardware-accelerated 3D tilt effects to cards.
 * Uses Framer Motion's MotionValues to achieve 60+ FPS tracking without React re-renders.
 */
export function use3DTilt(maxTilt = 10, scale = 1.02) {
  const ref = useRef<HTMLDivElement>(null);

  // Normal range is 0 to 1, centered at 0.5
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);
  const scaleSpring = useSpring(1, springConfig);

  // Transform ranges into rotation degrees
  const rotateX = useTransform(ySpring, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(xSpring, [0, 1], [-maxTilt, maxTilt]);

  // Shadow translations for depth
  const shadowX = useTransform(xSpring, [0, 1], [-10, 10]);
  const shadowY = useTransform(ySpring, [0, 1], [-10, 10]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / rect.width);
    y.set(mouseY / rect.height);
    scaleSpring.set(scale);
  };

  const handleMouseLeave = () => {
    x.set(0.5);
    y.set(0.5);
    scaleSpring.set(1);
  };

  return {
    ref,
    style: {
      rotateX,
      rotateY,
      scale: scaleSpring,
      transformStyle: "preserve-3d" as const,
    },
    shadowStyle: {
      x: shadowX,
      y: shadowY,
    },
    handleMouseMove,
    handleMouseLeave,
  };
}
