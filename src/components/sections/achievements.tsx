"use client";

import { motion } from "framer-motion";
import { Trophy, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { achievements } from "@/lib/data";
import { use3DTilt } from "@/hooks/use-3d-tilt";

/**
 * Achievements section with animated counters, domain badges, and interactive 3D tilt.
 */
export function AchievementsSection() {
  const domainTilt = use3DTilt(5, 1.01);

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Achievements"
          subtitle="Milestones in my learning journey"
        />

        <div className="max-w-4xl mx-auto">
          {/* Counters */}
          <div className="grid grid-cols-2 gap-6 mb-12">
            {achievements.counters.map((counter, index) => (
              <CounterCard key={counter.label} counter={counter} index={index} />
            ))}
          </div>

          {/* Domains */}
          <motion.div
            ref={domainTilt.ref}
            onMouseMove={domainTilt.handleMouseMove}
            onMouseLeave={domainTilt.handleMouseLeave}
            style={domainTilt.style}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl text-center py-8 px-6 shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
          >
            <Target className="w-8 h-8 text-secondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-4">
              Domains of Expertise
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {achievements.domains.map((domain, index) => (
                <motion.span
                  key={domain}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/10 text-foreground interactive"
                >
                  {domain}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CounterCard({
  counter,
  index,
}: {
  counter: (typeof achievements.counters)[0];
  index: number;
}) {
  const tilt = use3DTilt(10, 1.03);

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
      className="glass rounded-2xl text-center py-8 px-4 shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
    >
      <Trophy className="w-8 h-8 text-primary mx-auto mb-3" />
      <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
        <AnimatedCounter
          value={counter.value}
          suffix={counter.suffix}
        />
      </div>
      <p className="text-muted text-sm">{counter.label}</p>
    </motion.div>
  );
}
