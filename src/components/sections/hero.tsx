"use client";

import { motion, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import {
  Download,
  Mail,
  Monitor,
  Server,
  Network,
  Cloud,
  Shield,
  Wifi,
} from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { heroData } from "@/lib/data";
import { ParticleBackground } from "@/components/ui/particle-background";

// Floating tech icons with positions and animation delays
const floatingIcons = [
  { Icon: Monitor, label: "Windows", x: "10%", y: "20%", delay: 0 },
  { Icon: Server, label: "Linux", x: "85%", y: "15%", delay: 0.5 },
  { Icon: Network, label: "Cisco", x: "5%", y: "70%", delay: 1 },
  { Icon: Cloud, label: "Azure", x: "90%", y: "65%", delay: 1.5 },
  { Icon: Shield, label: "Security", x: "15%", y: "45%", delay: 2 },
  { Icon: Wifi, label: "Network", x: "80%", y: "40%", delay: 2.5 },
];

/**
 * Hero section with:
 * - Multi-layer scroll & mouse-move parallax backgrounds
 * - Subtle 3D tilt on foreground content
 * - Interactive particle background
 * - Typewriter rotating roles
 * - Animated tech icons with physics offsets
 */
export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroData.roles.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Mouse tracking motion values (0 to 1, centered at 0.5)
  const mX = useMotionValue(0.5);
  const mY = useMotionValue(0.5);

  const springConfig = { damping: 30, stiffness: 150, mass: 0.6 };
  const mouseX = useSpring(mX, springConfig);
  const mouseY = useSpring(mY, springConfig);

  // Parallax transform equations
  const gridX = useTransform(mouseX, [0, 1], [-15, 15]);
  const gridY = useTransform(mouseY, [0, 1], [-15, 15]);

  const contentRotateX = useTransform(mouseY, [0, 1], [4, -4]);
  const contentRotateY = useTransform(mouseX, [0, 1], [-4, 4]);

  const blob1X = useTransform(mouseX, [0, 1], [-10, 10]);
  const blob1Y = useTransform(mouseY, [0, 1], [-10, 10]);

  const blob2X = useTransform(mouseX, [0, 1], [10, -10]);
  const blob2Y = useTransform(mouseY, [0, 1], [10, -10]);

  const nameX = useTransform(mouseX, [0, 1], [-12, 12]);
  const nameY = useTransform(mouseY, [0, 1], [-12, 12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mX.set((e.clientX - rect.left) / rect.width);
    mY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mX.set(0.5);
    mY.set(0.5);
  };

  const scrollToContact = () => {
    const el = document.querySelector("#contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Background Grid Layer (Parallax Slower) */}
      <motion.div
        id="hero-grid"
        style={{
          x: gridX,
          y: gridY,
        }}
        className="absolute inset-0 bg-grid pointer-events-none parallax-2"
      />

      {/* Particle layer */}
      <div className="absolute inset-0 parallax-3 pointer-events-none">
        <ParticleBackground />
      </div>

      {/* Gradient Blobs (Animated at different speeds) */}
      <motion.div
        style={{ x: blob1X, y: blob1Y }}
        className="gradient-blob w-[500px] h-[500px] bg-primary/30 -top-32 -left-32 pointer-events-none parallax-1"
      />
      <motion.div
        style={{ x: blob2X, y: blob2Y }}
        className="gradient-blob w-[400px] h-[400px] bg-secondary/20 -bottom-20 -right-20 pointer-events-none parallax-1"
      />

      {/* Floating Tech Icons with unique mouse parallax vectors */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none parallax-4">
        {floatingIcons.map(({ Icon, label, x, y, delay }, idx) => {
          const depthMultiplier = (idx + 1) * 8;
          const iconParallaxX = useTransform(mouseX, [0, 1], [-depthMultiplier, depthMultiplier]);
          const iconParallaxY = useTransform(mouseY, [0, 1], [-depthMultiplier, depthMultiplier]);

          return (
            <motion.div
              key={label}
              className="absolute"
              style={{
                left: x,
                top: y,
                x: iconParallaxX,
                y: iconParallaxY,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: delay + 0.5, duration: 0.5 }}
            >
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4 + delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="glass p-3 rounded-xl border border-white/[0.05] dark:border-white/[0.08]"
              >
                <Icon className="w-5 h-5 text-primary/60" />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Foreground Container with Scroll Parallax and 3D Rotation */}
      <motion.div
        style={{
          rotateX: contentRotateX,
          rotateY: contentRotateY,
          transformStyle: "preserve-3d",
        }}
        className="section-container relative z-10 text-center py-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transform: "translateZ(30px)" }}
        >
          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted text-lg md:text-xl mb-4 font-medium"
          >
            {heroData.greeting}
          </motion.p>

          {/* Name */}
          <motion.h1
            id="hero-name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight select-none"
            style={{ transformStyle: "preserve-3d" }}
          >
            <motion.span
              style={{ x: nameX, y: nameY, display: "inline-block" }}
              className="gradient-text inline-block"
            >
              {heroData.name}
            </motion.span>
          </motion.h1>

          {/* Rotating Role */}
          <div
            id="hero-subtitle"
            className="h-10 md:h-12 flex items-center justify-center mb-8 relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={roleIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{
                  duration: 0.55,
                  ease: "easeInOut",
                }}
                className="text-xl md:text-2xl font-semibold text-secondary absolute whitespace-nowrap"
              >
                {heroData.roles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Description */}
          <motion.p
            id="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-muted text-base md:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {heroData.description}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            id="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={heroData.resumeUrl}
              download="Dharaneesh_Resume.pdf"
              className="btn-primary inline-flex items-center gap-2 interactive"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Resume
              </span>
            </a>
            <button
              onClick={scrollToContact}
              className="btn-outline inline-flex items-center gap-2 cursor-pointer interactive"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-muted/30 flex justify-center pt-2"
          >
            <motion.div className="w-1 h-2 bg-muted/50 rounded-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
