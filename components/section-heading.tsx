"use client";

import { AnimatedText } from "./animated-text";
import { ScrollReveal } from "./scroll-reveal";

interface SectionHeadingProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
  center?: boolean;
}

export function SectionHeading({
  label,
  title,
  description,
  className = "",
  center = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${center ? "text-center" : ""} ${className}`}>
      <ScrollReveal>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-accent-subtle text-accent border border-accent/10 mb-4">
          {label}
        </span>
      </ScrollReveal>
      <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-foreground mb-3 leading-tight">
        <AnimatedText text={title} delay={0.05} />
      </h2>
      {description && (
        <ScrollReveal delay={0.15}>
          <p className={`text-muted text-lg leading-relaxed ${center ? "max-w-2xl mx-auto" : "max-w-2xl"}`}>
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
