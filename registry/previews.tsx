"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Sun, Moon, Zap, Shield, Rocket, Star } from "lucide-react";
import { previewsMore } from "./previews-more";
import { stylePreviews } from "./styles";
import { effectPreviews } from "./effects";
import { motionPreviews } from "./motion";
import { sectionPreviews } from "./sections";
import { archPreviews } from "./architecture";
import { layoutPreviews } from "./layout";
import { templatePreviews } from "./templates";

/**
 * REGISTRY OF LIVE PREVIEWS.
 * Each design's `preview:` frontmatter id maps to a component here.
 * To add a preview: build a self-contained client component and register it in
 * the `previews` map at the bottom. See docs/content-authoring.md.
 */

function Center({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      className={`flex min-h-dvh w-full items-center justify-center p-8 ${
        dark ? "bg-slate-950" : "bg-slate-50"
      }`}
    >
      {children}
    </div>
  );
}

/* 1. Magnetic Button */
function MagneticButton() {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(0, { stiffness: 150, damping: 15 });
  const y = useSpring(0, { stiffness: 150, damping: 15 });
  return (
    <Center>
      <motion.button
        ref={ref}
        style={{ x, y }}
        onMouseMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          x.set((e.clientX - (r.left + r.width / 2)) * 0.4);
          y.set((e.clientY - (r.top + r.height / 2)) * 0.4);
        }}
        onMouseLeave={() => { x.set(0); y.set(0); }}
        className="rounded-full bg-slate-900 px-8 py-4 font-medium text-white shadow-lg"
      >
        Hover me
      </motion.button>
    </Center>
  );
}

/* 2. Shimmer Button */
function ShimmerButton() {
  return (
    <Center>
      <button className="relative overflow-hidden rounded-full bg-slate-900 px-8 py-4 font-medium text-white">
        <span className="relative z-10">Get started</span>
        <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </button>
    </Center>
  );
}

/* 3. Glassmorphism Card */
function GlassmorphismCard() {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden p-8">
      <div className="absolute -left-10 top-10 h-72 w-72 rounded-full bg-fuchsia-500 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-cyan-400 blur-3xl" />
      <div className="relative w-80 rounded-2xl border border-white/20 bg-white/10 p-6 shadow-xl backdrop-blur-xl">
        <div className="bg-gradient-to-b from-white/15 to-transparent" />
        <h3 className="text-lg font-semibold text-white">Frosted panel</h3>
        <p className="mt-2 text-sm text-white/70">
          Translucent fill, backdrop blur, and a hairline light border floating over color.
        </p>
        <button className="mt-4 rounded-lg bg-white/20 px-4 py-2 text-sm font-medium text-white backdrop-blur">
          Action
        </button>
      </div>
    </div>
  );
}

/* 4. Neo-Brutalism Card */
function NeoBrutalismCard() {
  return (
    <Center>
      <div className="w-80 border-2 border-black bg-yellow-300 p-6 shadow-[6px_6px_0_0_#000] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_0_#000]">
        <h3 className="text-xl font-extrabold text-black">Ship it loud</h3>
        <p className="mt-2 text-sm font-medium text-black">
          Thick borders, hard offset shadows, flat saturated color.
        </p>
        <button className="mt-4 border-2 border-black bg-white px-4 py-2 font-bold text-black shadow-[4px_4px_0_0_#000] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#000]">
          Get started
        </button>
      </div>
    </Center>
  );
}

/* 5. Aurora Background */
function AuroraBackground() {
  return (
    <div className="relative isolate flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-950">
      <div className="absolute -left-32 top-0 h-96 w-96 animate-[drift_18s_ease-in-out_infinite] rounded-full bg-fuchsia-500/40 blur-3xl mix-blend-screen" />
      <div className="absolute right-0 top-24 h-96 w-96 animate-[drift_22s_ease-in-out_infinite] rounded-full bg-cyan-400/40 blur-3xl mix-blend-screen" />
      <div className="absolute bottom-0 left-1/3 h-96 w-96 animate-[drift_26s_ease-in-out_infinite] rounded-full bg-indigo-500/40 blur-3xl mix-blend-screen" />
      <h2 className="relative text-center text-4xl font-bold text-white">Aurora</h2>
    </div>
  );
}

