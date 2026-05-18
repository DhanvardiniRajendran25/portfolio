"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { impactStats } from "@/lib/data";

function AnimatedCounter({
  value,
  suffix,
  unit,
  duration = 2,
}: {
  value: number;
  suffix: string;
  unit: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Number(v.toFixed(value % 1 !== 0 ? 1 : 0))),
    });
    return controls.stop;
  }, [inView, value, duration]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
      {unit && <span className="text-xl font-normal text-muted-foreground ml-0.5">{unit}</span>}
    </span>
  );
}

export default function ImpactStrip() {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Faint gradient line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center text-xs tracking-widest uppercase text-muted-foreground mb-10"
        >
          By the numbers
        </motion.p>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-px bg-border rounded-2xl overflow-hidden shadow-xl shadow-black/5">
          {impactStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.07, duration: 0.5, ease: "easeOut" }}
              className="bg-surface flex flex-col items-center justify-center py-8 px-3 text-center group hover:bg-surface-2 transition-colors duration-200"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text tabular-nums leading-none mb-2">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  unit={stat.unit}
                  duration={1.8 + i * 0.1}
                />
              </div>
              <p className="text-xs text-muted-foreground leading-tight">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
