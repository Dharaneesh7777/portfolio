"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { FolderKanban, Award, Cpu, TrendingUp, User } from "lucide-react";
import { useRef } from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { aboutData } from "@/lib/data";
import { use3DTilt } from "@/hooks/use-3d-tilt";
import profileImg from "@/app/profile.png";

const iconMap: Record<string, React.ElementType> = {
  FolderKanban,
  Award,
  Cpu,
  TrendingUp,
};

/**
 * About section with profile area, about text, and animated statistics.
 */
export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Parallax scrolling for background shapes
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  
  const shape1Y = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const shape2Y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  // Profile image 3D tilt
  const profileTilt = use3DTilt(10, 1.03);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative overflow-hidden">
      <div className="section-container">
        <SectionHeading
          title="About Me"
          subtitle="Get to know me and my journey"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Profile card with animated border and 3D tilt */}
              <motion.div
                ref={profileTilt.ref}
                onMouseMove={profileTilt.handleMouseMove}
                onMouseLeave={profileTilt.handleMouseLeave}
                style={profileTilt.style}
                className="w-64 h-64 md:w-80 md:h-80 rounded-2xl glass overflow-hidden relative cursor-pointer shadow-xl transition-shadow duration-300 hover:shadow-primary/10"
              >
                <div className="absolute inset-0 w-full h-full">
                  <Image
                    src={profileImg}
                    alt="Dharaneesh Profile Photo"
                    placeholder="blur"
                    priority
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Animated ring */}
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent opacity-20 blur-sm -z-10 animate-spin-slow" />
              </motion.div>
              
              {/* Decorative shapes with parallax scroll */}
              <motion.div
                style={{ y: shape1Y }}
                className="absolute -bottom-6 -right-6 w-24 h-24 rounded-2xl bg-primary/10 -z-10 blur-xs"
              />
              <motion.div
                style={{ y: shape2Y }}
                className="absolute -top-6 -left-6 w-20 h-20 rounded-2xl bg-secondary/10 -z-10 blur-xs"
              />
            </div>
          </motion.div>

          {/* Text & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted text-base md:text-lg leading-relaxed mb-10">
              {aboutData.text}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {aboutData.stats.map((stat, index) => (
                <StatCard key={stat.label} stat={stat} index={index} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof aboutData.stats)[number];
  index: number;
}) {
  const Icon = iconMap[stat.icon] || Cpu;
  const tilt = use3DTilt(10, 1.04);

  return (
    <motion.div
      ref={tilt.ref}
      onMouseMove={tilt.handleMouseMove}
      onMouseLeave={tilt.handleMouseLeave}
      style={tilt.style}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="glass rounded-xl p-5 text-center cursor-pointer shadow-md hover:shadow-lg transition-shadow duration-300"
    >
      <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
      <div className="text-2xl font-bold gradient-text mb-1">
        {stat.value}
      </div>
      <div className="text-xs text-muted">{stat.label}</div>
    </motion.div>
  );
}
