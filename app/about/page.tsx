"use client";

import { motion } from "framer-motion";
import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { ScrollReveal } from "@/components/scroll-reveal";
import { skills, experiences } from "@/lib/data";

const categories = [
  { key: "frontend" as const, label: "Frontend" },
  { key: "backend" as const, label: "Backend" },
  { key: "design" as const, label: "Graphic Design" },
  { key: "video" as const, label: "Video Editing" },
  { key: "motion" as const, label: "Motion Graphics" },
  { key: "photography" as const, label: "Photography" },
  { key: "tools" as const, label: "Tools" },
];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero area */}
      <div className="bg-gradient-to-b from-surface to-white pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            label="About Me"
            title="Creative by nature, technical by craft"
            description="I live at the intersection of design and technology — building, creating, and capturing across every medium I touch."
          />
        </div>
      </div>

      <div className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Bio Section */}
          <section className="mb-24">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
              {/* Avatar */}
              <ScrollReveal className="lg:col-span-2">
                <div className="relative aspect-square max-w-sm mx-auto lg:mx-0 rounded-2xl overflow-hidden bg-gradient-to-br from-accent-subtle to-surface border border-border">
                  <div className="flex items-center justify-center h-full">
                    <span className="text-7xl font-bold text-accent/20">D</span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Bio text */}
              <div className="lg:col-span-3 space-y-5">
                <ScrollReveal delay={0.1}>
                  <p className="text-lg leading-relaxed text-muted">
                    I&apos;m Dileep — a multi-disciplinary creative who doesn&apos;t
                    believe in staying in one lane. I write code that powers
                    full-stack applications, design brand identities that tell
                    stories, edit videos that captivate audiences, create motion
                    graphics that bring ideas to life, and capture moments through
                    my camera lens.
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={0.2}>
                  <p className="text-lg leading-relaxed text-muted">
                    For me, it&apos;s all connected — great products need great design,
                    great design needs to move, and great stories need to be seen.
                    I bring a holistic perspective to every project because I
                    understand the full creative pipeline, from concept to code to
                    final delivery.
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={0.3}>
                  <p className="text-lg leading-relaxed text-muted">
                    Whether it&apos;s building a web app, designing a poster,
                    editing a brand film, animating a product launch, or shooting
                    portraits on the street — I&apos;m always creating.
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={0.4}>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors duration-200 shadow-[0_2px_8px_rgba(13,148,136,0.25)] mt-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                    </svg>
                    Download Resume
                  </a>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className="mb-24">
            <SectionHeading
              label="Skills & Tools"
              title="My creative toolkit"
              description="From code editors to camera gear — everything I use to bring ideas to life."
            />
            <div className="space-y-8">
              {categories.map((cat, catIndex) => {
                const catSkills = skills.filter((s) => s.category === cat.key);
                if (catSkills.length === 0) return null;
                return (
                  <ScrollReveal key={cat.key} delay={catIndex * 0.08}>
                    <h3 className="text-sm font-medium text-muted-light uppercase tracking-wider mb-4">
                      {cat.label}
                    </h3>
                    <div className="flex flex-wrap gap-2.5">
                      {catSkills.map((skill, i) => (
                        <motion.span
                          key={skill.name}
                          initial={{ opacity: 0, scale: 0.9 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.04 }}
                          className="px-4 py-2 rounded-full bg-white text-sm text-foreground font-medium border border-border hover:border-accent/30 hover:text-accent hover:bg-accent-subtle transition-all duration-200 cursor-default shadow-sm"
                        >
                          {skill.name}
                        </motion.span>
                      ))}
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </section>

          {/* Experience Section */}
          <section>
            <SectionHeading
              label="Experience"
              title="Where I've worked"
              description="Roles that blend code, design, and creative production."
            />
            <div className="relative">
              <div className="absolute left-4 md:left-8 top-2 bottom-2 w-px bg-border" />

              <div className="space-y-10">
                {experiences.map((exp, i) => (
                  <ScrollReveal key={exp.id} delay={i * 0.1}>
                    <div className="relative pl-12 md:pl-20">
                      <div className="absolute left-4 md:left-8 top-1.5 w-2.5 h-2.5 rounded-full bg-accent border-2 border-white shadow-sm -translate-x-[4.5px]" />

                      <div className="rounded-2xl bg-white border border-border p-6 hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-300">
                        <span className="inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full bg-accent-subtle text-accent mb-3">
                          {exp.period}
                        </span>
                        <h3 className="text-lg font-semibold text-foreground mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-accent text-sm font-medium mb-3">{exp.company}</p>
                        <p className="text-muted text-sm leading-relaxed mb-4">
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs font-medium px-2.5 py-1 rounded-full bg-surface text-muted border border-border-light"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </PageTransition>
  );
}
