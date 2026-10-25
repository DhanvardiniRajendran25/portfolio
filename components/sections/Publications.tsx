"use client";
import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";
import { publications } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Publications() {
  return (
    <section id="publications" className="section relative overflow-hidden bg-surface/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Research"
          title="Publications"
          subtitle="Four peer-reviewed papers across Springer and IEEE in NLP, knowledge systems, and blockchain."
        />

        <div className="space-y-3">
          {publications.map((pub, i) => (
            <motion.a
              key={pub.title}
              href={pub.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 hover:border-primary/60 transition-colors"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                <FileText size={18} />
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm leading-snug group-hover:text-primary transition-colors">
                  {pub.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1.5 text-xs text-muted-foreground">
                  <span className="text-accent font-medium">{pub.venue}</span>
                  <span>{pub.date}</span>
                </div>
              </div>
              <ExternalLink
                size={15}
                className="text-muted-foreground group-hover:text-foreground transition-colors shrink-0 mt-1"
              />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
