"use client";
import { motion } from "framer-motion";
import { Users, ExternalLink } from "lucide-react";
import { extracurricular } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Extracurricular() {
  return (
    <section id="extracurricular" className="section relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Beyond the Code" title="Leadership & Community" />

        <div className="grid sm:grid-cols-3 gap-4">
          {extracurricular.map((e, i) => (
            <motion.div
              key={e.org}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative rounded-2xl border border-border bg-surface p-5 hover:border-primary/60 transition-colors"
            >
              {e.link && (
                <a
                  href={e.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${e.org} — visit site`}
                  className="absolute inset-0 z-10 rounded-2xl"
                />
              )}
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Users size={17} />
                </span>
                {e.link && (
                  <ExternalLink
                    size={14}
                    className="text-muted-foreground group-hover:text-foreground transition-colors"
                  />
                )}
              </div>
              <h3 className="font-semibold text-sm leading-tight">{e.role}</h3>
              <p className="text-xs text-primary font-medium mb-1">{e.org}</p>
              <p className="text-[11px] text-muted-foreground font-mono mb-2">{e.period}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{e.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
