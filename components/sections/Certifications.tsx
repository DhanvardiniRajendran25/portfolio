"use client";
import { motion } from "framer-motion";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { certifications } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="section relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Credentials" title="Certifications" />

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((c, i) => {
            const pct = c.score && c.maxScore ? Math.round((c.score / c.maxScore) * 100) : null;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group relative rounded-2xl border border-border bg-surface p-5 hover:border-primary/60 transition-colors"
              >
                {c.credly && (
                  <a
                    href={c.credly}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.title} — view credential`}
                    className="absolute inset-0 z-10 rounded-2xl"
                  />
                )}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-lg shrink-0"
                    style={{ backgroundColor: `${c.color}1a`, color: c.color }}
                  >
                    <BadgeCheck size={18} />
                  </span>
                  {c.credly && (
                    <ExternalLink
                      size={14}
                      className="text-muted-foreground group-hover:text-foreground transition-colors"
                    />
                  )}
                </div>
                <h3 className="font-semibold text-sm leading-tight mb-1">{c.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {c.issuer}
                  {c.issued ? ` · ${c.issued}` : ""}
                </p>

                {pct !== null && (
                  <div>
                    <div className="flex justify-between text-[11px] text-muted-foreground mb-1">
                      <span>Score</span>
                      <span className="font-mono text-foreground">
                        {c.score} / {c.maxScore}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-surface-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${c.color}, var(--accent))` }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
