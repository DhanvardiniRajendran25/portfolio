"use client";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section relative overflow-hidden bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="In Their Words"
          title="What People Say"
          subtitle="Engineering managers, directors, and professors who've worked with me."
        />

        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3) }}
              className="mb-5 break-inside-avoid rounded-2xl border border-border bg-surface p-6 hover:border-primary/50 transition-colors"
            >
              <Quote size={22} className="text-primary/40 mb-3" />
              <blockquote className="text-sm text-foreground/80 leading-relaxed mb-4">
                {t.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-3 border-t border-border/70">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground text-sm font-bold shrink-0">
                  {t.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold leading-tight">{t.name}</div>
                  <div className="text-xs text-muted-foreground leading-tight">
                    {t.role} · {t.company}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
