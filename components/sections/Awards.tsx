"use client";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import { awards } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Awards() {
  return (
    <section id="awards" className="section relative overflow-hidden bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Recognition"
          title="Awards & Honors"
          subtitle="From production delivery at Optum to global recognition from AWS and Northeastern."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {awards.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="relative rounded-2xl border border-border bg-surface p-6 overflow-hidden hover:border-primary/60 transition-colors"
            >
              <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-primary/10 blur-2xl" />
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground mb-4">
                <Trophy size={18} />
              </span>
              <h3 className="font-semibold leading-tight mb-1">{a.title}</h3>
              <p className="text-xs text-primary font-medium mb-1">{a.org}</p>
              <p className="text-[11px] text-muted-foreground font-mono mb-3">{a.date}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{a.description}</p>
              <span className="inline-block text-[11px] px-2.5 py-1 rounded-full bg-accent/10 text-accent font-medium">
                {a.badge}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
