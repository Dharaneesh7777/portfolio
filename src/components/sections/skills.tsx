"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Network,
  Server,
  Cloud,
  Shield,
  Code,
  Wrench,
  // Individual skill icons
  Globe,
  Shuffle,
  GitMerge,
  Layers,
  ArrowUpDown,
  Terminal,
  Users,
  Settings,
  Database,
  Lock,
  ShieldAlert,
  Key,
  Eye,
  Binary,
  Cpu,
  GitBranch,
} from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
import { SectionHeading } from "@/components/ui/section-heading";
import { skillCategories } from "@/lib/data";
import { use3DTilt } from "@/hooks/use-3d-tilt";

const iconMap: Record<string, React.ElementType> = {
  Network,
  Server,
  Cloud,
  Shield,
  Code,
  Wrench,
};

const skillIconMap: Record<string, React.ElementType> = {
  // Networking
  "TCP/IP": Globe,
  "Routing": Shuffle,
  "Switching": GitMerge,
  "VLAN": Layers,
  "DNS": Globe,
  "DHCP": ArrowUpDown,
  // System Administration
  "Windows": Server,
  "Linux": Terminal,
  "Active Directory": Users,
  "Group Policy": Settings,
  "PowerShell": Terminal,
  // Cloud
  "Cloud Storage": Database,
  "Azure Fundamentals": Cloud,
  "Multi-Cloud Concepts": Layers,
  // Cybersecurity
  "Ransomware Detection": ShieldAlert,
  "Data Security": Lock,
  "Access Control": Key,
  "Encryption": Eye,
  // Programming
  "Python": Code,
  "Java": Binary,
  "SQL": Database,
  // Tools
  "Cisco Packet Tracer": Cpu,
  "VMware": Layers,
  "VirtualBox": Server,
  "Git": GitBranch,
  "GitHub": GithubIcon,
};

const categoryThemeMap: Record<string, {
  glowShadow: string;
  glowBorder: string;
  pillBorderHover: string;
  pillBgHover: string;
  pillGlow: string;
  iconColor: string;
}> = {
  "Networking": {
    glowShadow: "hover:shadow-blue-500/10",
    glowBorder: "hover:border-blue-500/30",
    pillBorderHover: "hover:border-blue-500/40",
    pillBgHover: "hover:bg-blue-500/5",
    pillGlow: "hover:shadow-[0_0_12px_rgba(59,130,246,0.25)]",
    iconColor: "text-blue-400",
  },
  "System Administration": {
    glowShadow: "hover:shadow-violet-500/10",
    glowBorder: "hover:border-violet-500/30",
    pillBorderHover: "hover:border-violet-500/40",
    pillBgHover: "hover:bg-violet-500/5",
    pillGlow: "hover:shadow-[0_0_12px_rgba(139,92,246,0.25)]",
    iconColor: "text-violet-400",
  },
  "Cloud": {
    glowShadow: "hover:shadow-sky-500/10",
    glowBorder: "hover:border-sky-500/30",
    pillBorderHover: "hover:border-sky-500/40",
    pillBgHover: "hover:bg-sky-500/5",
    pillGlow: "hover:shadow-[0_0_12px_rgba(56,189,248,0.25)]",
    iconColor: "text-sky-400",
  },
  "Cybersecurity": {
    glowShadow: "hover:shadow-emerald-500/10",
    glowBorder: "hover:border-emerald-500/30",
    pillBorderHover: "hover:border-emerald-500/40",
    pillBgHover: "hover:bg-emerald-500/5",
    pillGlow: "hover:shadow-[0_0_12px_rgba(16,185,129,0.25)]",
    iconColor: "text-emerald-400",
  },
  "Programming": {
    glowShadow: "hover:shadow-orange-500/10",
    glowBorder: "hover:border-orange-500/30",
    pillBorderHover: "hover:border-orange-500/40",
    pillBgHover: "hover:bg-orange-500/5",
    pillGlow: "hover:shadow-[0_0_12px_rgba(249,115,22,0.25)]",
    iconColor: "text-orange-400",
  },
  "Tools": {
    glowShadow: "hover:shadow-rose-500/10",
    glowBorder: "hover:border-rose-500/30",
    pillBorderHover: "hover:border-rose-500/40",
    pillBgHover: "hover:bg-rose-500/5",
    pillGlow: "hover:shadow-[0_0_12px_rgba(244,63,94,0.25)]",
    iconColor: "text-rose-400",
  },
};

const badgeItemVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 14,
    },
  },
};

/**
 * Skills section with:
 * - Grouped categories of skills shown as badges
 * - Staggered scroll-parallax speeds (cards scroll at different rates)
 * - Continuously floating category icons
 * - 3D card tilt and hover glow/depth
 * - Glassmorphic pills that scale and glow on hover
 * - Smooth entrance animations
 */
export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll inside section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  return (
    <section id="skills" ref={containerRef} className="py-24 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Technical Skills"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {skillCategories.map((category, categoryIndex) => (
            <SkillCard
              key={category.title}
              category={category}
              index={categoryIndex}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({
  category,
  index,
  scrollYProgress,
}: {
  category: (typeof skillCategories)[0];
  index: number;
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const tilt = use3DTilt(10, 1.03);
  const Icon = iconMap[category.icon] || Code;
  const theme = categoryThemeMap[category.title] || categoryThemeMap["Networking"];

  // Staggered speed factor based on column position (left, middle, right)
  const columnMultiplier = (index % 3) - 1; // -1, 0, 1
  const cardY = useTransform(scrollYProgress, [0, 1], [columnMultiplier * -40, columnMultiplier * 40]);

  // Entrance variants for the card content
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1] as const,
        when: "beforeChildren" as const,
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      style={{ y: cardY }}
      className="w-full flex"
    >
      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.handleMouseMove}
        onMouseLeave={tilt.handleMouseLeave}
        style={tilt.style}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className={`glass rounded-2xl p-6 group transition-all duration-500 ${theme.glowShadow} ${theme.glowBorder} hover:bg-white/[0.04] cursor-pointer relative overflow-hidden flex flex-col w-full`}
      >
        {/* Background subtle gradient glow on card hover */}
        <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-[0.02] transition-opacity duration-500 -z-10`} />

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 3 + index * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`p-2.5 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-10`}
          >
            <Icon className="w-5 h-5 text-white" />
          </motion.div>
          <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
            {category.title}
          </h3>
        </div>

        {/* Skills wrapped pills */}
        <div className="flex flex-wrap gap-2">
          {category.skills.map((skill) => {
            const SkillIcon = skillIconMap[skill.name] || Code;
            return (
              <motion.div
                key={skill.name}
                variants={badgeItemVariants}
                whileHover={{ scale: 1.05, y: -2 }}
                className={`group/pill flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.06] backdrop-blur-xs text-sm text-foreground/80 transition-all duration-300 ${theme.pillBorderHover} ${theme.pillBgHover} ${theme.pillGlow} cursor-pointer`}
              >
                <SkillIcon className={`w-3.5 h-3.5 transition-colors duration-300 ${theme.iconColor} group-hover/pill:text-white`} />
                <span className="font-medium group-hover/pill:text-white transition-colors duration-300">{skill.name}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}
