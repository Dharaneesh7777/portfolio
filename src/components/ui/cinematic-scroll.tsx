"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function CinematicScroll({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP plugin safely on client-side
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Hero pinning, name zoom, and content fades
      const heroSection = document.getElementById("home");
      if (heroSection) {
        const heroTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: "+=120%",
            scrub: true,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        heroTimeline
          // Name scales to 4.5x and fades out
          .to("#hero-name", { scale: 4.5, opacity: 0, ease: "power1.inOut" }, 0)
          // Subtitle translates up and disappears
          .to("#hero-subtitle", { y: -60, opacity: 0, ease: "power1.inOut" }, 0)
          // Description fades and lifts
          .to("#hero-description", { y: -45, opacity: 0, ease: "power1.inOut" }, 0.05)
          // CTA Buttons fade and lift
          .to("#hero-buttons", { y: -30, opacity: 0, ease: "power1.inOut" }, 0.1)
          // Slower parallax for background grid
          .to("#hero-grid", { yPercent: 18, ease: "none" }, 0);
      }

      // 2. Global Section Transitions & Header Exit Zooms
      const sections = gsap.utils.toArray("section") as HTMLElement[];

      sections.forEach((section, index) => {
        // Exclude the hero section from the standard transitions loop (handled by its own pin scrollTimeline)
        if (section.id !== "home") {
          // Unified entering & exiting section timeline to prevent overlapping styles on scroll
          const sectionTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          // Section entry phase (0% to 25% scroll progress)
          sectionTimeline.fromTo(
            section,
            { scale: 0.9, opacity: 0, filter: "blur(10px)" },
            { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.25, ease: "none" }
          );

          // Section active plateau (25% to 80% scroll progress)
          sectionTimeline.to(section, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.55 });

          // Section exit phase & heading exit zoom (80% to 100% scroll progress)
          if (index < sections.length - 1) {
            sectionTimeline.to(
              section,
              {
                scale: 0.95,
                opacity: 0,
                filter: "blur(6px)",
                duration: 0.2,
                ease: "none",
              },
              0.8
            );

            const heading = section.querySelector(".section-heading-container");
            if (heading) {
              sectionTimeline.to(
                heading,
                {
                  scale: 2.8,
                  opacity: 0,
                  duration: 0.2,
                  ease: "none",
                },
                0.8
              );
            }
          }
        }

        // 3. Character-by-character reveals on entry (Play once)
        const heading = section.querySelector(".section-heading-container");
        if (heading) {
          const chars = heading.querySelectorAll(".cinematic-char");
          const subtitle = heading.querySelector(".cinematic-subtitle");
          const underline = heading.querySelector(".cinematic-underline");

          const headingTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: heading,
              start: "top 85%",
              toggleActions: "play none none reverse",
              invalidateOnRefresh: true,
            },
          });

          if (chars.length) {
            headingTimeline.to(
              chars,
              {
                opacity: 1,
                y: 0,
                scale: 1,
                rotate: 0,
                stagger: 0.03,
                duration: 0.6,
                ease: "power2.out",
              },
              0
            );
          }

          if (subtitle) {
            headingTimeline.to(
              subtitle,
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                ease: "power2.out",
              },
              0.25
            );
          }

          if (underline) {
            headingTimeline.to(
              underline,
              {
                scaleX: 1,
                duration: 0.5,
                ease: "power2.out",
              },
              0.3
            );
          }
        }

        // 4. Parallax Layers relative to each section
        const parallax1 = section.querySelectorAll(".parallax-1");
        if (parallax1.length) {
          gsap.to(parallax1, {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }

        const parallax2 = section.querySelectorAll(".parallax-2");
        if (parallax2.length) {
          gsap.to(parallax2, {
            yPercent: -25,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }

        const parallax3 = section.querySelectorAll(".parallax-3");
        if (parallax3.length) {
          gsap.to(parallax3, {
            yPercent: -35,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }

        const parallax4 = section.querySelectorAll(".parallax-4");
        if (parallax4.length) {
          gsap.to(parallax4, {
            yPercent: -45,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        }
      });

      // 5. Projects sequential card stagger
      const projectsSection = document.getElementById("projects");
      if (projectsSection) {
        gsap.fromTo(
          ".project-card-wrapper",
          { opacity: 0, y: 60, rotateX: 12, rotateY: -10, transformPerspective: 1000 },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            stagger: 0.12,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: projectsSection,
              start: "top 75%",
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // Refresh ScrollTrigger after a slight delay to allow layout painting to complete
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
    }, containerRef);

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      ctx.revert();
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
