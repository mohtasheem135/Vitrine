import type { ReactNode, CSSProperties } from "react";
import { Heart, Menu, Bell } from "lucide-react";

/**
 * MOTION SCENES — one self-running animated demo per Motion & Animation pattern.
 * Loops on its own (CSS keyframes via inline `animation`, defined in globals.css as
 * mo-*), so it demonstrates the motion in both the card thumbnail and the live preview
 * with no interaction. Pure JSX (no hooks) → cheap to render many at once.
 */

function Scene({ children, className = "", style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return <div className={`absolute inset-0 flex items-center justify-center overflow-hidden ${className}`} style={style}>{children}</div>;
}
const anim = (a: string): CSSProperties => ({ animation: a });

type Render = () => ReactNode;

export const MOTION_SPECS: Record<string, Render> = {
  /* ---------- Micro-interactions ---------- */
  "button-press": () => (<Scene className="bg-slate-100"><div className="rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white shadow-lg" style={anim("mo-press 1.5s ease-in-out infinite")}>Click me</div></Scene>),
  ripple: () => (
    <Scene className="bg-slate-100">
      <div className="relative overflow-hidden rounded-xl bg-slate-900 px-6 py-3 font-medium text-white">
        Ripple
        <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40" style={anim("mo-ripple 1.8s ease-out infinite")} />
      </div>
    </Scene>
  ),
  "like-heart-burst": () => (
    <Scene className="bg-slate-950">
      <div className="relative">
        <Heart className="h-12 w-12 fill-rose-500 text-rose-500" style={anim("mo-pop 1.8s ease-in-out infinite")} />
        {[0, 60, 120, 180, 240, 300].map((d) => (<span key={d} className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-rose-400" style={{ transform: `rotate(${d}deg) translateY(-18px)`, ...anim("mo-fade 1.8s ease-out infinite") }} />))}
      </div>
    </Scene>
  ),
  "toggle-switch": () => (
    <Scene className="bg-slate-100">
      <div className="flex h-9 w-16 items-center rounded-full bg-emerald-500 p-1">
        <span className="h-7 w-7 rounded-full bg-white shadow" style={anim("mo-togglex 1.6s ease-in-out infinite alternate")} />
      </div>
    </Scene>
  ),
  "checkbox-check": () => (
    <Scene className="bg-slate-100">
      <div className="grid h-12 w-12 place-items-center rounded-lg bg-indigo-600">
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 6" strokeDasharray="24" strokeDashoffset="24" style={anim("mo-draw 2s ease-in-out infinite")} /></svg>
      </div>
    </Scene>
  ),
  "animated-hamburger": () => (<Scene className="bg-slate-900"><Menu className="h-10 w-10 text-white" style={anim("mo-wiggle 1.4s ease-in-out infinite")} /></Scene>),

  /* ---------- Scroll Animations ---------- */
  "scroll-reveal": () => (<Scene className="bg-slate-50">{[0, 1, 2].map((i) => (<div key={i} className="absolute h-8 w-40 rounded-lg bg-indigo-500" style={{ top: `${30 + i * 26}%`, ...anim(`mo-fade 3s ease-in-out ${i * 0.3}s infinite`) }} />))}</Scene>),
  "parallax-scroll": () => (
    <Scene className="bg-slate-900">
      <div className="absolute h-24 w-24 rounded-full bg-indigo-500/40 blur-xl" style={anim("vfx-float 6s ease-in-out infinite")} />
      <div className="absolute h-16 w-16 rounded-full bg-fuchsia-500/60" style={anim("vfx-float 3s ease-in-out infinite")} />
      <span className="relative font-semibold text-white">Parallax</span>
    </Scene>
  ),
  scrollytelling: () => (
    <Scene className="bg-slate-950">
      <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-cyan-400 to-indigo-500" style={anim("mo-sqcircle 4s ease-in-out infinite")} />
      <div className="absolute right-8 flex flex-col gap-2">{[0, 1, 2].map((i) => (<span key={i} className="h-2 w-16 rounded bg-white/70" style={anim(`mo-fade 4s ease-in-out ${i}s infinite`)} />))}</div>
    </Scene>
  ),
  "horizontal-scroll": () => (
    <Scene className="bg-slate-100">
      <div className="flex gap-3" style={anim("vfx-wave 6s linear infinite")}>{Array.from({ length: 8 }).map((_, i) => (<div key={i} className="grid h-20 w-28 shrink-0 place-items-center rounded-xl bg-indigo-500 font-bold text-white">{i + 1}</div>))}</div>
    </Scene>
  ),
  "sticky-stack": () => (
    <Scene className="bg-slate-100">
      {[0, 1, 2].map((i) => (<div key={i} className="absolute h-20 w-44 rounded-xl border border-black/10 bg-white shadow-lg" style={{ transform: `translateY(${i * 10 - 10}px) scale(${1 - i * 0.06})`, zIndex: 3 - i, ...anim("vfx-float 4s ease-in-out infinite") }} />))}
    </Scene>
  ),

  /* ---------- Transitions ---------- */
  "page-transition": () => (
    <Scene className="bg-slate-900">
      <div className="absolute h-28 w-44 rounded-xl bg-indigo-500" style={anim("mo-slide 3s ease-in-out infinite")} />
    </Scene>
  ),
  "shared-element": () => (<Scene className="bg-slate-950"><div className="h-10 w-10 bg-fuchsia-500" style={anim("mo-shared 3.5s ease-in-out infinite")} /></Scene>),
  "stagger-children": () => (<Scene className="bg-slate-50"><div className="flex flex-col gap-2">{[0, 1, 2, 3].map((i) => (<span key={i} className="h-4 w-40 rounded bg-indigo-500" style={anim(`mo-slide 2.5s ease-out ${i * 0.15}s infinite`)} />))}</div></Scene>),
  "accordion-expand": () => (
    <Scene className="bg-slate-50">
      <div className="w-48 overflow-hidden rounded-xl border border-black/10 bg-white">
        <div className="flex items-center justify-between p-3 text-sm font-medium text-slate-700">Section <span>▾</span></div>
        <div className="origin-top px-3 pb-3" style={anim("mo-accordion 3s ease-in-out infinite")}><div className="h-2 w-full rounded bg-slate-200" /><div className="mt-1 h-2 w-2/3 rounded bg-slate-200" /></div>
      </div>
    </Scene>
  ),
  "modal-enter": () => (
    <Scene className="bg-slate-900/80">
      <div className="w-44 rounded-2xl bg-white p-4 shadow-2xl" style={anim("mo-scale 2.8s ease-in-out infinite")}><div className="h-2.5 w-20 rounded bg-slate-700" /><div className="mt-2 h-2 w-32 rounded bg-slate-200" /></div>
    </Scene>
  ),

  /* ---------- Text Animation ---------- */
  typewriter: () => (
    <Scene className="bg-[#0d1117]">
      <span className="overflow-hidden whitespace-nowrap border-r-2 border-emerald-400 font-mono text-base text-emerald-300" style={{ animation: "mo-type 3s steps(16) infinite alternate, mo-caret 0.8s step-end infinite" }}>npm run build</span>
    </Scene>
  ),
  "word-stagger": () => (<Scene className="bg-slate-50"><div className="text-2xl font-bold text-slate-900">{"Build beautiful UI".split(" ").map((w, i) => (<span key={i} className="mr-1.5 inline-block" style={anim(`mo-fade 3s ease-out ${i * 0.25}s infinite`)}>{w}</span>))}</div></Scene>),
  "kinetic-typography": () => (<Scene className="bg-black"><span className="text-4xl font-black uppercase text-white" style={anim("mo-elastic 2s ease-in-out infinite")}>MOVE</span></Scene>),
  "text-scramble": () => (<Scene className="bg-slate-950"><div className="font-mono text-xl tracking-widest text-cyan-300">{"DECODE".split("").map((c, i) => (<span key={i} className="inline-block" style={anim(`mo-fade 1.6s steps(2) ${i * 0.12}s infinite`)}>{c}</span>))}</div></Scene>),
  "wavy-text": () => (<Scene className="bg-indigo-600"><div className="text-3xl font-extrabold text-white">{"WAVY".split("").map((c, i) => (<span key={i} className="inline-block" style={anim(`mo-wave-y 1.4s ease-in-out ${i * 0.1}s infinite`)}>{c}</span>))}</div></Scene>),
  "rotating-words": () => (
    <Scene className="bg-slate-50">
      <div className="flex items-baseline gap-2 text-2xl font-bold text-slate-900">Build<span className="inline-block h-8 overflow-hidden text-indigo-600"><span className="flex flex-col" style={anim("mo-words 4s ease-in-out infinite")}><span className="h-8">faster</span><span className="h-8">bolder</span><span className="h-8">better</span><span className="h-8">faster</span></span></span></div>
    </Scene>
  ),

  /* ---------- Physics & Gesture ---------- */
  "spring-motion": () => (<Scene className="bg-slate-100"><div className="h-14 w-14 rounded-full bg-indigo-600 shadow-lg" style={anim("mo-spring 2s cubic-bezier(.25,1.4,.5,1) infinite")} /></Scene>),
  "drag-throw": () => (<Scene className="bg-slate-900"><div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 shadow-lg" style={anim("mo-swipe 2.6s ease-in-out infinite")} /></Scene>),
  elastic: () => (<Scene className="bg-slate-100"><div className="h-16 w-16 rounded-2xl bg-fuchsia-500" style={anim("mo-elastic 2s ease-in-out infinite")} /></Scene>),
  "swipe-card": () => (
    <Scene className="bg-slate-200">
      <div className="absolute h-28 w-44 rounded-2xl bg-white shadow" style={{ transform: "scale(0.94) translateY(8px)" }} />
      <div className="absolute h-28 w-44 rounded-2xl bg-gradient-to-br from-rose-400 to-fuchsia-500 shadow-xl" style={anim("mo-swipe 2.8s ease-in-out infinite")} />
    </Scene>
  ),
  "pull-to-refresh": () => (
    <Scene className="bg-slate-100">
      <div className="flex flex-col items-center gap-3" style={anim("mo-pull 2s ease-in-out infinite")}>
        <div className="h-7 w-7 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
        <div className="h-3 w-40 rounded bg-white" /><div className="h-3 w-40 rounded bg-white" />
      </div>
    </Scene>
  ),
  "jelly-wobble": () => (<Scene className="bg-amber-300"><div className="h-16 w-16 rounded-2xl bg-rose-500" style={anim("mo-jelly 1.8s ease-in-out infinite")} /></Scene>),

  /* ---------- Loading & Progress ---------- */
  spinner: () => (<Scene className="bg-slate-950"><div className="h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-cyan-400" /></Scene>),
  "dots-loader": () => (<Scene className="bg-slate-950"><div className="flex gap-2">{[0, 1, 2].map((i) => (<span key={i} className="h-3.5 w-3.5 rounded-full bg-cyan-400" style={anim(`mo-dot 1.4s ease-in-out ${i * 0.16}s infinite`)} />))}</div></Scene>),
  "progress-bar": () => (<Scene className="bg-slate-100"><div className="h-3 w-52 overflow-hidden rounded-full bg-slate-300"><div className="h-full rounded-full bg-indigo-600" style={anim("mo-progress 2.4s ease-in-out infinite")} /></div></Scene>),
  "circular-progress": () => (
    <Scene className="bg-slate-950">
      <svg viewBox="0 0 48 48" className="h-16 w-16 -rotate-90"><circle cx="24" cy="24" r="20" fill="none" stroke="#ffffff22" strokeWidth="5" /><circle cx="24" cy="24" r="20" fill="none" stroke="#22d3ee" strokeWidth="5" strokeLinecap="round" strokeDasharray="126" strokeDashoffset="126" style={anim("mo-draw 2.2s ease-in-out infinite")} /></svg>
    </Scene>
  ),
  "indeterminate-bar": () => (<Scene className="bg-slate-100"><div className="relative h-2 w-52 overflow-hidden rounded-full bg-slate-300"><div className="absolute h-full w-1/3 rounded-full bg-indigo-600" style={anim("mo-indeterminate 1.5s ease-in-out infinite")} /></div></Scene>),
  "success-checkmark": () => (
    <Scene className="bg-emerald-50">
      <svg viewBox="0 0 52 52" className="h-16 w-16"><circle cx="26" cy="26" r="24" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="151" strokeDashoffset="151" style={anim("mo-draw 2s ease-out infinite")} /><path d="M16 27l7 7 14-14" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="40" strokeDashoffset="40" style={anim("mo-draw 2s ease-out 0.4s infinite")} /></svg>
    </Scene>
  ),

  /* ---------- Entrance ---------- */
  "fade-in": () => (<Scene className="bg-slate-100"><div className="h-24 w-44 rounded-2xl bg-indigo-500" style={anim("mo-fade 2.6s ease-in-out infinite")} /></Scene>),
  "slide-in": () => (<Scene className="bg-slate-100"><div className="h-24 w-44 rounded-2xl bg-fuchsia-500" style={anim("mo-slide 2.6s ease-in-out infinite")} /></Scene>),
  "scale-in": () => (<Scene className="bg-slate-100"><div className="h-24 w-44 rounded-2xl bg-cyan-500" style={anim("mo-scale 2.6s ease-in-out infinite")} /></Scene>),
  "blur-in": () => (<Scene className="bg-slate-950"><span className="text-3xl font-extrabold text-white" style={anim("mo-blur 2.6s ease-in-out infinite")}>Sharp</span></Scene>),
  "flip-in": () => (<Scene className="bg-slate-100"><div className="h-24 w-44 rounded-2xl bg-indigo-600" style={anim("mo-flipin 2.8s ease-in-out infinite")} /></Scene>),
  "bounce-in": () => (<Scene className="bg-slate-100"><div className="h-20 w-20 rounded-2xl bg-amber-500" style={anim("mo-bouncein 2.6s ease-in-out infinite")} /></Scene>),

  /* ---------- Attention & Loops ---------- */
  "pulse-loop": () => (<Scene className="bg-slate-950"><div className="relative grid place-items-center"><span className="absolute h-12 w-12 animate-ping rounded-full bg-indigo-500/60" /><span className="relative h-8 w-8 rounded-full bg-indigo-500" /></div></Scene>),
  "bounce-loop": () => (<Scene className="bg-slate-100"><div className="h-12 w-12 animate-bounce rounded-full bg-indigo-600" /></Scene>),
  shake: () => (<Scene className="bg-slate-100"><div className="rounded-xl border-2 border-rose-500 bg-white px-5 py-3 font-medium text-rose-500" style={anim("mo-shake 1.2s ease-in-out infinite")}>Error</div></Scene>),
  wiggle: () => (<Scene className="bg-slate-950"><Bell className="h-10 w-10 text-amber-400" style={anim("mo-wiggle 1s ease-in-out infinite")} /></Scene>),
  "float-loop": () => (<Scene className="bg-slate-900"><div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-500 shadow-2xl" style={anim("vfx-float 4s ease-in-out infinite")} /></Scene>),
  heartbeat: () => (<Scene className="bg-slate-950"><Heart className="h-12 w-12 fill-rose-500 text-rose-500" style={anim("mo-heartbeat 1.4s ease-in-out infinite")} /></Scene>),

  /* ---------- SVG Animation ---------- */
  "draw-path": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 100 60" className="h-24 w-40"><path d="M5 55 C25 5 45 5 50 30 S75 55 95 5" fill="none" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" strokeDasharray="220" strokeDashoffset="220" style={anim("mo-draw 2.6s ease-in-out infinite")} /></svg></Scene>),
  "morph-shape": () => (<Scene className="bg-slate-100"><div className="h-20 w-20 bg-indigo-600" style={anim("mo-sqcircle 3s ease-in-out infinite")} /></Scene>),
  "animated-line-icon": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 24 24" className="h-16 w-16" fill="none" stroke="#a78bfa" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10" strokeDasharray="90" strokeDashoffset="90" style={anim("mo-draw 2.8s ease-in-out infinite")} /></svg></Scene>),
  "checkmark-draw": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 24 24" className="h-16 w-16" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6" strokeDasharray="30" strokeDashoffset="30" style={anim("mo-draw 1.8s ease-in-out infinite")} /></svg></Scene>),
  "blob-morph": () => (<Scene className="bg-fuchsia-50"><div className="h-28 w-28 bg-gradient-to-br from-fuchsia-500 to-indigo-500" style={anim("mo-morph 5s ease-in-out infinite")} /></Scene>),

  /* ---------- 3D Motion ---------- */
  "card-flip": () => (
    <Scene className="bg-slate-200">
      <div style={{ perspective: 600 }}>
        <div className="relative h-28 w-44" style={{ transformStyle: "preserve-3d", animation: "mo-flipy 3s ease-in-out infinite" }}>
          <div className="absolute inset-0 grid place-items-center rounded-2xl bg-indigo-600 font-bold text-white" style={{ backfaceVisibility: "hidden" }}>Front</div>
          <div className="absolute inset-0 grid place-items-center rounded-2xl bg-fuchsia-600 font-bold text-white" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>Back</div>
        </div>
      </div>
    </Scene>
  ),
  "cube-rotate": () => (
    <Scene className="bg-slate-950">
      <div style={{ perspective: 600 }}>
        <div className="relative h-20 w-20" style={{ transformStyle: "preserve-3d", animation: "mo-cube 4s linear infinite" }}>
          <div className="absolute inset-0 bg-indigo-500/80" style={{ transform: "translateZ(40px)" }} />
          <div className="absolute inset-0 bg-fuchsia-500/80" style={{ transform: "rotateY(90deg) translateZ(40px)" }} />
          <div className="absolute inset-0 bg-cyan-500/80" style={{ transform: "rotateY(180deg) translateZ(40px)" }} />
          <div className="absolute inset-0 bg-amber-500/80" style={{ transform: "rotateY(270deg) translateZ(40px)" }} />
        </div>
      </div>
    </Scene>
  ),
  "coin-flip": () => (
    <Scene className="bg-slate-900">
      <div style={{ perspective: 600 }}>
        <div className="relative h-20 w-20 rounded-full" style={{ transformStyle: "preserve-3d", animation: "mo-flipy 1.6s linear infinite" }}>
          <div className="absolute inset-0 grid place-items-center rounded-full bg-amber-400 text-xl font-black text-amber-800" style={{ backfaceVisibility: "hidden" }}>$</div>
          <div className="absolute inset-0 rounded-full bg-amber-500" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }} />
        </div>
      </div>
    </Scene>
  ),

  /* ---------- Attention & Loops (added) ---------- */
  "glow-pulse": () => (<Scene className="bg-slate-950"><div className="rounded-full bg-emerald-500 px-6 py-2.5 font-semibold text-white" style={anim("mo-glow 1.8s ease-in-out infinite")}>Live</div></Scene>),
  "radar-ping": () => (
    <Scene className="bg-slate-950">
      <span className="relative inline-flex h-4 w-4">
        <span className="absolute inset-0 rounded-full bg-emerald-400/60" style={anim("mo-ping 1.8s ease-out infinite")} />
        <span className="absolute inset-0 rounded-full bg-emerald-400/60" style={{ animation: "mo-ping 1.8s ease-out infinite", animationDelay: ".9s" }} />
        <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-400" />
      </span>
    </Scene>
  ),
  "sheen-sweep": () => (
    <Scene className="bg-slate-100">
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 px-7 py-3 font-semibold text-white">
        Upgrade
        <span className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" style={anim("mo-sheen 2.2s ease-in-out infinite")} />
      </div>
    </Scene>
  ),
  "breathing-scale": () => (<Scene className="bg-slate-950"><div className="h-20 w-20 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500" style={{ ...anim("mo-breathe 4s ease-in-out infinite"), boxShadow: "0 0 40px -6px rgba(16,185,129,.6)" }} /></Scene>),
  "tada": () => (<Scene className="bg-slate-100"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500 text-3xl" style={anim("mo-tada 1.8s ease-in-out infinite")}>🎉</div></Scene>),
  "jello": () => (<Scene className="bg-slate-100"><div className="rounded-xl bg-rose-500 px-6 py-3 font-bold text-white" style={anim("mo-jello 1.8s ease-in-out infinite")}>Jello</div></Scene>),
  "color-cycle": () => (<Scene className="bg-slate-950"><div className="h-20 w-20 rounded-2xl bg-emerald-500" style={anim("mo-hue 4s linear infinite")} /></Scene>),

  /* ---------- Loading & Progress (added) ---------- */
  "equalizer-bars": () => (<Scene className="bg-slate-950"><div className="flex items-end gap-1.5" style={{ height: "3rem" }}>{[0, 1, 2, 3, 4].map((i) => (<div key={i} className="w-2 rounded-full bg-emerald-400" style={{ height: "100%", transformOrigin: "bottom", animation: `mo-eq 0.9s ease-in-out ${i * 0.12}s infinite` }} />))}</div></Scene>),
  "orbit-spinner": () => (<Scene className="bg-slate-950"><div className="relative h-12 w-12"><div className="absolute inset-0" style={anim("mo-orbit 1.1s linear infinite")}><span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400" /></div><span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/25" /></div></Scene>),
  "typing-indicator": () => (<Scene className="bg-slate-100"><div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow ring-1 ring-slate-200">{[0, 1, 2].map((i) => (<span key={i} className="h-2.5 w-2.5 rounded-full bg-slate-400" style={{ animation: `mo-dot 1.2s ease-in-out ${i * 0.16}s infinite` }} />))}</div></Scene>),
  "percentage-ring": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="8" /><circle cx="50" cy="50" r="42" fill="none" stroke="#34d399" strokeWidth="8" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="264" style={anim("mo-draw 2.4s ease-in-out infinite")} /></svg></Scene>),
  "load-to-success": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 52 52" className="h-20 w-20"><circle cx="26" cy="26" r="22" fill="none" stroke="#34d399" strokeWidth="3" strokeDasharray="138" strokeDashoffset="138" style={anim("mo-draw 2.6s ease-in-out infinite")} /><path d="M16 27l7 7 13-13" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset="30" style={{ animation: "mo-draw 2.6s ease-in-out infinite", animationDelay: "0.7s" }} /></svg></Scene>),
  "step-progress": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: "14rem" }}><div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded bg-slate-200" /><div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded bg-emerald-500" style={anim("mo-steps 4s ease-in-out infinite")} /><div className="relative flex justify-between">{[0, 1, 2, 3].map((i) => (<span key={i} className="h-4 w-4 rounded-full bg-white ring-2 ring-emerald-400" />))}</div></div></Scene>),
  "wave-loader": () => (<Scene className="bg-slate-950"><div className="flex items-center gap-2">{[0, 1, 2, 3, 4].map((i) => (<span key={i} className="h-3 w-3 rounded-full bg-cyan-400" style={{ animation: `mo-wave-y 1.2s ease-in-out ${i * 0.1}s infinite` }} />))}</div></Scene>),

  /* ---------- Entrance (added) ---------- */
  "rotate-in": () => (<Scene className="bg-slate-100"><div className="grid h-20 w-20 place-items-center rounded-2xl bg-indigo-500 text-2xl text-white" style={anim("mo-rotatein 3s ease-in-out infinite")}>★</div></Scene>),
  "swing-in": () => (<Scene className="bg-slate-100" style={{ perspective: "600px" }}><div className="h-20 w-32 rounded-xl bg-emerald-500" style={{ transformOrigin: "top center", animation: "mo-swingin 3s ease-in-out infinite" }} /></Scene>),
  "roll-in": () => (<Scene className="bg-slate-100"><div className="grid h-16 w-16 place-items-center rounded-full bg-violet-500 text-white" style={anim("mo-rollin 3s ease-in-out infinite")}>●</div></Scene>),
  "expand-clip-in": () => (<Scene className="bg-slate-100"><div className="h-24 w-32 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600" style={anim("mo-clipgrow 3s ease-in-out infinite")} /></Scene>),
  "zoom-blur-in": () => (<Scene className="bg-slate-950"><div className="text-3xl font-black text-white" style={anim("mo-zoomblur 3s ease-in-out infinite")}>FOCUS</div></Scene>),
  "curtain-reveal": () => (<Scene className="bg-slate-100"><div className="relative h-24 w-36 overflow-hidden rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500"><div className="absolute inset-y-0 left-0 w-1/2 bg-slate-800" style={anim("mo-curtain-l 3s ease-in-out infinite")} /><div className="absolute inset-y-0 right-0 w-1/2 bg-slate-800" style={anim("mo-curtain-r 3s ease-in-out infinite")} /></div></Scene>),

  /* ---------- Scroll (added) ---------- */
  "scroll-progress-bar": () => (<Scene className="bg-slate-900"><div className="absolute left-0 top-0 h-1.5 bg-emerald-400" style={anim("mo-progress 2.6s ease-in-out infinite")} /><span className="text-sm font-medium text-white/30">scroll</span></Scene>),
  "scroll-snap-dots": () => (<Scene className="bg-slate-950"><div className="relative flex flex-col gap-3">{[0, 1, 2, 3].map((i) => (<span key={i} className="h-2.5 w-2.5 rounded-full bg-white/20" />))}<span className="absolute left-0 top-0 h-2.5 w-2.5 rounded-full bg-emerald-400" style={anim("mo-dotstep 4s ease-in-out infinite")} /></div></Scene>),
  "image-clip-reveal": () => (<Scene className="bg-slate-100"><div className="h-24 w-36 rounded-xl bg-gradient-to-br from-sky-400 to-indigo-500" style={anim("mo-clipwipe 3s ease-in-out infinite")} /></Scene>),
  "scroll-scale-pin": () => (<Scene className="bg-slate-100"><div className="grid h-20 w-28 place-items-center rounded-xl bg-indigo-500 font-bold text-white" style={anim("mo-scale 3s ease-in-out infinite")}>PIN</div></Scene>),
  "scroll-rotate": () => (<Scene className="bg-slate-100"><div className="h-16 w-16 rounded-xl bg-emerald-500" style={anim("mo-orbit 4s linear infinite")} /></Scene>),
  "color-shift-scroll": () => (<Scene className="bg-slate-950"><div className="h-24 w-36 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500" style={anim("mo-hue 5s linear infinite")} /></Scene>),

  /* ---------- Micro-interactions (added) ---------- */
  "star-rating-fill": () => (<Scene className="bg-slate-100"><div className="relative text-2xl tracking-widest"><div className="whitespace-nowrap text-slate-300">★★★★★</div><div className="absolute inset-0 overflow-hidden whitespace-nowrap text-amber-400" style={anim("mo-progress 2.6s ease-in-out infinite")}>★★★★★</div></div></Scene>),
  "copy-confirm": () => (<Scene className="bg-slate-100"><div className="relative grid place-items-center rounded-lg bg-slate-900 text-sm font-medium text-white" style={{ width: "7rem", height: "2.5rem" }}><span className="absolute" style={anim("mo-swap 2.6s ease-in-out infinite")}>Copy</span><span className="absolute text-emerald-400" style={{ animation: "mo-swap 2.6s ease-in-out infinite", animationDirection: "reverse" }}>✓ Copied</span></div></Scene>),
  "play-pause-morph": () => (<Scene className="bg-slate-950"><div className="relative grid h-16 w-16 place-items-center"><span className="absolute" style={anim("mo-swap 2.4s ease-in-out infinite")}><span className="block h-0 w-0" style={{ borderTop: "12px solid transparent", borderBottom: "12px solid transparent", borderLeft: "20px solid white" }} /></span><span className="absolute flex gap-1.5" style={{ animation: "mo-swap 2.4s ease-in-out infinite", animationDirection: "reverse" }}><span className="h-7 w-2.5 rounded bg-white" /><span className="h-7 w-2.5 rounded bg-white" /></span></div></Scene>),
  "input-label-float": () => (<Scene className="bg-slate-100"><div className="relative w-48 rounded-lg bg-white px-3 ring-1 ring-slate-300" style={{ height: "3rem" }}><span className="absolute left-3 text-slate-400" style={{ top: "0.95rem", transformOrigin: "left", animation: "mo-labelfloat 3s ease-in-out infinite" }}>Email</span></div></Scene>),
  "segmented-slide": () => (<Scene className="bg-slate-100"><div className="relative flex rounded-lg bg-slate-200 p-1" style={{ width: "12rem" }}><div className="absolute bottom-1 top-1 rounded-md bg-white shadow" style={{ width: "calc((100% - 0.5rem) / 3)", left: "0.25rem", animation: "mo-seg3 3s ease-in-out infinite" }} />{["One", "Two", "Three"].map((s, i) => (<span key={i} className="relative flex-1 py-1 text-center text-xs font-medium text-slate-700">{s}</span>))}</div></Scene>),
  "badge-count-pop": () => (<Scene className="bg-slate-100"><div className="relative"><Bell className="h-9 w-9 text-slate-700" /><span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[10px] font-bold text-white" style={anim("mo-pop 2.4s ease-in-out infinite")}>3</span></div></Scene>),
  "theme-toggle": () => (<Scene className="bg-slate-200"><div className="relative grid h-12 w-12 place-items-center text-2xl"><span className="absolute" style={anim("mo-swap 3s ease-in-out infinite")}>☀️</span><span className="absolute" style={{ animation: "mo-swap 3s ease-in-out infinite", animationDirection: "reverse" }}>🌙</span></div></Scene>),
  "tooltip-pop": () => (<Scene className="bg-slate-100"><div className="relative rounded-md bg-slate-800 px-3 py-1.5 text-xs text-white" style={{ transformOrigin: "bottom", animation: "mo-tooltip 2.4s ease-in-out infinite" }}>Tooltip<span className="absolute left-1/2 top-full -translate-x-1/2" style={{ borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: "4px solid rgb(30 41 59)" }} /></div></Scene>),
  "radio-select": () => (<Scene className="bg-slate-100"><div className="grid h-7 w-7 place-items-center rounded-full ring-2 ring-emerald-500"><div className="h-3.5 w-3.5 rounded-full bg-emerald-500" style={anim("mo-scale 2.4s ease-in-out infinite")} /></div></Scene>),

  /* ---------- Transitions (added) ---------- */
  "tab-underline-slide": () => (<Scene className="bg-slate-100"><div className="relative"><div className="flex gap-6 text-sm font-medium text-slate-600"><span>Home</span><span>Docs</span><span>Pricing</span></div><div className="absolute -bottom-2 left-0 h-0.5 bg-emerald-500" style={anim("mo-tabline 3s ease-in-out infinite")} /></div></Scene>),
  "crossfade-swap": () => (<Scene className="bg-slate-100"><div className="relative h-24 w-32"><div className="absolute inset-0 rounded-xl bg-indigo-500" style={anim("mo-swap 3s ease-in-out infinite")} /><div className="absolute inset-0 rounded-xl bg-emerald-500" style={{ animation: "mo-swap 3s ease-in-out infinite", animationDirection: "reverse" }} /></div></Scene>),
  "drawer-slide": () => (<Scene className="bg-slate-300"><div className="relative h-28 w-44 overflow-hidden rounded-lg bg-slate-100"><div className="absolute inset-0 bg-black/30" style={anim("mo-swap 3.2s ease-in-out infinite")} /><div className="absolute inset-y-0 right-0 w-2/3 bg-white shadow-xl" style={anim("mo-drawer 3.2s ease-in-out infinite")} /></div></Scene>),
  "toast-in-out": () => (<Scene className="bg-slate-100"><div className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm text-white shadow-lg" style={anim("mo-toast 3.4s ease-in-out infinite")}><span className="text-emerald-400">✓</span> Saved</div></Scene>),
  "height-expand": () => (<Scene className="bg-slate-100"><div className="w-44 overflow-hidden rounded-lg bg-white ring-1 ring-slate-200"><div className="border-b border-slate-100 px-3 py-2 text-sm font-medium text-slate-700">Section</div><div className="origin-top px-3 text-xs text-slate-500" style={anim("mo-accordion 3s ease-in-out infinite")}><div className="py-2">Hidden content revealed on expand.</div></div></div></Scene>),
  "shared-axis": () => (<Scene className="bg-slate-100"><div className="relative h-24 w-32 overflow-hidden rounded-xl"><div className="absolute inset-0 grid place-items-center rounded-xl bg-indigo-500 text-white" style={anim("mo-sharedx-out 3s ease-in-out infinite")}>A</div><div className="absolute inset-0 grid place-items-center rounded-xl bg-emerald-500 text-white" style={anim("mo-sharedx-in 3s ease-in-out infinite")}>B</div></div></Scene>),
  "fade-through": () => (<Scene className="bg-slate-100"><div className="relative h-24 w-32"><div className="absolute inset-0 grid place-items-center rounded-xl bg-violet-500 text-white" style={anim("mo-fadethrough 3s ease-in-out infinite")}>A</div><div className="absolute inset-0 grid place-items-center rounded-xl bg-teal-500 text-white" style={{ animation: "mo-fadethrough 3s ease-in-out infinite", animationDirection: "reverse" }}>B</div></div></Scene>),
  "container-transform": () => (<Scene className="bg-slate-100"><div className="bg-indigo-600" style={{ width: "3rem", height: "3rem", animation: "mo-shared 3.4s ease-in-out infinite" }} /></Scene>),

  /* ---------- Text Animation (added) ---------- */
  "gradient-text-sweep": () => (<Scene className="bg-slate-950"><div className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-4xl font-black text-transparent" style={{ backgroundSize: "200% auto", animation: "mo-bgsweep 3s linear infinite" }}>Gradient</div></Scene>),
  "text-shimmer": () => (<Scene className="bg-slate-100"><div className="bg-gradient-to-r from-slate-300 via-slate-700 to-slate-300 bg-clip-text text-3xl font-bold text-transparent" style={{ backgroundSize: "200% auto", animation: "mo-bgsweep 2.4s linear infinite" }}>Loading…</div></Scene>),
  "letter-fade-up": () => (<Scene className="bg-slate-100"><div className="flex text-3xl font-bold text-slate-900" aria-label="Stagger">{"Stagger".split("").map((c, i) => (<span key={i} className="inline-block" aria-hidden style={{ animation: `mo-fade 2.6s ease-in-out ${i * 0.12}s infinite` }}>{c}</span>))}</div></Scene>),
  "glitch-text": () => (<Scene className="bg-slate-950"><div className="text-4xl font-black text-white" style={anim("mo-glitch 2.2s steps(2, end) infinite")}>GLITCH</div></Scene>),
  "char-flip-board": () => (<Scene className="bg-slate-900" style={{ perspective: "400px" }}><div className="flex gap-1">{["A", "B", "C"].map((c, i) => (<span key={i} className="grid h-12 w-9 place-items-center rounded bg-slate-800 text-xl font-bold text-white" style={{ animation: `mo-flipx 2s ease-in-out ${i * 0.2}s infinite` }}>{c}</span>))}</div></Scene>),
  "highlight-sweep": () => (<Scene className="bg-slate-100"><div className="relative inline-block px-1 text-2xl font-bold text-slate-900"><span className="absolute inset-y-1 left-0 bg-emerald-300" style={{ zIndex: 0, animation: "mo-progress 2.6s ease-in-out infinite" }} /><span className="relative">Highlight</span></div></Scene>),
  "underline-grow": () => (<Scene className="bg-slate-100"><div className="relative inline-block text-2xl font-semibold text-slate-900">Underline<span className="absolute -bottom-1 left-0 h-0.5 w-full bg-emerald-500" style={{ transformOrigin: "left", animation: "mo-underline 2.4s ease-in-out infinite" }} /></div></Scene>),

  /* ---------- Physics & Gesture (added) ---------- */
  "pendulum-swing": () => (<Scene className="bg-slate-100"><div className="relative" style={{ height: "6rem" }}><div className="absolute left-1/2 top-0 h-20 w-0.5 bg-slate-400" style={{ transformOrigin: "top center", animation: "mo-pendulum 2s ease-in-out infinite" }}><span className="absolute -bottom-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-indigo-500" /></div></div></Scene>),
  "gravity-drop": () => (<Scene className="bg-slate-100"><div className="relative flex h-24 w-16 items-end justify-center"><div className="h-10 w-10 rounded-full bg-rose-500" style={{ transformOrigin: "bottom", animation: "mo-drop 1.6s ease-in infinite" }} /></div></Scene>),
  "inertia-decay": () => (<Scene className="bg-slate-100"><div className="h-12 w-12 rounded-xl bg-emerald-500" style={anim("mo-spring 1.8s ease-out infinite")} /></Scene>),
  "rubber-band": () => (<Scene className="bg-slate-950"><div className="h-12 w-40 rounded-xl bg-cyan-500" style={{ transformOrigin: "left", animation: "mo-rubber 2s ease-in-out infinite" }} /></Scene>),
  "squash-stretch": () => (<Scene className="bg-slate-100"><div className="relative flex h-24 w-20 items-end justify-center"><div className="h-10 w-10 rounded-full bg-amber-500" style={{ transformOrigin: "bottom", animation: "mo-squash 1.4s ease-in-out infinite" }} /></div></Scene>),
  "magnetic-snap": () => (<Scene className="bg-slate-100"><div className="h-10 w-10 rounded-lg bg-violet-500" style={anim("mo-snapx 2s ease-out infinite")} /></Scene>),

  /* ---------- SVG Animation (added) ---------- */
  "signature-draw": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 200 80" className="h-20 w-48"><path d="M10 50 C 30 10, 50 70, 70 40 S 110 10, 130 45 S 170 70, 190 30" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeDasharray="400" strokeDashoffset="400" style={anim("mo-draw 3s ease-in-out infinite")} /></svg></Scene>),
  "dot-along-path": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 200, height: 100 }}><svg width="200" height="100" className="absolute inset-0"><path d="M10 80 Q 100 0 190 80" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="2" /></svg><span className="absolute h-3 w-3 rounded-full bg-cyan-400" style={{ offsetPath: 'path("M10 80 Q 100 0 190 80")', animation: "mo-offsetpath 2.4s ease-in-out infinite", boxShadow: "0 0 12px 2px rgba(34,211,238,.8)" }} /></div></Scene>),
  "stroke-width-pulse": () => (<Scene className="bg-slate-100"><svg viewBox="0 0 24 24" className="h-16 w-16" fill="none" stroke="#6366f1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 L12 22 M2 12 L22 12" style={anim("mo-strokepulse 1.6s ease-in-out infinite")} /></svg></Scene>),
  "gradient-stroke": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 100 100" className="h-20 w-20 -rotate-90"><circle cx="50" cy="50" r="40" fill="none" stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" strokeDasharray="20 12" style={anim("mo-dashmarch 1s linear infinite")} /></svg></Scene>),
  "squiggle-underline": () => (<Scene className="bg-slate-100"><svg viewBox="0 0 120 20" className="h-8 w-40"><path d="M2 10 Q 10 2 18 10 T 34 10 T 50 10 T 66 10 T 82 10 T 98 10 T 114 10" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 6" style={anim("mo-dashmarch 0.8s linear infinite")} /></svg></Scene>),

  /* ---------- 3D Motion (added) — CSS-3D stand-ins ---------- */
  "tilt-sway": () => (<Scene className="bg-slate-900" style={{ perspective: "600px" }}><div className="h-24 w-32 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 ring-1 ring-white/20" style={{ transformStyle: "preserve-3d", animation: "mo-tiltsway 4s ease-in-out infinite" }} /></Scene>),
  "prism-rotate": () => (<Scene className="bg-slate-900" style={{ perspective: "600px" }}><div className="relative h-24 w-20" style={{ transformStyle: "preserve-3d", animation: "mo-spin3d 3s linear infinite" }}>{[0, 1, 2].map((i) => (<div key={i} className="absolute inset-0 rounded-md" style={{ background: ["#6366f1", "#8b5cf6", "#22d3ee"][i], transform: `rotateY(${i * 120}deg) translateZ(34px)` }} />))}</div></Scene>),
  "book-flip": () => (<Scene className="bg-slate-100" style={{ perspective: "600px" }}><div className="relative h-28 w-20 rounded-r-md bg-slate-200"><div className="absolute inset-0 rounded-r-md bg-gradient-to-br from-emerald-400 to-teal-500" style={{ transformOrigin: "left center", transformStyle: "preserve-3d", backfaceVisibility: "hidden", animation: "mo-bookflip 2.8s ease-in-out infinite" }} /></div></Scene>),
  "perspective-carousel": () => (<Scene className="bg-slate-900" style={{ perspective: "700px" }}><div className="relative h-20 w-28" style={{ transformStyle: "preserve-3d", animation: "mo-spin3d 6s linear infinite" }}>{[0, 1, 2, 3, 4].map((i) => (<div key={i} className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 ring-1 ring-white/20" style={{ transform: `rotateY(${i * 72}deg) translateZ(70px)` }} />))}</div></Scene>),
  "dice-roll": () => (<Scene className="bg-slate-100" style={{ perspective: "600px" }}><div className="relative h-16 w-16" style={{ transformStyle: "preserve-3d", animation: "mo-dice 2.6s ease-in-out infinite" }}>{["translateZ(32px)", "rotateY(180deg) translateZ(32px)", "rotateY(90deg) translateZ(32px)", "rotateY(-90deg) translateZ(32px)", "rotateX(90deg) translateZ(32px)", "rotateX(-90deg) translateZ(32px)"].map((t, i) => (<div key={i} className="absolute inset-0 grid place-items-center rounded-lg bg-white text-lg font-bold text-slate-700 ring-1 ring-slate-300" style={{ transform: t, backfaceVisibility: "hidden" }}>{i + 1}</div>))}</div></Scene>),

  /* ---------- Motion Foundations (added) ---------- */
  "easing-curves": () => (<Scene className="bg-slate-950"><div className="flex flex-col gap-2.5">{["linear", "cubic-bezier(.42,0,1,1)", "cubic-bezier(0,0,.58,1)", "cubic-bezier(.42,0,.58,1)"].map((tf, i) => (<div key={i} className="relative h-3 w-44 rounded-full bg-white/10"><span className="absolute left-0 top-0 h-3 w-3 rounded-full bg-emerald-400" style={{ animation: `mo-track 2.4s ${tf} infinite alternate` }} /></div>))}</div></Scene>),
  "stagger-orchestration": () => (<Scene className="bg-slate-100"><div className="flex items-end gap-2" style={{ height: "3rem" }}>{[0, 1, 2, 3, 4].map((i) => (<div key={i} className="w-5 rounded bg-indigo-500" style={{ height: "100%", animation: `mo-fade 2.6s ease-in-out ${i * 0.18}s infinite` }} />))}</div></Scene>),
  "spring-vs-tween": () => (<Scene className="bg-slate-950"><div className="flex flex-col gap-4"><div className="relative h-3 w-44 rounded-full bg-white/10"><span className="absolute left-0 top-0 h-3 w-3 rounded-full bg-cyan-400" style={anim("mo-track 2.4s ease-in-out infinite alternate")} /></div><div className="relative h-3 w-44 rounded-full bg-white/10"><span className="absolute left-0 top-0 h-3 w-3 rounded-full bg-emerald-400" style={anim("mo-springx 2.4s infinite alternate")} /></div></div></Scene>),
  "duration-scale": () => (<Scene className="bg-slate-100"><div className="flex flex-col gap-2.5">{["1s", "2s", "3.2s"].map((d, i) => (<div key={i} className="h-2.5 w-44 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-emerald-500" style={{ animation: `mo-progress ${d} ease-in-out infinite` }} /></div>))}</div></Scene>),
  "anticipation-followthrough": () => (<Scene className="bg-slate-100"><div className="relative flex h-24 w-20 items-end justify-center"><div className="h-9 w-9 rounded-full bg-violet-500" style={{ transformOrigin: "bottom", animation: "mo-squash 1.6s ease-in-out infinite" }} /></div></Scene>),
  "choreography-sequencing": () => (<Scene className="bg-slate-100"><div className="flex w-40 flex-col gap-2">{[0, 1, 2, 3].map((i) => (<div key={i} className={`rounded ${i === 0 ? "h-3 bg-slate-400" : "h-7 bg-indigo-400"}`} style={{ animation: `mo-fade 3s ease-in-out ${i * 0.25}s infinite` }} />))}</div></Scene>),
  "transform-only-performance": () => (<Scene className="bg-slate-950"><div className="flex flex-col gap-2 text-[0.7rem] font-medium"><div className="flex items-center gap-2 rounded-lg bg-emerald-500/15 px-3 py-2 text-emerald-300 ring-1 ring-emerald-500/30"><span>✓</span> transform · opacity<span className="ml-auto text-emerald-400/70">GPU</span></div><div className="flex items-center gap-2 rounded-lg bg-rose-500/15 px-3 py-2 text-rose-300 ring-1 ring-rose-500/30"><span>✕</span> width · top · margin<span className="ml-auto text-rose-400/70">layout</span></div></div></Scene>),
  "reduced-motion": () => (<Scene className="bg-slate-100"><div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-xs ring-1 ring-slate-200"><div className="flex h-5 w-9 items-center rounded-full bg-emerald-500 px-0.5"><span className="ml-auto h-4 w-4 rounded-full bg-white" /></div><span className="font-medium text-slate-700">prefers-reduced-motion</span></div></Scene>),
  "easing-cheatsheet": () => (<Scene className="bg-slate-950"><div className="grid grid-cols-2 gap-2 text-[0.62rem] text-white/80">{[["ease-out", "0,0,.58,1"], ["ease-in", ".42,0,1,1"], ["ease-in-out", ".42,0,.58,1"], ["spring", ".5,1.5,.5,1"]].map(([n, v], i) => (<div key={i} className="rounded-md bg-white/5 px-2 py-1.5 ring-1 ring-white/10"><div className="font-semibold text-emerald-300">{n}</div><div className="text-white/40">{v}</div></div>))}</div></Scene>),

  /* ---------- MCP-grounded additions (3D + foundations) ---------- */
  "wave-grid": () => (<Scene className="bg-slate-900"><div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}>{Array.from({ length: 49 }).map((_, i) => { const r = Math.floor(i / 7), c = i % 7; return <span key={i} className="h-2 w-2 rounded-full bg-emerald-400" style={{ animation: `mo-wave-y 1.6s ease-in-out ${(r + c) * 0.12}s infinite` }} />; })}</div></Scene>),
  "particle-swarm": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 140, height: 140 }}>{Array.from({ length: 26 }).map((_, i) => { const a = (i / 26) * Math.PI * 2; const rad = 24 + (i % 3) * 20; const x = Math.round(70 + Math.cos(a) * rad); const y = Math.round(70 + Math.sin(a) * rad); const dur = [3, 3.6, 4.2, 4.8][i % 4]; const delay = (i % 7) * 0.2; return <span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-cyan-400" style={{ left: x, top: y, boxShadow: "0 0 6px 1px rgba(34,211,238,.8)", animation: `vfx-float ${dur}s ease-in-out ${delay}s infinite` }} />; })}</div></Scene>),
  "morph-blob": () => (<Scene className="bg-slate-900"><div className="h-24 w-24 bg-gradient-to-br from-fuchsia-500 to-violet-600" style={{ animation: "mo-morph 4s ease-in-out infinite", boxShadow: "0 0 40px -6px rgba(168,85,247,.6)" }} /></Scene>),
  "arc-motion": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: 200, height: 120 }}><svg width="200" height="120" className="absolute inset-0"><path d="M16 100 Q 100 -10 184 70" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 4" /></svg><span className="absolute h-5 w-5 rounded-md bg-indigo-500" style={{ offsetPath: 'path("M16 100 Q 100 -10 184 70")', animation: "mo-offsetpath 2.2s ease-in-out infinite" }} /></div></Scene>),
  "timing-spacing": () => (<Scene className="bg-slate-950"><div className="flex flex-col gap-4">{[["linear", "linear"], ["ease", "cubic-bezier(.45,0,.2,1)"]].map(([l, tf], i) => (<div key={i} className="relative h-3 w-44 rounded-full bg-white/10"><span className="absolute left-0 top-0 h-3 w-3 rounded-full bg-emerald-400" style={{ animation: `mo-track 2.2s ${tf} infinite alternate` }} /></div>))}</div></Scene>),
  "twelve-principles": () => (<Scene className="bg-slate-950"><div className="grid grid-cols-4 gap-1.5">{Array.from({ length: 12 }).map((_, i) => (<div key={i} className="grid h-8 w-8 place-items-center rounded-md bg-white/5 text-xs font-bold text-emerald-300 ring-1 ring-white/10">{i + 1}</div>))}</div></Scene>),

  // ── webgl-motion (Three.js · CSS-3D/CSS) ──
  "instanced-cube-wave": () => (<Scene className="bg-slate-900" style={{ perspective: "600px" }}><div style={{ transform: "rotateX(55deg)", transformStyle: "preserve-3d" }}><div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }}>{Array.from({ length: 36 }).map((_, i) => { const row = Math.floor(i / 6), col = i % 6; return <span key={i} className="h-3 w-3 rounded-sm bg-emerald-400" style={{ animation: `mo-wave-y 1.8s ease-in-out ${(row + col) * 0.12}s infinite` }} />; })}</div></div></Scene>),
  "torus-knot-spin": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="h-24 w-24 rounded-full border-[10px] border-indigo-400" style={{ transformStyle: "preserve-3d", animation: "mo-spin3d 3s linear infinite", boxShadow: "0 0 30px -4px rgba(129,140,248,.8)" }} /></Scene>),
  "wobble-sphere": () => (<Scene className="bg-slate-950"><div className="h-24 w-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600" style={{ animation: "mo-morph 3s ease-in-out infinite", boxShadow: "inset -10px -10px 24px rgba(0,0,0,.45), inset 8px 8px 18px rgba(255,255,255,.35)" }} /></Scene>),
  "points-logo-morph": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 120, height: 120 }}>{Array.from({ length: 30 }).map((_, i) => { const a = (i / 30) * Math.PI * 2; const rad = 30 + (i % 3) * 12; const x = Math.round(60 + Math.cos(a) * rad); const y = Math.round(60 + Math.sin(a) * rad); return <span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-fuchsia-400" style={{ left: x, top: y, animation: `mo-fade 2.6s ease-in-out ${(i % 6) * 0.18}s infinite` }} />; })}</div></Scene>),
  "mesh-explode": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div style={{ transformStyle: "preserve-3d" }} className="grid gap-1" >{Array.from({ length: 9 }).map((_, i) => { const row = Math.floor(i / 3), col = i % 3; return <span key={i} className="h-4 w-4 rounded-sm bg-orange-500" style={{ ["--tx" as string]: `${(col - 1) * 40}px`, ["--ty" as string]: `${(row - 1) * 40}px`, animation: `mo-explode 2.6s ease-in-out ${i * 0.03}s infinite` } as CSSProperties} />; })}</div></Scene>),
  "ribbon-trail": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 180, height: 80 }}><svg width="180" height="80" className="absolute inset-0"><path d="M10 70 Q 90 0 170 60" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="2" /></svg>{[0, 1, 2, 3].map((i) => (<span key={i} className="absolute h-2.5 w-2.5 rounded-full bg-cyan-400" style={{ offsetPath: 'path("M10 70 Q 90 0 170 60")', opacity: 1 - i * 0.22, animation: `mo-offsetpath 2.4s linear ${i * 0.12}s infinite` } as CSSProperties} />))}</div></Scene>),
  "orbiting-rings": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="relative" style={{ width: 100, height: 100, transformStyle: "preserve-3d", animation: "mo-spin3d 6s linear infinite" }}>{[0, 1, 2].map((i) => (<span key={i} className="absolute rounded-full border-2 border-indigo-400" style={{ inset: i * 14, transform: `rotateX(${70 - i * 10}deg)` }} />))}<span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400" /></div></Scene>),
  "dna-helix": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="relative" style={{ width: 60, height: 120, transformStyle: "preserve-3d", animation: "mo-spin3d 4s linear infinite" }}>{Array.from({ length: 12 }).map((_, i) => { const left = 30 + Math.round(Math.sin(i * 0.6) * 22); return (<span key={i}><span className="absolute h-2 w-2 rounded-full bg-emerald-400" style={{ left, top: i * 10 }} /><span className="absolute h-2 w-2 rounded-full bg-cyan-400" style={{ left: 60 - left, top: i * 10 }} /></span>); })}</div></Scene>),
  "floating-islands": () => (<Scene className="bg-slate-900"><div className="flex gap-3">{[0, 1, 2].map((i) => (<div key={i} className="h-12 w-12 rounded-lg bg-gradient-to-br from-emerald-400 to-teal-600" style={{ animation: `vfx-float ${3 + i * 0.5}s ease-in-out ${i * 0.4}s infinite` }} />))}</div></Scene>),
  "magnetic-points": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 120, height: 120, animation: "mo-converge 2.6s ease-in-out infinite" }}>{Array.from({ length: 20 }).map((_, i) => { const a = (i / 20) * Math.PI * 2; const x = Math.round(60 + Math.cos(a) * 48); const y = Math.round(60 + Math.sin(a) * 48); return <span key={i} className="absolute h-1.5 w-1.5 rounded-full bg-violet-400" style={{ left: x, top: y }} />; })}</div></Scene>),
  "liquid-metal-blob": () => (<Scene className="bg-slate-950"><div className="h-24 w-24 rounded-full bg-gradient-to-br from-slate-300 via-slate-500 to-slate-800" style={{ animation: "mo-morph 3.5s ease-in-out infinite", boxShadow: "inset 8px 8px 16px rgba(255,255,255,.45), inset -10px -10px 20px rgba(0,0,0,.5)" }} /></Scene>),
  "confetti-3d": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 120, height: 120 }}>{Array.from({ length: 18 }).map((_, i) => { const colors = ["bg-rose-400", "bg-emerald-400", "bg-amber-400", "bg-cyan-400", "bg-violet-400"]; return <span key={i} className={`absolute h-2 w-1.5 rounded-sm ${colors[i % 5]}`} style={{ left: Math.round((i * 37) % 140), top: -8, animation: `mo-confetti ${1.8 + (i % 4) * 0.3}s linear ${(i % 6) * 0.25}s infinite` }} />; })}</div></Scene>),
  "portal-tunnel": () => (<Scene className="bg-slate-950"><div className="relative grid place-items-center" style={{ width: 120, height: 120 }}>{[0, 1, 2, 3].map((i) => (<span key={i} className="absolute rounded-full border-2 border-indigo-400" style={{ width: 24, height: 24, animation: `mo-ping 2s ease-out ${i * 0.5}s infinite` }} />))}<span className="relative h-2 w-2 rounded-full bg-white" /></div></Scene>),
  "card-fan-3d": () => (<Scene className="bg-slate-950" style={{ perspective: "700px" }}><div className="relative" style={{ width: 120, height: 100, animation: "mo-wiggle 4s ease-in-out infinite" }}>{[-2, -1, 0, 1, 2].map((d) => (<div key={d} className="absolute bottom-0 left-1/2 h-20 w-14 rounded-lg bg-gradient-to-br from-indigo-400 to-indigo-700 ring-1 ring-white/20" style={{ transform: `translateX(-50%) rotate(${d * 12}deg)`, transformOrigin: "bottom center" }} />))}</div></Scene>),
  "globe-arcs-3d": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="relative grid place-items-center" style={{ width: 120, height: 120 }}><div className="h-24 w-24 rounded-full bg-gradient-to-br from-sky-500/40 to-indigo-600/40 ring-2 ring-cyan-400/60" />{[24, 14, 6].map((w, i) => (<span key={i} className="absolute h-24 rounded-[50%] border border-cyan-400/50" style={{ width: w }} />))}<span className="absolute h-1.5 w-1.5 rounded-full bg-amber-400" style={{ offsetPath: 'path("M20 60 Q 60 10 100 60")', animation: "mo-offsetpath 3s linear infinite" } as CSSProperties} /></div></Scene>),
  "ripple-plane": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="grid place-items-center" style={{ transform: "rotateX(60deg)", transformStyle: "preserve-3d", width: 120, height: 120 }}>{[0, 1, 2, 3].map((i) => (<span key={i} className="absolute rounded-full border-2 border-emerald-400" style={{ width: 20, height: 20, animation: `mo-ping 2.4s ease-out ${i * 0.4}s infinite` }} />))}</div></Scene>),
  "kinetic-type-3d": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="text-3xl font-black text-white">{"TYPE".split("").map((c, i) => (<span key={i} className="inline-block" style={{ textShadow: "1px 1px 0 #6366f1, 2px 2px 0 #4338ca", animation: `mo-tiltsway 3s ease-in-out ${i * 0.3}s infinite` }}>{c}</span>))}</div></Scene>),
  "boids-flock": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 130, height: 110 }}>{Array.from({ length: 14 }).map((_, i) => (<span key={i} className="absolute text-cyan-400" style={{ fontSize: ".7rem", left: Math.round((i * 53) % 120), top: Math.round((i * 37) % 90), animation: `vfx-float ${2.5 + (i % 4) * 0.5}s ease-in-out ${(i % 5) * 0.2}s infinite` }}>➤</span>))}</div></Scene>),
  "spiral-galaxy": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 130, height: 130, animation: "mo-orbit 14s linear infinite" }}>{Array.from({ length: 60 }).map((_, i) => { const a = i * 0.5; const r = i * 1.05; const x = Math.round(65 + Math.cos(a) * r); const y = Math.round(65 + Math.sin(a) * r); const color = i < 20 ? "bg-amber-200" : i < 40 ? "bg-violet-300" : "bg-indigo-400"; return <span key={i} className={`absolute rounded-full ${color}`} style={{ width: 3, height: 3, left: x, top: y }} />; })}</div></Scene>),
  "morphing-platonic": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="h-20 w-20 bg-gradient-to-br from-fuchsia-500 to-indigo-600" style={{ animation: "mo-morph 3s ease-in-out infinite, mo-spin3d 6s linear infinite" }} /></Scene>),
  "shader-waves-plane": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div style={{ transform: "rotateX(58deg)", transformStyle: "preserve-3d" }}><div className="grid gap-1" style={{ gridTemplateColumns: "repeat(8, minmax(0, 1fr))" }}>{Array.from({ length: 64 }).map((_, i) => { const row = Math.floor(i / 8), col = i % 8; return <span key={i} className="rounded-sm bg-gradient-to-br from-cyan-400 to-blue-600" style={{ width: 10, height: 10, animation: `mo-wave-y 2s ease-in-out ${(row + col) * 0.1}s infinite` }} />; })}</div></div></Scene>),
  "scroll-dolly-scene": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div className="grid place-items-center" style={{ transformStyle: "preserve-3d", animation: "mo-zoomin 4s ease-in-out infinite" }}><div className="h-16 w-24 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600" /></div></Scene>),
  "lattice-pulse": () => (<Scene className="bg-slate-950" style={{ perspective: "600px" }}><div style={{ transform: "rotateX(55deg) rotateZ(45deg)", transformStyle: "preserve-3d" }}><div className="grid gap-2" style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>{Array.from({ length: 25 }).map((_, i) => { const row = Math.floor(i / 5), col = i % 5; return <span key={i} className="h-2 w-2 rounded-full bg-emerald-400" style={{ animation: `mo-breathe 2.4s ease-in-out ${(row + col) * 0.12}s infinite` }} />; })}</div></div></Scene>),
  "trailing-cursor-3d": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 160, height: 100 }}>{[0, 1, 2, 3, 4].map((i) => (<span key={i} className="absolute rounded-full bg-pink-400" style={{ width: 16 - i * 2, height: 16 - i * 2, offsetPath: 'path("M20 50 Q 80 0 140 50 Q 80 100 20 50")', animation: `mo-offsetpath 3s ease-in-out ${i * 0.15}s infinite` } as CSSProperties} />))}</div></Scene>),

  // ── motion-graphics (Remotion · CSS) ──
  "animated-title-card": () => (<Scene className="bg-slate-950"><div className="text-center"><div className="text-2xl font-black text-white" style={anim("mo-bouncein 3s ease-in-out infinite")}>Title Card</div><div className="mt-1 text-sm text-slate-400">a subtitle line</div></div></Scene>),
  "lower-third": () => (<Scene className="bg-slate-900"><div className="absolute bottom-4 left-4 flex h-10 items-center gap-2 rounded bg-slate-900/90 pr-4 ring-1 ring-white/10" style={anim("mo-toast 3.4s ease-in-out infinite")}><span className="h-full w-1.5 rounded-l bg-emerald-400" /><div><div className="text-xs font-bold text-white">Jane Doe</div><div className="text-[10px] text-slate-400">Designer</div></div></div></Scene>),
  "kinetic-captions": () => (<Scene className="bg-slate-950"><div className="flex gap-2">{["Make", "it", "move"].map((w, i) => (<span key={i} className="rounded-md bg-white/10 px-2.5 py-1 text-sm font-bold text-white" style={{ animation: `mo-pop 2.4s ease-in-out ${i * 0.2}s infinite` }}>{w}</span>))}</div></Scene>),
  "stat-counter-reel": () => (<Scene className="bg-slate-950"><div className="text-center"><div className="text-4xl font-black text-white" style={anim("mo-bouncein 3s ease-in-out infinite")}>1,248</div><div className="text-xs uppercase tracking-wider text-slate-400">signups</div></div></Scene>),
  "logo-reveal": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 48 48" className="h-20 w-20" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><rect x="8" y="8" width="32" height="32" rx="8" strokeDasharray="128" strokeDashoffset="128" style={anim("mo-draw 2.6s ease-in-out infinite")} /><path d="M16 24l6 6 12-14" strokeDasharray="40" strokeDashoffset="40" style={{ animation: "mo-draw 2.6s ease-in-out infinite", animationDelay: "0.5s" }} /></svg></Scene>),
  "bar-chart-race": () => (<Scene className="bg-slate-900"><div className="flex flex-col gap-2" style={{ width: "12rem" }}>{[0, 1, 2, 3].map((i) => (<div key={i} className="flex items-center gap-2"><span className="w-4 text-[10px] text-slate-400">{String.fromCharCode(65 + i)}</span><div className="h-3 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-indigo-500" style={{ animation: `mo-progress ${2.2 + i * 0.2}s ease-in-out ${i * 0.15}s infinite` }} /></div></div>))}</div></Scene>),
  "line-chart-draw": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 120 70" className="h-24 w-44"><line x1="10" y1="60" x2="110" y2="60" stroke="rgba(255,255,255,.15)" strokeWidth="1.5" /><line x1="10" y1="10" x2="10" y2="60" stroke="rgba(255,255,255,.15)" strokeWidth="1.5" /><polyline points="10,52 35,38 55,44 78,22 105,14" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="140" strokeDashoffset="140" style={anim("mo-draw 2.8s ease-in-out infinite")} /><circle cx="105" cy="14" r="3" fill="#34d399" /></svg></Scene>),
  "scene-transitions": () => (<Scene className="bg-slate-950"><div className="relative h-24 w-32 overflow-hidden rounded-xl"><div className="absolute inset-0 grid place-items-center rounded-xl bg-indigo-500 text-white" style={anim("mo-sharedx-out 3s ease-in-out infinite")}>A</div><div className="absolute inset-0 grid place-items-center rounded-xl bg-emerald-500 text-white" style={anim("mo-sharedx-in 3s ease-in-out infinite")}>B</div></div></Scene>),
  "typewriter-video": () => (<Scene className="bg-slate-950"><div className="flex font-mono text-lg text-cyan-300"><span className="overflow-hidden whitespace-nowrap" style={{ animation: "mo-type 3s steps(16) infinite alternate" }}>Render in code…</span><span className="border-r-2 border-cyan-300" style={{ animation: "mo-caret .8s step-end infinite" }} /></div></Scene>),
  "audiogram": () => (<Scene className="bg-slate-950"><div className="flex items-end gap-1.5 border-b border-white/15 pb-px" style={{ height: "3rem" }}>{[0, 1, 2, 3, 4, 5, 6].map((i) => (<div key={i} className="w-2 rounded-t bg-emerald-400" style={{ height: "100%", transformOrigin: "bottom", animation: `mo-eq 0.9s ease-in-out ${i * 0.1}s infinite` }} />))}</div></Scene>),
  "feature-reel": () => (<Scene className="bg-slate-950"><div className="flex flex-col gap-2">{[0, 1, 2].map((i) => (<div key={i} className="flex items-center gap-2" style={{ animation: `mo-fade 3s ease-in-out ${i * 0.25}s infinite` }}><span className="h-7 w-7 rounded-lg bg-indigo-500" /><div className="flex flex-col gap-1"><span className="h-2 w-24 rounded bg-white/40" /><span className="h-2 w-16 rounded bg-white/20" /></div></div>))}</div></Scene>),
  "countdown-timer": () => (<Scene className="bg-slate-950"><div className="relative grid place-items-center"><svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90"><circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="6" /><circle cx="50" cy="50" r="42" fill="none" stroke="#34d399" strokeWidth="6" strokeLinecap="round" strokeDasharray="264" strokeDashoffset="264" style={anim("mo-draw 2.4s ease-in-out infinite")} /></svg><span className="absolute text-3xl font-black text-white">3</span></div></Scene>),
  "quote-reveal": () => (<Scene className="bg-slate-950"><div className="text-center"><div className="text-lg font-medium italic text-white" style={anim("mo-fade 3s ease-in-out infinite")}>“Design is intelligence made visible.”</div><div className="mt-2 text-xs text-slate-400" style={{ animation: "mo-fade 3s ease-in-out 0.5s infinite" }}>— Alina Wheeler</div></div></Scene>),
  "image-ken-burns": () => (<Scene className="bg-slate-950"><div className="h-24 w-36 overflow-hidden rounded-xl ring-1 ring-white/10"><div className="h-full w-full bg-gradient-to-br from-amber-400 via-rose-500 to-indigo-600" style={anim("mo-kenburns 6s ease-in-out infinite")} /></div></Scene>),
  "progress-story": () => (<Scene className="bg-slate-900"><div className="relative" style={{ width: "14rem" }}><div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded bg-white/15" /><div className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded bg-emerald-500" style={anim("mo-steps 4s ease-in-out infinite")} /><div className="relative flex justify-between">{[0, 1, 2, 3].map((i) => (<span key={i} className="h-4 w-4 rounded-full bg-slate-900 ring-2 ring-emerald-400" />))}</div></div></Scene>),
  "confetti-celebration": () => (<Scene className="bg-slate-950"><div className="relative grid place-items-center" style={{ width: 120, height: 120 }}>{Array.from({ length: 16 }).map((_, i) => { const colors = ["bg-rose-400", "bg-emerald-400", "bg-amber-400", "bg-cyan-400", "bg-violet-400"]; return <span key={i} className={`absolute h-2 w-1.5 rounded-sm ${colors[i % 5]}`} style={{ left: Math.round((i * 37) % 120), top: -8, animation: `mo-confetti ${1.8 + (i % 4) * 0.3}s linear ${(i % 6) * 0.25}s infinite` }} />; })}<span className="relative text-3xl">🎉</span></div></Scene>),
  "before-after-wipe": () => (<Scene className="bg-slate-950"><div className="relative h-24 w-36 overflow-hidden rounded-xl"><div className="absolute inset-0 bg-gradient-to-br from-slate-500 to-slate-700" /><div className="absolute inset-0 bg-gradient-to-br from-emerald-400 to-cyan-500" style={anim("mo-clipwipe 3s ease-in-out infinite")} /><div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white/70" /></div></Scene>),
  "text-mask-reveal": () => (<Scene className="bg-slate-950"><div className="bg-gradient-to-r from-fuchsia-400 via-cyan-400 to-fuchsia-400 bg-clip-text text-4xl font-black text-transparent" style={{ backgroundSize: "200% auto", animation: "mo-bgsweep 2.6s linear infinite" }}>Reveal</div></Scene>),
  "intro-bumper": () => (<Scene className="bg-slate-950"><div className="text-center"><div className="mx-auto h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-600" style={anim("mo-bouncein 3s ease-in-out infinite")} /><div className="mt-2 text-sm font-bold text-white" style={{ animation: "mo-fade 3s ease-in-out 0.4s infinite" }}>Studio</div></div></Scene>),
  "pie-chart-grow": () => (<Scene className="bg-slate-950"><div className="grid place-items-center"><svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90"><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="14" /><circle cx="50" cy="50" r="40" fill="none" stroke="#6366f1" strokeWidth="14" strokeDasharray="251" strokeDashoffset="251" style={anim("mo-draw 2.6s ease-in-out infinite")} /></svg></div></Scene>),

  // ── explainer-math (Manim · SVG/CSS) ──
  "function-plot-draw": () => (<Scene className="bg-slate-100"><svg viewBox="0 0 120 70" className="h-24 w-44"><line x1="10" y1="60" x2="110" y2="60" stroke="#cbd5e1" strokeWidth="1.5" /><line x1="10" y1="10" x2="10" y2="60" stroke="#cbd5e1" strokeWidth="1.5" /><path d="M10 58 C40 58 50 14 70 14 S100 56 110 20" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="180" strokeDashoffset="180" style={anim("mo-draw 3s ease-in-out infinite")} /></svg></Scene>),
  "tangent-sweep": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: 180, height: 90 }}><svg width="180" height="90" className="absolute inset-0"><path d="M10 80 Q 90 -10 170 70" fill="none" stroke="#cbd5e1" strokeWidth="2" /></svg><span className="absolute h-3 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/80" style={{ offsetPath: 'path("M10 80 Q 90 -10 170 70")', animation: "mo-offsetpath 3s ease-in-out infinite" } as CSSProperties} /></div></Scene>),
  "riemann-to-integral": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: 160, height: 90 }}><svg width="160" height="60" className="absolute left-0 top-0"><path d="M10 50 Q 80 -20 150 40" fill="none" stroke="#94a3b8" strokeWidth="2" /></svg><div className="absolute bottom-0 left-2 flex items-end gap-1" style={{ height: "2.5rem" }}>{[0, 1, 2, 3, 4, 5, 6].map((i) => (<div key={i} className="w-3 bg-emerald-400/80" style={{ height: "100%", transformOrigin: "bottom", animation: `mo-eq 1s ease-in-out ${i * 0.08}s infinite` }} />))}</div></div></Scene>),
  "vector-field": () => (<Scene className="bg-slate-100"><div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>{Array.from({ length: 25 }).map((_, i) => { const row = Math.floor(i / 5), col = i % 5; return <span key={i} className="grid h-5 w-5 place-items-center text-indigo-500" style={{ animation: `mo-wiggle 2s ease-in-out ${(row + col) * 0.1}s infinite` }}>→</span>; })}</div></Scene>),
  "matrix-transform-grid": () => (<Scene className="bg-slate-100"><div className="relative grid place-items-center" style={{ width: 110, height: 110 }}><div className="h-24 w-24 ring-1 ring-slate-400" style={{ backgroundImage: "repeating-linear-gradient(0deg, transparent 0 19px, #cbd5e1 19px 20px), repeating-linear-gradient(90deg, transparent 0 19px, #cbd5e1 19px 20px)", animation: "mo-matrixskew 3s ease-in-out infinite" }} /><span className="absolute left-1/2 top-1/2 h-0.5 w-10 origin-left bg-rose-500" /><span className="absolute left-1/2 top-1/2 h-10 w-0.5 origin-top bg-emerald-500" /></div></Scene>),
  "unit-circle-sine": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: 160, height: 90 }}><svg width="90" height="90" className="absolute left-0 top-0"><circle cx="45" cy="45" r="38" fill="none" stroke="#cbd5e1" strokeWidth="2" /></svg><div className="absolute left-0 top-0 grid h-[90px] w-[90px] place-items-center"><div className="relative h-full w-full" style={{ animation: "mo-orbit 4s linear infinite" }}><span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-indigo-500" style={{ left: "calc(50% + 38px)" }} /></div></div><svg width="70" height="90" className="absolute right-0 top-0"><path d="M0 45 C12 8 24 8 35 45 S58 82 70 45" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="120" strokeDashoffset="120" style={anim("mo-draw 4s ease-in-out infinite")} /></svg></div></Scene>),
  "pythagoras-proof": () => (<Scene className="bg-slate-100"><div className="flex items-end gap-2">{[["a²", "bg-indigo-400", "h-8 w-8"], ["b²", "bg-emerald-400", "h-10 w-10"], ["c²", "bg-rose-400", "h-12 w-12"]].map(([t, c, s], i) => (<div key={i} className={`grid place-items-center rounded text-xs font-bold text-white ${c} ${s}`} style={{ animation: `mo-breathe 3s ease-in-out ${i * 0.3}s infinite` }}>{t}</div>))}</div></Scene>),
  "number-line-ops": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: 180, height: 40 }}><div className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-slate-400" />{[0, 1, 2, 3, 4, 5].map((i) => (<span key={i} className="absolute top-1/2 h-2 w-0.5 -translate-y-1/2 bg-slate-400" style={{ left: i * 34 + 6 }} />))}<span className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-emerald-500" style={{ left: 6, animation: "mo-track 2.2s ease-in-out infinite alternate" }} /></div></Scene>),
  "equation-morph": () => (<Scene className="bg-slate-100"><div className="relative grid place-items-center font-mono text-lg text-slate-900" style={{ width: "10rem", height: "2.5rem" }}><span className="absolute" style={anim("mo-swap 3s ease-in-out infinite")}>a² + b²</span><span className="absolute text-emerald-600" style={{ animation: "mo-swap 3s ease-in-out infinite", animationDirection: "reverse" }}>= c²</span></div></Scene>),
  "graph-traversal": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: 140, height: 100 }}><svg width="140" height="100" className="absolute inset-0"><line x1="30" y1="20" x2="100" y2="20" stroke="#cbd5e1" strokeWidth="2" /><line x1="30" y1="20" x2="30" y2="80" stroke="#cbd5e1" strokeWidth="2" /><line x1="100" y1="20" x2="110" y2="80" stroke="#cbd5e1" strokeWidth="2" /><line x1="30" y1="80" x2="110" y2="80" stroke="#cbd5e1" strokeWidth="2" /></svg>{[[30, 20], [100, 20], [30, 80], [110, 80], [70, 50]].map(([x, y], i) => (<span key={i} className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500" style={{ left: x, top: y, animation: `mo-pop 2.6s ease-in-out ${i * 0.3}s infinite` }} />))}</div></Scene>),
  "sorting-bars": () => (<Scene className="bg-slate-950"><div className="flex items-end gap-1.5" style={{ height: "3rem" }}>{[60, 100, 40, 80, 50, 90, 70].map((h, i) => (<div key={i} className="w-3 rounded-t bg-indigo-400" style={{ height: `${h}%`, transformOrigin: "bottom", animation: `mo-eq 1s ease-in-out ${i * 0.1}s infinite` }} />))}</div></Scene>),
  "fourier-epicycles": () => (<Scene className="bg-slate-950"><div className="relative grid place-items-center" style={{ width: 120, height: 120 }}><span className="absolute rounded-full border border-white/15" style={{ width: 80, height: 80 }} /><div className="relative h-0.5 w-10 origin-left bg-cyan-400" style={{ animation: "mo-orbit 4s linear infinite" }}><div className="absolute right-0 top-0 h-0.5 w-6 origin-left bg-fuchsia-400" style={{ animation: "mo-orbit 1.6s linear infinite" }}><span className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-amber-400" /></div></div></div></Scene>),
  "venn-sets": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 120, height: 80 }}><span className="absolute h-16 w-16 rounded-full bg-indigo-500/50" style={{ left: 16, top: 8 }} /><span className="absolute h-16 w-16 rounded-full bg-emerald-500/50" style={{ left: 48, top: 8 }} /><span className="absolute h-8 w-6 rounded-full bg-cyan-300/70" style={{ left: 50, top: 24, animation: "mo-fade 2.6s ease-in-out infinite" }} /></div></Scene>),
  "probability-tree": () => (<Scene className="bg-slate-100"><div className="relative" style={{ width: 160, height: 100 }}><svg width="160" height="100" className="absolute inset-0"><line x1="80" y1="14" x2="40" y2="50" stroke="#cbd5e1" strokeWidth="2" /><line x1="80" y1="14" x2="120" y2="50" stroke="#cbd5e1" strokeWidth="2" /><line x1="40" y1="50" x2="20" y2="86" stroke="#cbd5e1" strokeWidth="2" /><line x1="40" y1="50" x2="60" y2="86" stroke="#cbd5e1" strokeWidth="2" /><line x1="120" y1="50" x2="100" y2="86" stroke="#cbd5e1" strokeWidth="2" /><line x1="120" y1="50" x2="140" y2="86" stroke="#cbd5e1" strokeWidth="2" /></svg><span className="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-700" style={{ left: 80, top: 14 }} />{[[40, 50], [120, 50]].map(([x, y], i) => (<span key={`b${i}`} className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500" style={{ left: x, top: y }} />))}{[[20, 86], [60, 86], [100, 86], [140, 86]].map(([x, y], i) => (<span key={`l${i}`} className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500" style={{ left: x, top: y, animation: `mo-fade 3s ease-in-out ${i * 0.2}s infinite` }} />))}</div></Scene>),
  "compass-construction": () => (<Scene className="bg-slate-100"><svg viewBox="0 0 120 90" className="h-24 w-32"><circle cx="45" cy="45" r="30" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="190" strokeDashoffset="190" style={anim("mo-draw 2.6s ease-in-out infinite")} /><circle cx="75" cy="45" r="30" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="190" strokeDashoffset="190" style={{ animation: "mo-draw 2.6s ease-in-out infinite", animationDelay: "0.4s" }} /><line x1="45" y1="45" x2="75" y2="45" stroke="#94a3b8" strokeWidth="1.5" /></svg></Scene>),
  "polar-rose": () => (<Scene className="bg-slate-950"><svg viewBox="0 0 100 100" className="h-24 w-24"><path d="M50 50 C70 20 90 40 50 50 C80 70 60 90 50 50 C30 80 10 60 50 50 C20 30 40 10 50 50 Z" fill="none" stroke="#e879f9" strokeWidth="2" strokeLinecap="round" strokeDasharray="360" strokeDashoffset="360" style={anim("mo-draw 3s ease-in-out infinite")} /></svg></Scene>),
  "limit-zoom": () => (<Scene className="bg-slate-100"><div className="relative grid place-items-center" style={{ width: 140, height: 90 }}><div style={{ animation: "mo-zoomin 4s ease-in-out infinite" }}><svg width="120" height="80" viewBox="0 0 120 80"><path d="M10 70 Q 60 -10 110 60" fill="none" stroke="#10b981" strokeWidth="2.5" /><circle cx="60" cy="25" r="3" fill="#6366f1" /></svg></div></div></Scene>),
  "parametric-trace": () => (<Scene className="bg-slate-950"><div className="relative" style={{ width: 160, height: 100 }}><svg width="160" height="100" className="absolute inset-0"><path d="M30 50 C30 10 130 10 130 50 C130 90 30 90 30 50 Z" fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="2" /></svg><span className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400" style={{ offsetPath: 'path("M30 50 C30 10 130 10 130 50 C130 90 30 90 30 50 Z")', animation: "mo-offsetpath 3s ease-in-out infinite", boxShadow: "0 0 10px 2px rgba(34,211,238,.8)" } as CSSProperties} /></div></Scene>),
  "derivative-area-bars": () => (<Scene className="bg-slate-950"><div className="flex items-end gap-1.5" style={{ height: "3rem" }}>{[0, 1, 2, 3, 4, 5].map((i) => (<div key={i} className="w-3.5 rounded-t bg-teal-400" style={{ height: "100%", transformOrigin: "bottom", animation: `mo-eq 1.1s ease-in-out ${i * 0.1}s infinite` }} />))}</div></Scene>),
  "circle-area-unroll": () => (<Scene className="bg-slate-100"><div className="relative grid place-items-center" style={{ width: 100, height: 100 }}><div className="absolute h-20 w-20 rounded-full bg-indigo-500" style={anim("mo-swap 3s ease-in-out infinite")} /><div className="absolute h-0 w-0" style={{ borderLeft: "40px solid transparent", borderRight: "40px solid transparent", borderBottom: "70px solid #10b981", animation: "mo-swap 3s ease-in-out infinite", animationDirection: "reverse" }} /></div></Scene>),
};

function MotionScene({ slug }: { slug: string }) {
  const r = MOTION_SPECS[slug];
  return <div className="absolute inset-0 overflow-hidden">{r ? r() : <div className="absolute inset-0 bg-slate-200" />}</div>;
}

const MOTION_SLUGS = Object.keys(MOTION_SPECS);
function makeThumb(slug: string) { const C = () => <MotionScene slug={slug} />; C.displayName = `MoThumb_${slug}`; return C; }
function makePreview(slug: string) { const C = () => (<div className="relative min-h-dvh w-full"><MotionScene slug={slug} /></div>); C.displayName = `MoPreview_${slug}`; return C; }

export const motionThumbs: Record<string, React.ComponentType> = Object.fromEntries(MOTION_SLUGS.map((s) => [s, makeThumb(s)]));
export const motionPreviews: Record<string, React.ComponentType> = Object.fromEntries(MOTION_SLUGS.map((s) => [s, makePreview(s)]));
export { MOTION_SLUGS };
