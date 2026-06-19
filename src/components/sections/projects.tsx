"use client";

import { motion, useTransform } from "framer-motion";
import { ExternalLink, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/lib/data";
import { use3DTilt } from "@/hooks/use-3d-tilt";

// Brand icon (not available in lucide-react)
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

/**
 * Projects section with:
 * - Interactive 3D tilt hover cards
 * - Magnetic shadow depth offset tracking the mouse
 * - Background layer moving slower than the foreground
 * - Preview zoom effects on hover
 */
export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          title="Projects"
          subtitle="Selected work showcasing my technical capabilities"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const tilt = use3DTilt(10, 1.02);

  // Background card layer coordinates (shifts opposite and slower)
  const bgX = useTransform(tilt.style.rotateY, [-10, 10], [-8, 8]);
  const bgY = useTransform(tilt.style.rotateX, [-10, 10], [8, -8]);

  return (
    <div className="relative group select-none project-card-wrapper opacity-0" style={{ perspective: "1000px" }}>
      {/* Dynamic interactive shadow card layer */}
      <motion.div
        style={{
          x: tilt.shadowStyle.x,
          y: tilt.shadowStyle.y,
        }}
        className="absolute inset-2 bg-primary/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
      />

      <motion.div
        ref={tilt.ref}
        onMouseMove={tilt.handleMouseMove}
        onMouseLeave={tilt.handleMouseLeave}
        style={tilt.style}
        className="glass rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-shadow duration-300 relative z-10 cursor-pointer flex flex-col h-full"
      >
        {/* Project preview area */}
        <div className="relative h-48 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 flex items-center justify-center overflow-hidden" style={{ transformStyle: "preserve-3d" }}>
          {/* Background layer moving slower than foreground */}
          <motion.div
            style={{ x: bgX, y: bgY, transform: "translateZ(40px)" }}
            className="text-4xl font-bold text-primary/10 select-none group-hover:scale-105 transition-transform duration-300"
          >
            {String(index + 1).padStart(2, "0")}
          </motion.div>

          {/* Shimmer overlay */}
          <div className="absolute inset-0 shimmer" />

          {/* Status badge */}
          {project.status === "in-progress" && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20" style={{ transform: "translateZ(20px)" }}>
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-xs font-medium text-amber-400">
                Currently Developing
              </span>
            </div>
          )}

          {project.status === "completed" && (
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20" style={{ transform: "translateZ(20px)" }}>
              <span className="text-xs font-medium text-green-400">
                Completed
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 relative z-20 flex-1 flex flex-col justify-between" style={{ transformStyle: "preserve-3d" }}>
          <div style={{ transform: "translateZ(30px)" }}>
            <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4" style={{ transform: "translateZ(20px)" }}>
              {project.description}
            </p>
          </div>

          <div style={{ transform: "translateZ(15px)" }}>
            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/10"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <a
                href={project.github}
                className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary transition-colors interactive"
              >
                <GithubIcon className="w-4 h-4" />
                Code
              </a>
              <a
                href={project.live}
                className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-primary transition-colors interactive"
              >
                <ExternalLink className="w-4 h-4" />
                Preview
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
