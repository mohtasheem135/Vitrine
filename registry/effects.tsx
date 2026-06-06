import type { ReactNode } from "react";

/**
 * EFFECT SCENES — one render per Visual Effect / Background. Each fills the frame
 * (absolute inset-0) and powers BOTH the card thumbnail and the full live preview.
 * Pure JSX + CSS only (deterministic positions, no window/hooks) so dozens render
 * cheaply in listings. Add an effect: add a render here keyed by the design slug.
 */

// deterministic pseudo-random in [0,1)
const frac = (x: number) => x - Math.floor(x);
const rnd = (i: number, s: number) => frac(Math.sin(i * 127.1 + s * 311.7) * 43758.5453);
// round to fixed precision so server and client emit byte-identical style strings
// (full-precision Math.sin output otherwise serializes differently → hydration mismatch)
const q = (x: number, d = 2) => x.toFixed(d);

function Scene({ children, className = "", style }: { children?: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`absolute inset-0 flex items-center justify-center overflow-hidden ${className}`} style={style}>
      {children}
    </div>
  );
}
function Label({ children, dark = true }: { children: ReactNode; dark?: boolean }) {
  return <span className={`relative z-10 text-lg font-semibold ${dark ? "text-white/90" : "text-slate-900"}`}>{children}</span>;
}
const NOISE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

type Render = () => ReactNode;

