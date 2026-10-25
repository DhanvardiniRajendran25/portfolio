"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Star } from "lucide-react";
import { projects } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

type Filter = "all" | "fs" | "ai";

const GithubIcon = Github;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fs", label: "Backend & Full-Stack" },
  { id: "ai", label: "AI & ML" },
];

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = projects.filter(
    (p) => filter === "all" || (p.track as readonly string[]).includes(filter),
  );

  return (
    <section id="projects" className="section relative overflow-hidden bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Projects"
          subtitle="From distributed backends and full-stack platforms to multi-agent AI systems."
        />

        {/* Filter toggle */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex gap-1 p-1 rounded-full border border-border bg-surface">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 ${
                  filter === f.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {filter === f.id && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.a
                key={p.id}
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col rounded-2xl border border-border bg-surface p-5 hover:border-primary/60 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg leading-tight group-hover:text-primary transition-colors">
                      {p.title}
                    </h3>
                    {p.featured && (
                      <span title="Featured" className="text-primary">
                        <Star size={13} fill="currentColor" />
                      </span>
                    )}
                  </div>
                  <GithubIcon
                    size={17}
                    className="text-muted-foreground group-hover:text-foreground transition-colors shrink-0 mt-1"
                  />
                </div>

                <p className="text-xs text-accent font-medium mb-3">{p.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{p.description}</p>

                {/* metrics */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {p.metrics.map((m) => (
                    <span
                      key={m}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary font-medium"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* stack */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/70">
                  {p.tags.map((t) => (
                    <span key={t} className="text-[11px] text-muted-foreground">
                      {t}
                      <span className="mx-1 text-border">·</span>
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
