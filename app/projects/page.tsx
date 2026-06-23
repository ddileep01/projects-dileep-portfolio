"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/page-transition";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projects, type ProjectCategory } from "@/lib/data";

const filters: { label: string; value: ProjectCategory | "all" }[] = [
  { label: "All Work", value: "all" },
  { label: "Development", value: "development" },
  { label: "Design", value: "design" },
  { label: "Video", value: "video" },
  { label: "Motion", value: "motion" },
  { label: "Photography", value: "photography" },
];

export default function ProjectsPage() {
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <PageTransition>
      {/* Hero area */}
      <div className="bg-gradient-to-b from-surface to-white pt-32 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            label="Projects"
            title="Things I've created"
            description="From full-stack apps to brand identities, video edits, motion graphics, and photography."
          />

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActive(f.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === f.value
                    ? "bg-accent text-white shadow-[0_2px_8px_rgba(13,148,136,0.25)]"
                    : "bg-white text-muted border border-border hover:text-foreground hover:border-border"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((project, i) => (
                <ProjectCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted">
              No projects in this category yet.
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}
