"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink, CheckCircle } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications } from "@/lib/data";
import { use3DTilt } from "@/hooks/use-3d-tilt";

/**
 * Certifications section with:
 * - Scroll-linked growing and glowing timeline line
 * - Alternating card reveal entry animations (slide from left / right)
 * - 3D card tilt effects
 * - Pulsing timeline indicator dots
 */
export function CertificationsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scrolling within the certifications list container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Smooth spring animation for the timeline fill
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 15,
    restDelta: 0.001,
  });

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      <div className="section-container">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications and credentials"
        />

        <div className="max-w-3xl mx-auto" ref={containerRef}>
          <div className="relative">
            {/* Timeline base track */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px] bg-foreground/5" />

            {/* Glowing scroll-linked dynamic timeline indicator */}
            <motion.div
              style={{
                scaleY,
                transformOrigin: "top",
              }}
              className="absolute left-6 md:left-8 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-accent shadow-[0_0_12px_rgba(37,99,235,0.5)]"
            />

            <div className="space-y-12">
              {certifications.map((cert, index) => (
                <CertificationTimelineItem
                  key={cert.title}
                  cert={cert}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CertificationTimelineItem({
  cert,
  index,
}: {
  cert: (typeof certifications)[0];
  index: number;
}) {
  const tilt = use3DTilt(8, 1.015);
  
  // Slide from alternating sides: left (even indices) or right (odd indices)
  const xOffset = index % 2 === 0 ? -40 : 40;

  return (
    <motion.div
      initial={{ opacity: 0, x: xOffset }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative pl-16 md:pl-20"
    >
      {/* Timeline dot that pulses when in view */}
      <div className="absolute left-4 md:left-6 top-6 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center z-10">
        <motion.div
          animate={{ scale: [1, 1.5, 1] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: index * 0.3,
          }}
          className="absolute inset-0 rounded-full bg-primary/30 -z-10"
        />
        <div className="w-1.5 h-1.5 rounded-full bg-background" />
      </div>

      {/* Card with 3D tilt */}
      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.handleMouseMove}
        onMouseLeave={tilt.handleMouseLeave}
        style={tilt.style}
        className="glass rounded-2xl p-6 group hover:shadow-lg hover:shadow-primary/5 transition-all cursor-pointer"
      >
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                {cert.title}
              </h3>
              <p className="text-sm text-secondary font-medium">
                {cert.issuer}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-center shrink-0 bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
            <CheckCircle className="w-3.5 h-3.5 text-green-400" />
            <span className="text-xs text-muted font-medium">{cert.date}</span>
          </div>
        </div>

        <p className="text-muted text-sm leading-relaxed mb-5">
          {cert.description}
        </p>

        <a
          href={cert.credentialUrl}
          className="inline-flex items-center gap-1.5 text-xs text-primary hover:text-secondary transition-colors font-semibold interactive"
        >
          View Credential
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </motion.div>
    </motion.div>
  );
}
