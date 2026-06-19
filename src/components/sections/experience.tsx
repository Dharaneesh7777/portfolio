"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience, education } from "@/lib/data";
import { use3DTilt } from "@/hooks/use-3d-tilt";

/**
 * Experience & Education section with professional timeline layout,
 * interactive 3D card tilt, and spring-eased scroll animations.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="section-container">
        <SectionHeading
          title="Experience & Education"
          subtitle="My professional journey and academic background"
        />

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <Briefcase className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Experience</h3>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary to-transparent opacity-20" />

              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <ExperienceCard key={exp.role} exp={exp} index={index} />
                ))}
              </div>
            </div>
          </div>

          {/* Education Column */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <GraduationCap className="w-5 h-5 text-secondary" />
              <h3 className="text-xl font-semibold">Education</h3>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-secondary to-transparent opacity-20" />

              <div className="space-y-6">
                {education.map((edu, index) => (
                  <EducationCard key={edu.degree} edu={edu} index={index} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  exp,
  index,
}: {
  exp: (typeof experience)[0];
  index: number;
}) {
  const tilt = use3DTilt(8, 1.02);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
      className="relative pl-12"
    >
      {/* Timeline dot */}
      <div className="absolute left-2.5 top-5 w-3 h-3 rounded-full bg-primary" />

      {/* Tilt Card */}
      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.handleMouseMove}
        onMouseLeave={tilt.handleMouseLeave}
        style={tilt.style}
        className="glass rounded-2xl p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300"
      >
        <div className="flex items-start justify-between gap-3 mb-2">
          <h4 className="text-lg font-semibold">{exp.role}</h4>
          <span className="text-xs text-primary font-medium px-2 py-0.5 rounded-full bg-primary/10 shrink-0">
            {exp.period}
          </span>
        </div>
        <p className="text-sm text-secondary font-medium mb-3">
          {exp.company}
        </p>
        <p className="text-muted text-sm leading-relaxed mb-4">
          {exp.description}
        </p>

        {exp.highlights && (
          <ul className="space-y-2">
            {exp.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2 text-sm text-muted"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </motion.div>
  );
}

function EducationCard({
  edu,
  index,
}: {
  edu: (typeof education)[0];
  index: number;
}) {
  const tilt = use3DTilt(8, 1.02);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
      className="relative pl-12"
    >
      {/* Timeline dot */}
      <div className="absolute left-2.5 top-5 w-3 h-3 rounded-full bg-secondary" />

      {/* Tilt Card */}
      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.handleMouseMove}
        onMouseLeave={tilt.handleMouseLeave}
        style={tilt.style}
        className="glass rounded-2xl p-6 cursor-pointer hover:shadow-lg transition-shadow duration-300"
      >
        <div className="flex items-start justify-between gap-3 mb-4">
          <h4 className="text-lg font-semibold">{edu.degree}</h4>
          <span className="text-xs text-secondary font-medium px-2 py-0.5 rounded-full bg-secondary/10 shrink-0">
            {edu.period}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {edu.focusAreas.map((area) => (
            <span
              key={area}
              className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/10"
            >
              {area}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
