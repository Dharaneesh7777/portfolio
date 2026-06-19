"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "react-intersection-observer";

interface AnimatedCounterProps {
  value: number | string;
  suffix?: string;
  duration?: number;
}

/**
 * Animated number counter that triggers when scrolled into view.
 * Handles both numeric values (animated) and string values (displayed as-is).
 */
export function AnimatedCounter({
  value,
  suffix = "",
  duration = 2000,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const hasAnimated = useRef(false);

  const numericValue = typeof value === "string" ? parseInt(value) : value;
  const isNumeric = !isNaN(numericValue);

  useEffect(() => {
    if (inView && isNumeric && !hasAnimated.current) {
      hasAnimated.current = true;
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic for smooth deceleration
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * numericValue));

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [inView, numericValue, isNumeric, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {isNumeric ? count : value}
      {suffix}
    </span>
  );
}
