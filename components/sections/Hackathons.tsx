"use client";
import { motion } from "framer-motion";
import { Github, ExternalLink, Zap, Users } from "lucide-react";
import { hackathons } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Hackathons() {
  return (
    <section id="hackathons" className="section relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Build Fast"
          title="Hackathons"
          subtitle="Shipping working products under a deadline — Google DeepMind, AWS, and WECode."
        />

        <div className="grid md:grid-cols-3 gap-5">
          {hackathons.map((h, i) => (
            <motion.div
              key={h.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="flex flex-col rounded-2xl border border-border bg-surface p-6 hover:border-primary/60 transition-colors"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Zap size={17} />
                </span>
                <div>
                  <h3 className="font-semibold text-sm leading-tight">{h.name}</h3>
                  <p className="text-[11px] text-muted-foreground font-mono">{h.date}</p>
                </div>
              </div>

              <p className="text-sm font-medium text-accent mb-1">{h.project}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{h.description}</p>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {h.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-surface-2 border border-border text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border/70">
                {h.team && (
                  <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Users size={11} /> {h.team}
                  </span>
                )}
                <div className="flex items-center gap-3 ml-auto">
                  {h.github && (
                    <a
                      href={h.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github size={15} />
                    </a>
                  )}
                  {h.demo && (
                    <a
                      href={h.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Live demo"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
