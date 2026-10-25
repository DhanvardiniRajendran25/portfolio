"use client";
import { motion } from "framer-motion";
import { Code2, Server, LayoutPanelTop, Radio, Cloud, BrainCircuit, type LucideIcon } from "lucide-react";
import { skills } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  server: Server,
  layout: LayoutPanelTop,
  message: Radio,
  cloud: Cloud,
  brain: BrainCircuit,
};

export default function Skills() {
  return (
    <section id="skills" className="section relative overflow-hidden bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Toolbox"
          title="Skills & Technologies"
          subtitle="The stack I build with — backend-first, full-stack throughout, with an AI layer on top."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? Code2;
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="rounded-2xl border border-border bg-surface p-6 hover:border-primary/60 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-semibold">{cat.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-full bg-surface-2 border border-border text-foreground/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
