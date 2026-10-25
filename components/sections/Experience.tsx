"use client";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { experience } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="section relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Where I've Built"
          title="Experience"
          subtitle="Nearly three years shipping production software at Optum, plus research and full-stack internships."
        />

        <div className="relative">
          {/* vertical rail */}
          <div className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-border to-transparent" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <motion.div
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: Math.min(i * 0.05, 0.3) }}
                className="relative pl-14 sm:pl-16"
              >
                {/* monogram node */}
                <div className="absolute left-0 top-0 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20">
                  {exp.company.charAt(0)}
                </div>

                <div className="rounded-2xl border border-border bg-surface p-5 sm:p-6 hover:border-primary/50 transition-colors duration-200">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold leading-tight">{exp.role}</h3>
                      <p className="text-sm text-primary font-medium">{exp.company}</p>
                    </div>
                    <div className="text-right text-xs text-muted-foreground shrink-0">
                      <div className="font-mono">{exp.period}</div>
                      <div className="flex items-center gap-1 justify-end mt-0.5">
                        <MapPin size={11} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-2.5 text-sm text-foreground/80 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2 py-0.5 rounded-full bg-surface-2 border border-border text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
