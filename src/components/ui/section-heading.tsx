"use client";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

/**
 * Reusable section heading with animated character splits for cinematic scroll reveals.
 */
export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  const words = title.split(" ");
  
  return (
    <div className="text-center mb-16 section-heading-container select-none">
      <h2 className="text-3xl md:text-5xl font-bold mb-4 flex justify-center flex-wrap gap-x-2.5 cinematic-heading-text">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block whitespace-nowrap">
            {word.split("").map((char, charIndex) => (
              <span
                key={charIndex}
                className="inline-block cinematic-char opacity-0 translate-y-6 scale-[0.8] rotate-[6deg]"
                style={{ transformOrigin: "bottom center" }}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </h2>
      {subtitle && (
        <p className="text-muted max-w-2xl mx-auto text-base md:text-lg cinematic-subtitle opacity-0 translate-y-4">
          {subtitle}
        </p>
      )}
      <div className="mt-5 mx-auto h-1 w-24 rounded-full bg-gradient-to-r from-primary via-secondary to-accent cinematic-underline scale-x-0 origin-center" />
    </div>
  );
}
