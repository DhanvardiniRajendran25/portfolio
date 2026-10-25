"use client";
import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Education() {
  return (
    <section id="education" className="section relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Academics" title="Education" />

        <div className="grid md:grid-cols-2 gap-5">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-surface p-6 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start gap-3 mb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                  <GraduationCap size={22} />
                </span>
                <div>
                  <h3 className="font-semibold leading-tight">{edu.institution}</h3>
                  <p className="text-sm text-primary">{edu.degree}</p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                    <span className="font-mono">{edu.period}</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={10} /> {edu.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                  GPA {edu.gpa}
                </span>
                {edu.highlights.map((h) => (
                  <span
                    key={h}
                    className="text-[11px] px-2 py-0.5 rounded-full bg-surface-2 border border-border text-muted-foreground"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                Relevant coursework
              </p>
              <div className="flex flex-wrap gap-1.5">
                {edu.courses.map((c) => (
                  <span key={c} className="text-[11px] text-foreground/70">
                    {c}
                    <span className="mx-1 text-border">·</span>
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
