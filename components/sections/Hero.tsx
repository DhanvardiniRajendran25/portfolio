"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { personal } from "@/lib/data";
import { ArrowDown, Sparkles, Mail } from "lucide-react";

function useIsDark() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return !mounted || resolvedTheme === "dark";
}

const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);
const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);
const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
  </svg>
);

const roles = [
  "Full-Stack Software Engineer",
  "Java & Spring Boot Engineer",
  "Backend Engineer",
  "Microservices Engineer",
  "AI / Multi-Agent Engineer",
];

/* ── Drifting asteroids (irregular rocks, slow parallax) ── */
function Asteroids() {
  const [rocks, setRocks] = useState<
    {
      id: number;
      x: number;
      y: number;
      driftX: number;
      driftY: number;
      size: number;
      rot: number;
      rotEnd: number;
      dur: number;
      delay: number;
      shape: string;
      opacity: number;
    }[]
  >([]);

  useEffect(() => {
    const shapes = [
      "60% 40% 50% 30% / 40% 60% 30% 70%",
      "50% 60% 40% 70% / 60% 30% 70% 40%",
      "70% 30% 60% 40% / 50% 60% 40% 50%",
      "40% 60% 70% 30% / 70% 40% 60% 30%",
      "55% 45% 65% 35% / 35% 65% 45% 55%",
    ];
    setRocks(
      Array.from({ length: 14 }).map((_, i) => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        return {
          id: i,
          x,
          y,
          driftX: (Math.random() - 0.5) * 180,
          driftY: (Math.random() - 0.5) * 120,
          size: 8 + Math.random() * 28,
          rot: Math.random() * 360,
          rotEnd: Math.random() * 360 + (Math.random() > 0.5 ? 360 : -360),
          dur: 22 + Math.random() * 24,
          delay: Math.random() * 8,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          opacity: 0.45 + Math.random() * 0.35,
        };
      }),
    );
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {rocks.map((r) => (
        <motion.div
          key={r.id}
          className="absolute"
          style={{
            left: `${r.x}%`,
            top: `${r.y}%`,
            width: r.size,
            height: r.size,
            borderRadius: r.shape,
            opacity: r.opacity,
            background:
              "radial-gradient(circle at 30% 30%, var(--foreground) 0%, var(--foreground) 40%, color-mix(in srgb, var(--foreground) 60%, transparent) 100%)",
            boxShadow:
              "inset -2px -3px 5px rgba(0,0,0,0.45), 0 0 12px color-mix(in srgb, var(--foreground) 20%, transparent)",
          }}
          animate={{
            x: [0, r.driftX, 0],
            y: [0, r.driftY, 0],
            rotate: [r.rot, r.rotEnd, r.rot],
          }}
          transition={{
            duration: r.dur,
            delay: r.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

/* ── Floating embers (light-mode replacement for asteroids) ── */
function Embers() {
  const [embers, setEmbers] = useState<
    {
      id: number;
      x: number;
      size: number;
      duration: number;
      delay: number;
      sway: number;
      opacity: number;
      hue: "primary" | "accent";
    }[]
  >([]);

  useEffect(() => {
    setEmbers(
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: 3 + Math.random() * 6,
        duration: 9 + Math.random() * 10,
        delay: Math.random() * 12,
        sway: 30 + Math.random() * 60,
        opacity: 0.4 + Math.random() * 0.45,
        hue: Math.random() > 0.5 ? "primary" : "accent",
      })),
    );
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {embers.map((e) => (
        <motion.div
          key={e.id}
          className="absolute rounded-full"
          style={{
            left: `${e.x}%`,
            bottom: -20,
            width: e.size,
            height: e.size,
            background: `radial-gradient(circle, var(--${e.hue}) 0%, color-mix(in srgb, var(--${e.hue}) 40%, transparent) 60%, transparent 100%)`,
            boxShadow: `0 0 10px var(--${e.hue}), 0 0 20px color-mix(in srgb, var(--${e.hue}) 40%, transparent)`,
          }}
          initial={{ y: 0, x: 0, opacity: 0 }}
          animate={{
            y: -1400,
            x: [0, e.sway, -e.sway * 0.7, e.sway * 0.4, 0],
            opacity: [0, e.opacity, e.opacity, 0],
          }}
          transition={{
            duration: e.duration,
            delay: e.delay,
            repeat: Infinity,
            ease: "linear",
            x: {
              duration: e.duration,
              delay: e.delay,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.25, 0.5, 0.75, 1],
            },
            opacity: {
              duration: e.duration,
              delay: e.delay,
              repeat: Infinity,
              times: [0, 0.1, 0.85, 1],
            },
          }}
        />
      ))}
    </div>
  );
}

/* ── Occasional meteor streaks ── */
function Meteors() {
  const isDark = useIsDark();
  const [meteors, setMeteors] = useState<
    {
      id: number;
      startX: number;
      startY: number;
      angle: number;
      length: number;
      duration: number;
      dx: number;
      dy: number;
    }[]
  >([]);

  useEffect(() => {
    let counter = 0;
    const spawn = () => {
      const startX = Math.random() * 80 + 10;
      const startY = -5;
      const angle = 110 + Math.random() * 40; // 110–150° = down + slight horizontal
      const length = 90 + Math.random() * 70;
      const duration = 1.1 + Math.random() * 0.6;
      const rad = (angle * Math.PI) / 180;
      const travel = 1500;
      const meteor = {
        id: counter++,
        startX,
        startY,
        angle,
        length,
        duration,
        dx: Math.cos(rad) * travel,
        dy: Math.sin(rad) * travel,
      };
      setMeteors((prev) => [...prev, meteor]);
      setTimeout(() => {
        setMeteors((prev) => prev.filter((m) => m.id !== meteor.id));
      }, duration * 1000 + 300);
    };

    const initial = setTimeout(spawn, isDark ? 800 : 1800);
    let timeoutId: ReturnType<typeof setTimeout>;
    const scheduleNext = () => {
      const minMs = isDark ? 800 : 5000;
      const rangeMs = isDark ? 1400 : 3000;
      timeoutId = setTimeout(
        () => {
          spawn();
          scheduleNext();
        },
        minMs + Math.random() * rangeMs,
      );
    };
    scheduleNext();

    return () => {
      clearTimeout(initial);
      clearTimeout(timeoutId);
      setMeteors([]);
    };
  }, [isDark]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {meteors.map((m) => (
        <motion.div
          key={m.id}
          className="absolute"
          style={{
            left: `${m.startX}%`,
            top: `${m.startY}%`,
            width: m.length,
            height: 2,
            background:
              "linear-gradient(to right, transparent 0%, color-mix(in srgb, var(--primary) 35%, transparent) 50%, var(--primary) 100%)",
            borderRadius: 999,
            boxShadow:
              "0 0 10px var(--primary), 0 0 20px color-mix(in srgb, var(--primary) 50%, transparent)",
            transformOrigin: "left center",
            rotate: `${m.angle}deg`,
          }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: m.dx, y: m.dy, opacity: [0, 1, 1, 0] }}
          transition={{
            duration: m.duration,
            ease: "linear",
            opacity: { times: [0, 0.08, 0.85, 1] },
          }}
        />
      ))}
    </div>
  );
}

/* ── Twinkling particles (client-only to avoid hydration mismatch) ── */
function Particles() {
  const isDark = useIsDark();
  const [pts, setPts] = useState<{ x: number; y: number; d: number; dur: number; size: number }[]>([]);
  useEffect(() => {
    const count = isDark ? 110 : 50;
    setPts(
      Array.from({ length: count }).map(() => ({
        x: Math.random() * 100,
        y: Math.random() * 100,
        d: Math.random() * 6,
        dur: 3 + Math.random() * 4,
        size: Math.random() > 0.85 ? 2 : 1,
      })),
    );
  }, [isDark]);
  return (
    <div className="absolute inset-0 pointer-events-none">
      {pts.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-foreground/50"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.4, 1.4, 0.4] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.d, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ── Animated background orbs + grid + aurora ── */
function AmbientBackground() {
  const isDark = useIsDark();
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large gradient orbs */}
      <motion.div
        className="absolute -top-40 -left-40 w-[40rem] h-[40rem] rounded-full"
        style={{ background: "radial-gradient(circle, var(--orb-1) 0%, transparent 70%)" }}
        animate={{ x: [0, 100, -50, 0], y: [0, -80, 60, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -top-20 right-0 w-[35rem] h-[35rem] rounded-full"
        style={{ background: "radial-gradient(circle, var(--orb-2) 0%, transparent 70%)" }}
        animate={{ x: [0, -120, 60, 0], y: [0, 80, -40, 0], scale: [1, 0.9, 1.15, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 w-[45rem] h-[45rem] rounded-full"
        style={{ background: "radial-gradient(circle, var(--orb-3) 0%, transparent 70%)" }}
        animate={{ x: [0, 80, -100, 0], y: [0, -60, 80, 0], scale: [1, 1.05, 0.9, 1] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      {/* Mid-depth layer: asteroids (dark) ↔ embers (light) */}
      {isDark ? <Asteroids /> : <Embers />}

      {/* Particles (foreground dust) */}
      <Particles />

      {/* Meteors (top layer, occasional streaks) */}
      <Meteors />

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      <AmbientBackground />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24 pb-16">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-bold leading-[0.95] tracking-tight mb-6"
        >
          <span className="block text-5xl sm:text-7xl md:text-8xl gradient-text">
            {personal.name.split(" ")[0]}
          </span>
          <span className="block text-5xl sm:text-7xl md:text-8xl text-foreground">
            {personal.name.split(" ")[1]}
          </span>
        </motion.h1>

        {/* Cycling role */}
        <div className="h-10 sm:h-12 md:h-14 mb-6 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={roles[roleIndex]}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl sm:text-2xl md:text-3xl font-medium text-accent tracking-tight"
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-foreground/70 leading-relaxed mb-8"
        >
          {personal.tagline}
        </motion.p>

        {/* Availability pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-surface/40 backdrop-blur-sm text-xs text-muted-foreground mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          {personal.availability}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-all duration-200 shadow-lg shadow-primary/30"
          >
            <Sparkles size={15} />
            View My Work
          </a>
          <a
            href={personal.resume}
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-surface/50 backdrop-blur-sm text-sm font-medium text-foreground hover:border-primary hover:bg-surface transition-all duration-200"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary transition-all duration-200"
          >
            Let&apos;s Connect
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex items-center justify-center gap-5 text-muted-foreground"
        >
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-foreground hover:scale-110 transition-all duration-200"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-foreground hover:scale-110 transition-all duration-200"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={personal.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="hover:text-foreground hover:scale-110 transition-all duration-200"
          >
            <InstagramIcon size={18} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="hover:text-foreground hover:scale-110 transition-all duration-200"
          >
            <Mail size={18} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