/* 6. Bento Grid */
function BentoGrid() {
  return (
    <Center>
      <div className="grid w-full max-w-xl auto-rows-[110px] grid-cols-3 gap-3">
        <div className="col-span-2 row-span-2 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 p-5 text-white">
          <Rocket className="h-6 w-6" />
          <p className="mt-3 font-semibold">Hero feature</p>
        </div>
        <div className="rounded-2xl border bg-white p-4"><Zap className="h-5 w-5" /><p className="mt-2 text-sm font-medium">Fast</p></div>
        <div className="rounded-2xl border bg-white p-4"><Shield className="h-5 w-5" /><p className="mt-2 text-sm font-medium">Secure</p></div>
        <div className="col-span-2 rounded-2xl border bg-white p-4"><Star className="h-5 w-5" /><p className="mt-2 text-sm font-medium">Wide highlight</p></div>
        <div className="rounded-2xl border bg-white p-4"><p className="text-sm font-medium">More</p></div>
      </div>
    </Center>
  );
}

/* 7. Spotlight Card */
function SpotlightCard() {
  return (
    <Center dark>
      <div
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
          e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
        }}
        className="group relative w-80 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-6"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: "radial-gradient(240px circle at var(--x) var(--y), rgba(255,255,255,.12), transparent 40%)" }}
        />
        <div className="relative">
          <h3 className="text-lg font-semibold text-white">Spotlight</h3>
          <p className="mt-2 text-sm text-white/60">Move your cursor across the card — the glow follows.</p>
        </div>
      </div>
    </Center>
  );
}

/* 8. Animated Gradient Border */
function AnimatedGradientBorder() {
  return (
    <Center dark>
      <div
        className="rounded-2xl p-[2px]"
        style={{
          background: "conic-gradient(from var(--angle), #6366f1, #ec4899, #22d3ee, #6366f1)",
          animation: "spin-angle 4s linear infinite",
        }}
      >
        <div className="rounded-[calc(1rem-2px)] bg-slate-950 px-8 py-6 text-center text-white">
          <p className="text-sm uppercase tracking-widest text-white/50">Pro</p>
          <p className="mt-1 text-2xl font-bold">Animated border</p>
        </div>
      </div>
    </Center>
  );
}

/* 9. Text Split Reveal */
function TextSplitReveal() {
  const [key, setKey] = useState(0);
  const parent = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
  const child = {
    hidden: { y: 24, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  };
  return (
    <Center>
      <div className="text-center">
        <motion.h2 key={key} variants={parent} initial="hidden" animate="show" className="text-4xl font-bold text-slate-900">
          {"Build beautiful UI".split(" ").map((w, i) => (
            <motion.span key={i} variants={child} className="mr-2 inline-block">{w}</motion.span>
          ))}
        </motion.h2>
        <button onClick={() => setKey((k) => k + 1)} className="mt-6 rounded-full border px-4 py-2 text-sm text-slate-600">Replay</button>
      </div>
    </Center>
  );
}

/* 10. 3D Tilt Card */
function TiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 200, damping: 18 });
  const ry = useSpring(0, { stiffness: 200, damping: 18 });
  return (
    <Center dark>
      <div style={{ perspective: 800 }}>
        <motion.div
          ref={ref}
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          onMouseMove={(e) => {
            const r = ref.current!.getBoundingClientRect();
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 18);
            rx.set(-((e.clientY - r.top) / r.height - 0.5) * 18);
          }}
          onMouseLeave={() => { rx.set(0); ry.set(0); }}
          className="grid h-64 w-80 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-600 p-6 text-center text-white shadow-2xl"
        >
          <div>
            <Star className="mx-auto h-8 w-8" />
            <p className="mt-3 text-xl font-bold">Tilt me</p>
          </div>
        </motion.div>
      </div>
    </Center>
  );
}