export const EFFECT_SPECS: Record<string, Render> = {
  /* ---------- Surfaces & Materials ---------- */
  "frosted-glass": () => (
    <Scene className="bg-slate-900">
      <div className="absolute -left-8 top-4 h-40 w-40 rounded-full bg-fuchsia-500 blur-3xl" />
      <div className="absolute bottom-2 right-0 h-40 w-40 rounded-full bg-cyan-400 blur-3xl" />
      <div className="relative w-56 rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur-xl">
        <div className="h-2.5 w-20 rounded bg-white/80" />
        <div className="mt-2 h-1.5 w-32 rounded bg-white/40" />
        <div className="mt-1 h-1.5 w-24 rounded bg-white/40" />
      </div>
    </Scene>
  ),
  "backdrop-blur": () => (
    <Scene className="bg-gradient-to-br from-indigo-500 to-fuchsia-600">
      <div className="absolute inset-0 grid grid-cols-4 gap-2 p-4 opacity-90">{Array.from({ length: 12 }).map((_, i) => <div key={i} className="rounded bg-white/20" />)}</div>
      <div className="relative w-60 rounded-xl border border-white/30 bg-white/20 px-5 py-4 backdrop-blur-md">
        <Label>Backdrop blur</Label>
      </div>
    </Scene>
  ),
  "noise-texture": () => (
    <Scene className="bg-gradient-to-br from-violet-600 to-indigo-700">
      <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: NOISE }} />
      <Label>Noise / grain</Label>
    </Scene>
  ),
  "holographic-foil": () => (
    <Scene className="bg-neutral-900">
      <div className="h-32 w-56 animate-[vfx-hue_6s_linear_infinite] rounded-2xl" style={{ background: "linear-gradient(115deg,#ffd1f0,#c6f0ff,#d6ffd1,#fff5c6,#ffd1f0)" }} />
    </Scene>
  ),
  "chrome-surface": () => (
    <Scene className="bg-neutral-800">
      <div className="h-20 w-60 rounded-xl" style={{ background: "linear-gradient(180deg,#f5f7fa 0%,#b8c0cc 18%,#e9edf2 40%,#7d8794 60%,#dfe4ea 82%,#aab2bd 100%)" }} />
    </Scene>
  ),
  "sheen-highlight": () => (
    <Scene className="bg-slate-900">
      <div className="relative h-24 w-56 overflow-hidden rounded-2xl bg-slate-800">
        <div className="absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 animate-[vfx-beam_2.5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </div>
    </Scene>
  ),

  /* ---------- Gradients ---------- */
  "linear-gradient": () => (<Scene style={{ background: "linear-gradient(135deg,#6366f1,#ec4899,#f59e0b)" }}><Label>Linear</Label></Scene>),
  "radial-gradient": () => (<Scene style={{ background: "radial-gradient(circle at 50% 40%,#22d3ee,#6366f1 55%,#0f172a)" }}><Label>Radial</Label></Scene>),
  "conic-gradient": () => (<Scene style={{ background: "conic-gradient(from 0deg,#ef4444,#f59e0b,#22d3ee,#6366f1,#ec4899,#ef4444)" }}><Label>Conic</Label></Scene>),
  "animated-gradient": () => (<Scene className="animate-[vfx-pan_6s_linear_infinite]" style={{ backgroundImage: "linear-gradient(90deg,#6366f1,#ec4899,#22d3ee,#6366f1)", backgroundSize: "200% 100%" }}><Label>Animated</Label></Scene>),
  "grainy-gradient": () => (
    <Scene style={{ background: "linear-gradient(135deg,#7c3aed,#db2777,#f59e0b)" }}>
      <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: NOISE }} />
      <Label>Grainy</Label>
    </Scene>
  ),
  "duotone-gradient": () => (<Scene style={{ background: "linear-gradient(135deg,#10069f,#ff5a5f)" }}><Label>Duotone</Label></Scene>),

  /* ---------- Glow & Light ---------- */
  "neon-glow": () => (
    <Scene className="bg-[#0a0a12]">
      <div className="rounded-xl border-2 border-[#ff2bd6] px-6 py-3 text-lg font-bold text-[#ff2bd6]" style={{ boxShadow: "0 0 8px #ff2bd6,0 0 24px #ff2bd6,inset 0 0 8px #ff2bd6", textShadow: "0 0 8px #ff2bd6" }}>NEON</div>
    </Scene>
  ),
  "text-glow": () => (
    <Scene className="bg-[#070712]">
      <span className="text-3xl font-extrabold text-cyan-300" style={{ textShadow: "0 0 10px #22d3ee,0 0 30px #22d3ee" }}>Glow</span>
    </Scene>
  ),
  "pulse-glow": () => (
    <Scene className="bg-[#0a0a12]">
      <div className="h-20 w-20 animate-[vfx-pulse_2s_ease-in-out_infinite] rounded-full bg-indigo-500" style={{ boxShadow: "0 0 40px 10px rgba(99,102,241,.7)" }} />
    </Scene>
  ),
  "lens-flare": () => (
    <Scene className="bg-[#05060f]">
      <div className="absolute left-[60%] top-[40%] h-2 w-2 rounded-full bg-white" style={{ boxShadow: "0 0 30px 12px rgba(255,255,255,.8)" }} />
      <div className="absolute left-[60%] top-[40%] h-px w-[120%] -translate-x-1/2 -rotate-12 bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      <div className="absolute left-[40%] top-[55%] h-6 w-6 rounded-full border border-cyan-300/40" />
    </Scene>
  ),
  "light-beams": () => (
    <Scene className="bg-[#070a18]">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="absolute top-[-20%] h-[140%] w-16 origin-top blur-md" style={{ left: `${15 + i * 22}%`, transform: `rotate(${(i - 1.5) * 8}deg)`, background: "linear-gradient(to bottom,rgba(180,210,255,.45),transparent)" }} />
      ))}
    </Scene>
  ),
  "spotlight-beam": () => (
    <Scene className="bg-[#06070f]">
      <div className="absolute -top-10 left-1/2 h-[160%] w-1/2 -translate-x-1/2" style={{ background: "radial-gradient(ellipse at top,rgba(255,255,255,.35),transparent 60%)", clipPath: "polygon(40% 0,60% 0,100% 100%,0 100%)" }} />
    </Scene>
  ),
  "ambient-glow": () => (
    <Scene className="bg-slate-950">
      <div className="absolute h-40 w-56 rounded-3xl bg-indigo-500/40 blur-3xl" />
      <div className="relative w-56 rounded-2xl border border-white/10 bg-slate-900 p-5"><div className="h-2.5 w-20 rounded bg-white/70" /><div className="mt-2 h-1.5 w-32 rounded bg-white/25" /></div>
    </Scene>
  ),

  /* ---------- Shadows & Depth ---------- */
  "soft-shadow": () => (<Scene className="bg-slate-100"><div className="h-28 w-52 rounded-2xl bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,.25)]" /></Scene>),
  "layered-shadow": () => (<Scene className="bg-slate-100"><div className="h-28 w-52 rounded-2xl bg-white" style={{ boxShadow: "0 1px 2px rgba(0,0,0,.07),0 4px 8px rgba(0,0,0,.07),0 12px 24px rgba(0,0,0,.08),0 24px 48px rgba(0,0,0,.08)" }} /></Scene>),
  "long-shadow": () => (
    <Scene className="bg-amber-400">
      <div className="relative grid h-20 w-20 place-items-center rounded-2xl bg-white text-2xl font-black text-amber-500" style={{ boxShadow: "12px 12px 0 rgba(0,0,0,.18),24px 24px 0 rgba(0,0,0,.12),36px 36px 0 rgba(0,0,0,.06)" }}>★</div>
    </Scene>
  ),
  "hard-shadow": () => (<Scene className="bg-[#f4f1e8]"><div className="h-24 w-48 rounded-lg border-2 border-black bg-white shadow-[8px_8px_0_0_#000]" /></Scene>),
  "inner-shadow": () => (<Scene className="bg-slate-200"><div className="h-24 w-52 rounded-2xl bg-slate-200" style={{ boxShadow: "inset 6px 6px 12px #b8bec9,inset -6px -6px 12px #ffffff" }} /></Scene>),
  "colored-shadow": () => (<Scene className="bg-slate-50"><div className="h-28 w-52 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-[0_20px_45px_-10px_rgba(168,85,247,.7)]" /></Scene>),

  /* ---------- Borders & Edges ---------- */
  "glowing-border": () => (<Scene className="bg-slate-950"><div className="h-24 w-52 rounded-2xl border border-cyan-400 bg-slate-900" style={{ boxShadow: "0 0 12px #22d3ee,inset 0 0 12px rgba(34,211,238,.4)" }} /></Scene>),
  "beam-border": () => (
    <Scene className="bg-slate-950">
      <div className="rounded-2xl p-[2px]" style={{ background: "conic-gradient(from var(--angle),transparent 0deg,transparent 300deg,#22d3ee 340deg,#fff 360deg)", animation: "spin-angle 3s linear infinite" }}>
        <div className="h-24 w-52 rounded-[14px] bg-slate-900" />
      </div>
    </Scene>
  ),
  "corner-brackets": () => (
    <Scene className="bg-[#06120f]">
      <div className="relative h-24 w-52">
        {[["left-0 top-0 border-l-2 border-t-2"], ["right-0 top-0 border-r-2 border-t-2"], ["left-0 bottom-0 border-l-2 border-b-2"], ["right-0 bottom-0 border-r-2 border-b-2"]].map((c, i) => (<span key={i} className={`absolute h-5 w-5 border-[#39ff14] ${c[0]}`} />))}
        <span className="absolute inset-0 grid place-items-center font-mono text-xs text-[#39ff14]">LOCKED</span>
      </div>
    </Scene>
  ),
  "dashed-border": () => (<Scene className="bg-slate-50"><div className="grid h-24 w-52 place-items-center rounded-2xl border-2 border-dashed border-slate-400 text-sm text-slate-400">Dashed</div></Scene>),

  /* ---------- Animated & Decorative Backgrounds ---------- */
  "particles-bg": () => (
    <Scene className="bg-[#0a0a18]">
      {Array.from({ length: 40 }).map((_, i) => (<span key={i} className="absolute rounded-full bg-white" style={{ left: `${q(rnd(i, 1) * 100)}%`, top: `${q(rnd(i, 2) * 100)}%`, height: `${q(2 + rnd(i, 3) * 2)}px`, width: `${q(2 + rnd(i, 3) * 2)}px`, opacity: q(0.3 + rnd(i, 4) * 0.6) }} />))}
    </Scene>
  ),
  "animated-blobs": () => (
    <Scene className="bg-slate-950">
      <div className="absolute left-6 top-4 h-28 w-28 animate-[drift_14s_ease-in-out_infinite] rounded-full bg-fuchsia-500/50 blur-2xl" />
      <div className="absolute bottom-2 right-8 h-28 w-28 animate-[drift_18s_ease-in-out_infinite] rounded-full bg-cyan-400/50 blur-2xl" />
      <div className="absolute left-1/2 top-1/2 h-28 w-28 animate-[vfx-float_12s_ease-in-out_infinite] rounded-full bg-indigo-500/50 blur-2xl" />
    </Scene>
  ),
  "wave-background": () => (
    <Scene className="bg-gradient-to-b from-sky-400 to-sky-600">
      <svg viewBox="0 0 800 100" preserveAspectRatio="none" className="absolute bottom-0 h-24 w-[200%] animate-[vfx-wave_8s_linear_infinite]">
        <path d="M0 50 Q100 10 200 50 T400 50 T600 50 T800 50 V100 H0Z" fill="rgba(255,255,255,.35)" />
      </svg>
      <svg viewBox="0 0 800 100" preserveAspectRatio="none" className="absolute bottom-0 h-16 w-[200%] animate-[vfx-wave_5s_linear_infinite]">
        <path d="M0 60 Q100 20 200 60 T400 60 T600 60 T800 60 V100 H0Z" fill="rgba(255,255,255,.5)" />
      </svg>
    </Scene>
  ),
  starfield: () => (
    <Scene className="bg-[#04040f]">
      {Array.from({ length: 50 }).map((_, i) => (<span key={i} className="absolute rounded-full bg-white animate-[vfx-twinkle_3s_ease-in-out_infinite]" style={{ left: `${q(rnd(i, 5) * 100)}%`, top: `${q(rnd(i, 6) * 100)}%`, height: `${q(1 + rnd(i, 7) * 2)}px`, width: `${q(1 + rnd(i, 7) * 2)}px`, animationDelay: `${q(rnd(i, 8) * 3)}s` }} />))}
    </Scene>
  ),
  "floating-orbs": () => (
    <Scene className="bg-slate-950">
      {[["bg-indigo-500", "left-8 top-6 h-16 w-16"], ["bg-fuchsia-500", "right-10 top-10 h-12 w-12"], ["bg-cyan-400", "left-1/3 bottom-6 h-20 w-20"], ["bg-violet-500", "right-1/4 bottom-10 h-10 w-10"]].map((o, i) => (<span key={i} className={`absolute rounded-full ${o[0]} ${o[1]} animate-[vfx-float_10s_ease-in-out_infinite] opacity-70 blur-[2px]`} style={{ animationDelay: `${i * 0.7}s`, animationDuration: `${8 + i * 2}s` }} />))}
    </Scene>
  ),
  "animated-beams": () => (
    <Scene className="bg-[#070a18]">
      <div className="absolute inset-0 overflow-hidden">{[0, 1, 2].map((i) => (<div key={i} className="absolute inset-y-0 w-1/3 -skew-x-12 animate-[vfx-beam_4s_linear_infinite] bg-gradient-to-r from-transparent via-cyan-400/25 to-transparent" style={{ animationDelay: `${i * 1.2}s` }} />))}</div>
      <Label>Beams</Label>
    </Scene>
  ),
  "grid-lines": () => (
    <Scene className="bg-[#0a0a18]">
      <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(#ffffff14 1px,transparent 1px),linear-gradient(90deg,#ffffff14 1px,transparent 1px)", backgroundSize: "28px 28px", maskImage: "radial-gradient(ellipse at center,black,transparent 75%)" }} />
      <Label>Grid lines</Label>
    </Scene>
  ),

  /* ---------- Patterns & Textures ---------- */
  "dot-pattern": () => (<Scene className="bg-slate-950" style={{ backgroundImage: "radial-gradient(circle,rgba(255,255,255,.22) 1px,transparent 1px)", backgroundSize: "18px 18px" }}><Label>Dots</Label></Scene>),
  "grid-pattern": () => (<Scene className="bg-slate-950" style={{ backgroundImage: "linear-gradient(#ffffff1f 1px,transparent 1px),linear-gradient(90deg,#ffffff1f 1px,transparent 1px)", backgroundSize: "24px 24px" }}><Label>Grid</Label></Scene>),
  "graph-paper": () => (<Scene className="bg-white" style={{ backgroundImage: "linear-gradient(#cfe0f5 1px,transparent 1px),linear-gradient(90deg,#cfe0f5 1px,transparent 1px),linear-gradient(#9cc0ea 1px,transparent 1px),linear-gradient(90deg,#9cc0ea 1px,transparent 1px)", backgroundSize: "12px 12px,12px 12px,60px 60px,60px 60px" }}><Label dark={false}>Graph paper</Label></Scene>),
  stripes: () => (<Scene style={{ background: "repeating-linear-gradient(45deg,#1e293b 0 14px,#334155 14px 28px)" }}><Label>Stripes</Label></Scene>),
  checkerboard: () => (<Scene style={{ background: "conic-gradient(#0f172a 90deg,#1e293b 0 180deg,#0f172a 0 270deg,#1e293b 0) 0 0/40px 40px" }}><Label>Checker</Label></Scene>),
  "halftone-pattern": () => (<Scene className="bg-[#ffe600]" style={{ backgroundImage: "radial-gradient(#e3001b 30%,transparent 31%)", backgroundSize: "14px 14px" }}><Label dark={false}>Halftone</Label></Scene>),
  topographic: () => (<Scene className="bg-[#0b3d2e]" style={{ backgroundImage: "repeating-radial-gradient(circle at 30% 40%,transparent 0 10px,rgba(110,231,183,.25) 10px 11px),repeating-radial-gradient(circle at 75% 70%,transparent 0 12px,rgba(110,231,183,.2) 12px 13px)" }}><Label>Topographic</Label></Scene>),
  "scanlines-crt": () => (
    <Scene className="bg-[#020a06]">
      <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 2px,rgba(0,255,120,.12) 2px 3px)" }} />
      <div className="absolute inset-x-0 top-0 h-8 animate-[vfx-scan_3s_linear_infinite] bg-gradient-to-b from-[#39ff1433] to-transparent" />
      <span className="relative font-mono text-lg text-[#39ff14]">CRT</span>
    </Scene>
  ),

  /* ---------- Image & Media Treatments (gradient "photo" placeholders) ---------- */
  "duotone-image": () => (
    <Scene className="bg-black">
      <div className="h-32 w-56 rounded-lg" style={{ background: "linear-gradient(135deg,#10069f,#ff5a5f)" }} />
      <span className="absolute bottom-4 font-mono text-xs text-white/70">duotone</span>
    </Scene>
  ),
  "grayscale-hover": () => (
    <Scene className="bg-slate-100">
      <div className="flex h-32 w-56 overflow-hidden rounded-lg">
        <div className="flex-1" style={{ background: "linear-gradient(135deg,#475569,#94a3b8)" }} />
        <div className="flex-1" style={{ background: "linear-gradient(135deg,#6366f1,#ec4899)" }} />
      </div>
      <span className="absolute bottom-3 text-xs text-slate-500">gray → color on hover</span>
    </Scene>
  ),
  "image-mask": () => (
    <Scene className="bg-slate-900">
      <div className="h-32 w-32" style={{ background: "linear-gradient(135deg,#22d3ee,#a855f7)", WebkitMaskImage: "radial-gradient(circle at center,black 60%,transparent 62%)", maskImage: "radial-gradient(circle at center,black 60%,transparent 62%)" }} />
    </Scene>
  ),
  "text-clip-image": () => (
    <Scene className="bg-slate-950">
      <span className="text-5xl font-black text-transparent" style={{ backgroundImage: "linear-gradient(135deg,#22d3ee,#a855f7,#f59e0b)", WebkitBackgroundClip: "text", backgroundClip: "text" }}>IMAGE</span>
    </Scene>
  ),
  "clip-reveal": () => (
    <Scene className="bg-slate-100">
      <div className="h-32 w-56" style={{ background: "linear-gradient(135deg,#6366f1,#ec4899)", clipPath: "polygon(0 0,100% 0,100% 70%,0 100%)" }} />
    </Scene>
  ),
  "glitch-image": () => (
    <Scene className="bg-black">
      <div className="relative h-32 w-52">
        <div className="absolute inset-0 rounded" style={{ background: "linear-gradient(135deg,#334155,#0ea5e9)" }} />
        <div className="absolute inset-0 rounded mix-blend-screen" style={{ background: "linear-gradient(135deg,#334155,#0ea5e9)", transform: "translateX(-4px)", clipPath: "inset(20% 0 55% 0)", filter: "hue-rotate(90deg)" }} />
        <div className="absolute inset-0 rounded mix-blend-screen" style={{ background: "linear-gradient(135deg,#334155,#0ea5e9)", transform: "translateX(4px)", clipPath: "inset(60% 0 15% 0)", filter: "hue-rotate(-90deg)" }} />
      </div>
    </Scene>
  ),

  /* ---------- Blend & Filter ---------- */
  "mix-blend": () => (
    <Scene className="bg-black">
      <div className="relative h-32 w-44">
        <div className="absolute left-0 top-2 h-24 w-24 rounded-full bg-[#ff2e97] mix-blend-screen" />
        <div className="absolute right-0 top-2 h-24 w-24 rounded-full bg-[#21d4fd] mix-blend-screen" />
        <div className="absolute left-1/2 bottom-0 h-24 w-24 -translate-x-1/2 rounded-full bg-[#f9d423] mix-blend-screen" />
      </div>
    </Scene>
  ),
  "invert-effect": () => (
    <Scene>
      <div className="flex h-full w-full">
        <div className="grid flex-1 place-items-center bg-white text-slate-900">A</div>
        <div className="grid flex-1 place-items-center bg-white text-slate-900" style={{ filter: "invert(1)" }}>A</div>
      </div>
    </Scene>
  ),
  "saturate-contrast": () => (
    <Scene>
      <div className="flex h-full w-full">
        <div className="flex-1" style={{ background: "linear-gradient(135deg,#6366f1,#ec4899)", filter: "saturate(0.4)" }} />
        <div className="flex-1" style={{ background: "linear-gradient(135deg,#6366f1,#ec4899)", filter: "saturate(1.8) contrast(1.3)" }} />
      </div>
    </Scene>
  ),
};

function EffectScene({ slug }: { slug: string }) {
  const r = EFFECT_SPECS[slug];
  return <div className="absolute inset-0 overflow-hidden">{r ? r() : <div className="absolute inset-0 bg-slate-200" />}</div>;
}

const EFFECT_SLUGS = Object.keys(EFFECT_SPECS);

function makeThumb(slug: string) {
  const C = () => <EffectScene slug={slug} />;
  C.displayName = `EffThumb_${slug}`;
  return C;
}
function makePreview(slug: string) {
  const C = () => (<div className="relative min-h-dvh w-full"><EffectScene slug={slug} /></div>);
  C.displayName = `EffPreview_${slug}`;
  return C;
}

export const effectThumbs: Record<string, React.ComponentType> = Object.fromEntries(EFFECT_SLUGS.map((s) => [s, makeThumb(s)]));
export const effectPreviews: Record<string, React.ComponentType> = Object.fromEntries(EFFECT_SLUGS.map((s) => [s, makePreview(s)]));
export { EFFECT_SLUGS };
