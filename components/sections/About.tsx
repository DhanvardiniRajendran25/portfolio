"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { personal, journeyMap } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  const paragraphs = personal.about.split("\n\n");

  return (
    <section id="about" className="section relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Who I Am"
          title="About"
          subtitle="Full-stack engineer who ships production software — and owns it end to end."
        />

        {/* Intro: portrait + prose */}
        <div className="grid lg:grid-cols-[320px_1fr] gap-10 lg:gap-14 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto lg:mx-0 w-56 lg:w-full max-w-[320px]"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden gradient-border">
              <Image
                src="/dee.jpg"
                alt={personal.name}
                fill
                className="object-cover"
                sizes="320px"
                priority={false}
              />
            </div>
            <div className="absolute -bottom-3 -right-3 px-4 py-2 rounded-xl bg-surface border border-border shadow-lg text-xs font-medium">
              <span className="gradient-text font-semibold">{personal.shortName}</span> · Boston, MA
            </div>
          </motion.div>

          <div className="space-y-5">
            {paragraphs.map((p, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="text-[15px] sm:text-base leading-relaxed text-foreground/80"
              >
                {p}
              </motion.p>
            ))}
          </div>
        </div>

        {/* Principles */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {personal.principles.map((pr, i) => (
            <motion.div
              key={pr.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="rounded-2xl border border-border bg-surface p-5 hover:border-primary/60 transition-colors duration-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono text-primary">0{i + 1}</span>
                <h3 className="font-semibold text-sm">{pr.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{pr.body}</p>
            </motion.div>
          ))}
        </div>

        {/* Journey timeline */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-xs tracking-widest uppercase text-muted-foreground mb-6"
        >
          The journey so far
        </motion.p>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 snap-x">
          {journeyMap.map((j, i) => (
            <motion.div
              key={`${j.year}-${j.label}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.4) }}
              className="snap-start shrink-0 w-44 rounded-xl border border-border bg-surface/60 p-4"
            >
              <div className="text-xs font-mono text-primary mb-1">{j.year}</div>
              <div className="text-sm font-semibold leading-tight">{j.label}</div>
              <div className="text-xs text-muted-foreground mt-1 leading-snug">{j.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