/* 11. Gradient Text */
function GradientText() {
  return (
    <Center>
      <h1 className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-center text-5xl font-extrabold text-transparent">
        Build beautiful UI
      </h1>
    </Center>
  );
}

/* 12. Dark Mode Toggle (scoped to the demo card) */
function DarkModeToggle() {
  const [dark, setDark] = useState(true);
  return (
    <Center>
      <div className={`grid w-80 place-items-center gap-5 rounded-2xl border p-8 transition-colors ${dark ? "bg-slate-900" : "bg-white"}`}>
        <p className={`text-sm font-medium ${dark ? "text-white" : "text-slate-900"}`}>
          {dark ? "Dark" : "Light"} mode
        </p>
        <button
          onClick={() => setDark((v) => !v)}
          className={`flex h-9 w-16 items-center rounded-full p-1 transition-colors ${dark ? "bg-slate-700" : "bg-slate-300"}`}
        >
          <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="grid h-7 w-7 place-items-center rounded-full bg-white shadow"
            style={{ marginLeft: dark ? "auto" : 0 }}>
            {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </motion.span>
        </button>
      </div>
    </Center>
  );
}

/* 13. Custom Cursor (scoped to the demo area) */
function CustomCursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 250, damping: 30 });
  const ry = useSpring(y, { stiffness: 250, damping: 30 });
  useEffect(() => {
    const move = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <div className="relative min-h-dvh w-full cursor-none bg-slate-950">
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-lg text-white/70">Move your cursor here</p>
      </div>
      <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-white" />
      <motion.div style={{ x: rx, y: ry }} className="pointer-events-none fixed left-0 top-0 -ml-4 -mt-4 h-8 w-8 rounded-full border border-white/60" />
    </div>
  );
}

/* 14. Skeleton Loader */
function SkeletonLoader() {
  function S({ className = "" }: { className?: string }) {
    return (
      <div className={`relative overflow-hidden rounded-md bg-slate-200 ${className}`}>
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      </div>
    );
  }
  return (
    <Center>
      <div className="w-80 rounded-2xl border bg-white p-5">
        <div className="flex items-center gap-3">
          <S className="h-12 w-12 rounded-full" />
          <div className="flex-1 space-y-2">
            <S className="h-3 w-2/3" />
            <S className="h-3 w-1/3" />
          </div>
        </div>
        <div className="mt-5 space-y-2">
          <S className="h-3 w-full" />
          <S className="h-3 w-full" />
          <S className="h-3 w-4/5" />
        </div>
      </div>
    </Center>
  );
}

export const previews: Record<string, React.ComponentType> = {
  "magnetic-button": MagneticButton,
  "shimmer-button": ShimmerButton,
  "glassmorphism-card": GlassmorphismCard,
  "neo-brutalism-card": NeoBrutalismCard,
  "aurora-background": AuroraBackground,
  "bento-grid": BentoGrid,
  "spotlight-card": SpotlightCard,
  "animated-gradient-border": AnimatedGradientBorder,
  "text-split-reveal": TextSplitReveal,
  "3d-tilt-card": TiltCard,
  "gradient-text": GradientText,
  "dark-mode-toggle": DarkModeToggle,
  "custom-cursor": CustomCursor,
  "skeleton-loader": SkeletonLoader,
  ...previewsMore,
  ...stylePreviews,
  ...effectPreviews,
  ...motionPreviews,
  ...sectionPreviews,
  ...archPreviews,
  ...layoutPreviews,
  ...templatePreviews,
};

export function hasPreview(id?: string): boolean {
  return Boolean(id && id in previews);
}
