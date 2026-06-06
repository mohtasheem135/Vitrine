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
