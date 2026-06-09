import type { ReactNode } from "react";
import { Search, Check, Star, Bell } from "lucide-react";

function Frame({
  children,
  className = "",
  style,
}: {
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${className}`} style={style}>
      {children}
    </div>
  );
}

/* Round Math-derived SVG coords so SSR and client serialize identically
   (sin/cos differ by 1 ulp between Node and browser → hydration mismatch). */
const rnd = (n: number) => Math.round(n * 100) / 100;

const Claymorphism = () => (
  <Frame className="bg-[#e0e7ff]">
    <div className="w-40 rounded-3xl bg-[#eef2ff] p-4" style={{ boxShadow: "10px 10px 28px #c3caf0, -8px -8px 20px #ffffff" }}>
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-500 text-white" style={{ boxShadow: "4px 4px 10px #a5b0e8" }}><Star className="h-4 w-4" /></div>
      <div className="mt-3 h-2 w-20 rounded bg-indigo-300" />
      <div className="mt-1.5 h-1.5 w-28 rounded bg-indigo-200" />
    </div>
  </Frame>
);

const Pricing = () => (
  <Frame className="bg-slate-100 p-3">
    <div className="grid w-full max-w-[230px] grid-cols-3 gap-1.5">
      {[0, 1, 2].map((i) => (
        <div key={i} className={`rounded-lg p-2 ${i === 1 ? "bg-white ring-2 ring-indigo-500" : "bg-white/70"}`}>
          {i === 1 && <div className="mb-1 h-1.5 w-8 rounded-full bg-indigo-500" />}
          <div className="h-1.5 w-6 rounded bg-slate-300" />
          <div className="mt-1 h-3 w-8 rounded bg-slate-800" />
          <div className="mt-2 space-y-1"><div className="h-1 w-full rounded bg-slate-200" /><div className="h-1 w-full rounded bg-slate-200" /></div>
        </div>
      ))}
    </div>
  </Frame>
);

const Accordion = () => (
  <Frame className="bg-slate-50">
    <div className="w-44 divide-y divide-black/10 rounded-xl border border-black/10 bg-white">
      <div className="flex items-center justify-between p-2.5"><div className="h-2 w-20 rounded bg-slate-700" /><span className="text-slate-400">−</span></div>
      <div className="px-2.5 pb-2.5"><div className="h-1.5 w-full rounded bg-slate-200" /><div className="mt-1 h-1.5 w-2/3 rounded bg-slate-200" /></div>
      <div className="flex items-center justify-between p-2.5"><div className="h-2 w-24 rounded bg-slate-700" /><span className="text-slate-400">+</span></div>
    </div>
  </Frame>
);

const CommandPalette = () => (
  <Frame className="bg-slate-950">
    <div className="w-48 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-2.5 py-2"><Search className="h-3 w-3 text-white/40" /><div className="h-1.5 w-20 rounded bg-white/20" /></div>
      <div className="space-y-1 p-1.5">
        <div className="h-5 rounded bg-indigo-500/30" />
        <div className="h-5 rounded bg-white/5" />
        <div className="h-5 rounded bg-white/5" />
      </div>
    </div>
  </Frame>
);

const ToastStack = () => (
  <Frame className="bg-slate-50">
    <div className="w-44 space-y-1.5">
      {[<Check key="c" className="h-3 w-3 text-emerald-500" />, <Bell key="b" className="h-3 w-3 text-indigo-500" />].map((ic, i) => (
        <div key={i} className="flex items-center gap-2 rounded-lg border border-black/10 bg-white p-2 shadow-sm">
          {ic}<div className="flex-1"><div className="h-1.5 w-12 rounded bg-slate-700" /><div className="mt-1 h-1 w-20 rounded bg-slate-200" /></div>
        </div>
      ))}
    </div>
  </Frame>
);

const Marquee = () => (
  <Frame className="bg-slate-50 [mask-image:linear-gradient(to_right,transparent,black_20%,black_80%,transparent)]">
    <div className="flex w-max animate-[marquee_14s_linear_infinite] gap-6 text-base font-bold text-slate-400">
      {["Acme", "Globex", "Hooli", "Stark", "Acme", "Globex", "Hooli", "Stark"].map((l, i) => <span key={i}>{l}</span>)}
    </div>
  </Frame>
);

const NumberCounter = () => (
  <Frame className="bg-slate-50">
    <div className="grid grid-cols-3 gap-6 text-center">
      <div><div className="text-xl font-extrabold text-slate-900">12.8k</div><div className="text-[9px] text-slate-400">Users</div></div>
      <div><div className="text-xl font-extrabold text-slate-900">99%</div><div className="text-[9px] text-slate-400">Uptime</div></div>
      <div><div className="text-xl font-extrabold text-slate-900">4.9</div><div className="text-[9px] text-slate-400">Rating</div></div>
    </div>
  </Frame>
);

const DotGrid = () => (
  <Frame className="bg-slate-950">
    <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,.2) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
    <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, transparent, #020617 75%)" }} />
    <span className="relative text-base font-bold text-white">Dot grid</span>
  </Frame>
);

const MeshGradient = () => (
  <Frame>
    <div className="absolute inset-0" style={{ background: "radial-gradient(at 20% 20%, #6366f1 0px, transparent 50%), radial-gradient(at 80% 0%, #ec4899 0px, transparent 50%), radial-gradient(at 0% 80%, #22d3ee 0px, transparent 50%), radial-gradient(at 80% 80%, #f59e0b 0px, transparent 50%), #0f172a" }} />
    <span className="relative text-base font-bold text-white drop-shadow">Mesh</span>
  </Frame>
);

const ColorPalette = () => (
  <Frame className="bg-slate-50">
    <div className="grid grid-cols-3 gap-1.5">
      {["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b", "#10b981"].map((c) => (
        <div key={c} className="h-10 w-12 rounded-lg shadow-sm" style={{ background: c }} />
      ))}
    </div>
  </Frame>
);

const BlendCursor = () => (
  <Frame className="bg-black">
    <h2 className="text-3xl font-extrabold text-white">DESIGN</h2>
    <span className="absolute left-[60%] top-[40%] h-12 w-12 rounded-full bg-white mix-blend-difference" />
  </Frame>
);

const AuthCard = () => (
  <Frame className="bg-slate-100">
    <div className="w-40 rounded-xl border border-black/10 bg-white p-3 shadow-lg">
      <div className="h-2 w-16 rounded bg-slate-800" />
      <div className="mt-3 space-y-1.5">
        <div className="h-5 rounded-md border border-black/10" />
        <div className="h-5 rounded-md border border-black/10" />
        <div className="h-5 rounded-md bg-slate-900" />
      </div>
    </div>
  </Frame>
);

const OutlineText = () => (
  <Frame className="bg-slate-950">
    <h1 className="text-4xl font-extrabold text-transparent" style={{ WebkitTextStroke: "1.5px #fff" }}>Aa</h1>
  </Frame>
);

const CompoundComponents = () => (
  <Frame className="bg-slate-900">
    <div className="rounded-lg border-2 border-dashed border-white/30 p-2.5">
      <div className="text-[9px] font-mono text-white/40">&lt;Tabs&gt;</div>
      <div className="mt-1 flex gap-1 pl-2">
        <div className="rounded border border-cyan-400/60 px-2 py-1 text-[9px] font-mono text-cyan-300">Tab</div>
        <div className="rounded border border-fuchsia-400/60 px-2 py-1 text-[9px] font-mono text-fuchsia-300">Panel</div>
      </div>
      <div className="mt-1 text-[9px] font-mono text-white/40">&lt;/Tabs&gt;</div>
    </div>
  </Frame>
);

const LayeredParallax = () => (
  <Frame className="bg-slate-950">
    <div style={{ perspective: 700 }}>
      <div className="relative h-24 w-36 rounded-xl bg-slate-800 ring-1 ring-white/10" style={{ transform: "rotateX(14deg) rotateY(-18deg)", transformStyle: "preserve-3d" }}>
        <div className="absolute left-3 top-3 h-6 w-16 rounded bg-indigo-500/80" style={{ transform: "translateZ(24px)" }} />
        <div className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded bg-fuchsia-500" style={{ transform: "translateZ(48px)" }}><Star className="h-4 w-4 text-white" /></div>
      </div>
    </div>
  </Frame>
);

/* ---------- 3D & WebGL ---------- */

const cubeFaces = (tz: number) => [
  { t: `rotateY(0deg) translateZ(${tz}px)`, c: "from-indigo-400 to-indigo-700" },
  { t: `rotateY(90deg) translateZ(${tz}px)`, c: "from-fuchsia-400 to-fuchsia-700" },
  { t: `rotateX(90deg) translateZ(${tz}px)`, c: "from-sky-400 to-sky-700" },
];

const Rotating3DCube = () => (
  <Frame className="bg-slate-950">
    <div style={{ perspective: 400 }}>
      <div className="relative h-16 w-16" style={{ transformStyle: "preserve-3d", transform: "rotateX(-22deg) rotateY(-32deg)" }}>
        {cubeFaces(32).map((f, i) => (
          <div key={i} className={`absolute inset-0 bg-gradient-to-br ${f.c} ring-1 ring-white/20`} style={{ transform: f.t }} />
        ))}
      </div>
    </div>
  </Frame>
);

const FloatingGeometry = () => (
  <Frame className="bg-slate-950">
    <div className="relative h-full w-full">
      <div className="absolute left-[16%] top-[24%] h-7 w-7 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600" />
      <div className="absolute left-[60%] top-[18%] h-9 w-9 rounded-xl bg-gradient-to-br from-fuchsia-400 to-fuchsia-600" />
      <div className="absolute left-[68%] top-[58%] h-6 w-6 rounded-full border-[3px] border-cyan-400/80" />
      <div className="absolute left-[24%] top-[60%] h-7 w-7 rotate-45 rounded bg-gradient-to-br from-violet-400 to-violet-600" />
      <div className="absolute left-[42%] top-[42%] h-11 w-11 rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 opacity-80" />
    </div>
  </Frame>
);

const AnimatedGradientShader = () => (
  <Frame className="bg-slate-950">
    <div className="absolute -left-6 top-2 h-24 w-24 rounded-full bg-indigo-500 blur-2xl" />
    <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-fuchsia-500 blur-2xl" />
    <div className="absolute bottom-0 left-1/3 h-24 w-24 rounded-full bg-cyan-400 blur-2xl" />
    <div className="absolute -right-4 bottom-2 h-20 w-20 rounded-full bg-violet-600 blur-2xl" />
  </Frame>
);

const PlasmaNoiseShader = () => (
  <Frame
    style={{
      background:
        "radial-gradient(circle at 25% 30%, #6d28d9, transparent 45%), radial-gradient(circle at 75% 65%, #db2777, transparent 45%), radial-gradient(circle at 60% 15%, #0891b2, transparent 40%), #0f172a",
    }}
  />
);

const OrbitProductViewer = () => (
  <Frame className="bg-gradient-to-b from-slate-100 to-slate-300">
    <div style={{ perspective: 400 }}>
      <div className="relative h-14 w-14" style={{ transformStyle: "preserve-3d", transform: "rotateX(-16deg) rotateY(-30deg)" }}>
        {[`rotateY(0deg) translateZ(28px)`, `rotateY(90deg) translateZ(28px)`, `rotateX(90deg) translateZ(28px)`].map((t, i) => (
          <div key={i} className="absolute inset-0 rounded bg-gradient-to-br from-slate-700 to-slate-900 ring-1 ring-white/10" style={{ transform: t }} />
        ))}
      </div>
      <div className="mx-auto mt-4 h-2.5 w-16 rounded-[50%] bg-black/25 blur-[3px]" />
    </div>
  </Frame>
);

const DottedGlobe = () => (
  <Frame className="bg-slate-950">
    <div
      className="h-24 w-24 rounded-full"
      style={{
        backgroundImage: "radial-gradient(#38bdf8 1px, transparent 1.4px)",
        backgroundSize: "7px 7px",
        boxShadow: "0 0 28px rgba(56,189,248,0.4), inset -10px -10px 24px rgba(2,6,23,0.8)",
      }}
    />
  </Frame>
);

const ConstellationParticles = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g stroke="#818cf8" strokeOpacity="0.5" strokeWidth="0.6">
        <line x1="20" y1="30" x2="48" y2="22" />
        <line x1="48" y1="22" x2="72" y2="40" />
        <line x1="72" y1="40" x2="60" y2="70" />
        <line x1="60" y1="70" x2="28" y2="64" />
        <line x1="28" y1="64" x2="20" y2="30" />
        <line x1="48" y1="22" x2="60" y2="70" />
      </g>
      <g fill="#a5b4fc">
        {[[20, 30], [48, 22], [72, 40], [60, 70], [28, 64]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.4" />
        ))}
      </g>
    </svg>
  </Frame>
);

const StarfieldWarp = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g stroke="#e2e8f0" strokeLinecap="round">
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (i / 12) * Math.PI * 2;
          const x1 = rnd(50 + Math.cos(a) * 14);
          const y1 = rnd(50 + Math.sin(a) * 14);
          const x2 = rnd(50 + Math.cos(a) * 44);
          const y2 = rnd(50 + Math.sin(a) * 44);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={1 + (i % 3) * 0.4} strokeOpacity={0.8} />;
        })}
      </g>
    </svg>
  </Frame>
);

const RgbShiftHover = () => (
  <Frame className="bg-black">
    <div className="relative grid h-full w-full place-items-center">
      <span className="absolute text-xl font-extrabold text-cyan-400" style={{ mixBlendMode: "screen", transform: "translateX(4px)" }}>AURORA</span>
      <span className="absolute text-xl font-extrabold text-rose-500" style={{ mixBlendMode: "screen", transform: "translateX(-4px)" }}>AURORA</span>
      <span className="absolute text-xl font-extrabold text-white" style={{ mixBlendMode: "screen" }}>AURORA</span>
    </div>
  </Frame>
);

const ScrollZoomTunnel = () => (
  <Frame className="bg-slate-950">
    {[44, 64, 88, 112].map((d, i) => (
      <div
        key={i}
        className="absolute rounded-full border-2 border-cyan-400"
        style={{ width: d, height: d, opacity: 0.3 + i * 0.2, boxShadow: "0 0 12px rgba(34,211,238,0.4)" }}
      />
    ))}
  </Frame>
);

const HolographicFoilCard = () => (
  <Frame className="bg-slate-950">
    <div className="relative h-20 w-32 overflow-hidden rounded-lg bg-slate-900 ring-1 ring-white/10">
      <div
        className="absolute inset-0 opacity-60"
        style={{ background: "conic-gradient(from 0deg, #f0f, #0ff, #ff0, #f0f, #0ff)", mixBlendMode: "color-dodge" }}
      />
      <div className="absolute left-2 top-2 h-4 w-6 rounded bg-gradient-to-br from-amber-300 to-yellow-500" />
      <Star className="absolute right-2 top-2 h-3.5 w-3.5 text-white/80" />
      <div className="absolute bottom-2 left-2 h-1.5 w-20 rounded bg-white/40" />
    </div>
  </Frame>
);

/* ---------- 3D & WebGL — batch 2 ---------- */

const WireframeTerrain = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 70" className="h-full w-full">
      <g stroke="#e879f9" strokeWidth="0.5" fill="none" strokeOpacity="0.7">
        {[26, 32, 40, 50, 62].map((y, r) => (
          <path key={r} d={`M0 ${y} Q25 ${y - 4 - r} 50 ${y} T100 ${y}`} strokeOpacity={0.25 + r * 0.13} />
        ))}
        {Array.from({ length: 9 }).map((_, i) => {
          const x = 6 + i * 11;
          return <line key={i} x1={x} y1="26" x2={50 + (x - 50) * 2.2} y2="64" stroke="#6366f1" strokeOpacity="0.3" />;
        })}
      </g>
    </svg>
  </Frame>
);

const MorphingBlob = () => (
  <Frame className="bg-slate-950">
    <div
      className="h-24 w-24 bg-gradient-to-br from-violet-400 via-fuchsia-500 to-indigo-500"
      style={{ borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%", boxShadow: "0 10px 36px rgba(139,92,246,0.5)" }}
    />
  </Frame>
);

const FresnelGlow = () => (
  <Frame className="bg-slate-950">
    <div
      className="h-24 w-24 rounded-full"
      style={{ background: "radial-gradient(circle at 50% 50%, #0b1220 52%, #22d3ee 100%)", boxShadow: "0 0 40px rgba(34,211,238,0.7), inset 0 0 26px rgba(34,211,238,0.4)" }}
    />
  </Frame>
);

const VoronoiCells = () => (
  <Frame
    style={{
      background:
        "radial-gradient(circle at 20% 25%, #6366f1 0 14%, transparent 15%), radial-gradient(circle at 62% 18%, #d946ef 0 14%, transparent 15%), radial-gradient(circle at 80% 60%, #22d3ee 0 16%, transparent 17%), radial-gradient(circle at 30% 72%, #8b5cf6 0 15%, transparent 16%), radial-gradient(circle at 50% 45%, #38bdf8 0 13%, transparent 14%), #0f172a",
    }}
  />
);

const ExplodedView = () => (
  <Frame className="bg-gradient-to-b from-slate-100 to-slate-300">
    <div style={{ perspective: 400 }}>
      <div className="relative h-16 w-16" style={{ transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-8deg)" }}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute inset-0 rounded-md ring-1 ring-white/40"
            style={{ background: `linear-gradient(135deg, hsl(${220 + i * 22} 65% ${62 - i * 6}%), hsl(${250 + i * 18} 60% ${46 - i * 5}%))`, transform: `translateZ(${i * 12}px)` }}
          />
        ))}
      </div>
    </div>
  </Frame>
);

const GlobeArcs = () => (
  <Frame className="bg-slate-950">
    <div className="relative grid h-24 w-24 place-items-center">
      <div
        className="absolute inset-0 rounded-full"
        style={{ backgroundImage: "radial-gradient(#0ea5e9 1px, transparent 1.4px)", backgroundSize: "7px 7px", boxShadow: "0 0 24px rgba(56,189,248,0.4), inset -8px -8px 20px rgba(2,6,23,0.8)" }}
      />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <path d="M18 60 Q50 4 82 50" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.7" />
        <path d="M26 74 Q60 30 80 70" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeOpacity="0.5" />
        <circle cx="82" cy="50" r="2.6" fill="#fde047" />
      </svg>
    </div>
  </Frame>
);

const ParticleWave = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 70" className="h-full w-full">
      <g fill="#67e8f9">
        {Array.from({ length: 7 }).map((_, r) =>
          Array.from({ length: 11 }).map((_, c) => {
            const scale = 1 - (r / 7) * 0.5;
            const hgt = Math.sin(c * 0.6) + Math.cos(r * 0.7);
            const x = rnd(50 + (c - 5) * 8 * scale);
            const y = rnd(18 + r * 7 * scale - hgt * 3);
            return <circle key={`${r}-${c}`} cx={x} cy={y} r={rnd(1 * scale + (hgt + 2) * 0.3)} fillOpacity={rnd(0.3 + scale * 0.5)} />;
          }),
        )}
      </g>
    </svg>
  </Frame>
);

const CursorRepel = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g fill="#6366f1">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => {
            const hx = 14 + c * 14, hy = 14 + r * 14;
            const dx = hx - 50, dy = hy - 50, dist = Math.hypot(dx, dy) || 1;
            const push = dist < 34 ? (1 - dist / 34) * 16 : 0;
            const x = rnd(hx + (dx / dist) * push), y = rnd(hy + (dy / dist) * push);
            return <circle key={`${r}-${c}`} cx={x} cy={y} r="2" fill={push > 4 ? "#22d3ee" : "#6366f1"} />;
          }),
        )}
      </g>
    </svg>
  </Frame>
);

const RippleHover = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g fill="#67e8f9">
        {Array.from({ length: 7 }).map((_, r) =>
          Array.from({ length: 7 }).map((_, c) => {
            const hx = 11 + c * 13, hy = 11 + r * 13;
            const dx = hx - 50, dy = hy - 50, d = Math.hypot(dx, dy) || 1;
            const edge = d - 26;
            const push = Math.abs(edge) < 18 ? Math.sin(edge * 0.2) * 6 : 0;
            const x = rnd(hx + (dx / d) * push), y = rnd(hy + (dy / d) * push);
            return <circle key={`${r}-${c}`} cx={x} cy={y} r="1.7" fillOpacity={rnd(0.4 + Math.min(0.5, Math.abs(push) * 0.08))} />;
          }),
        )}
      </g>
    </svg>
  </Frame>
);

const ParallaxDepth = () => (
  <Frame className="bg-slate-950">
    <div className="absolute left-[12%] top-[18%] h-20 w-20 rounded-full bg-indigo-700/50 blur-xl" />
    <div className="absolute right-[16%] top-[16%] h-14 w-14 rounded-lg bg-fuchsia-600/60 blur-[3px]" />
    <div className="absolute left-[24%] bottom-[20%] h-10 w-10 rounded-full bg-cyan-400/80" />
    <div className="absolute right-[26%] bottom-[24%] h-8 w-8 rotate-45 rounded bg-white shadow-lg" />
  </Frame>
);

const GlassDepth = () => (
  <Frame className="bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-cyan-500">
    <div className="relative h-20 w-28 rounded-xl bg-white/10 ring-1 ring-white/30 backdrop-blur-md">
      <div className="absolute left-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-md bg-white/20 ring-1 ring-white/40">
        <Star className="h-3.5 w-3.5 text-white" />
      </div>
      <div className="absolute bottom-2.5 left-2.5">
        <div className="h-3 w-12 rounded bg-white/80" />
        <div className="mt-1 h-1.5 w-16 rounded bg-white/40" />
      </div>
    </div>
  </Frame>
);

/* ---------- 3D & WebGL — batch 3 ---------- */

const InstancedSphere = () => (
  <Frame className="bg-slate-950">
    <div
      className="h-24 w-24 rounded-full"
      style={{
        backgroundImage: "radial-gradient(#a5b4fc 1px, transparent 1.4px)",
        backgroundSize: "6px 6px",
        boxShadow: "0 0 30px rgba(99,102,241,0.5), inset -12px -12px 26px rgba(2,6,23,0.85)",
      }}
    />
  </Frame>
);

const Floating3DText = () => (
  <Frame className="bg-slate-950">
    <span
      className="text-4xl font-extrabold text-indigo-200"
      style={{ textShadow: "1px 1px 0 #4338ca, 2px 2px 0 #3730a3, 3px 3px 0 #312e81, 4px 4px 0 #28225f, 5px 5px 0 #1e1b4b, 6px 6px 8px rgba(0,0,0,0.5)" }}
    >
      3D
    </span>
  </Frame>
);

const RaymarchedSphere = () => (
  <Frame className="bg-slate-950">
    <div
      className="h-24 w-24 rounded-full"
      style={{ background: "radial-gradient(circle at 35% 30%, #a5f3fc, #0ea5e9 45%, #0c2a4d 100%)", boxShadow: "0 16px 44px rgba(56,189,248,0.4)" }}
    />
  </Frame>
);

const WaterCaustics = () => (
  <Frame
    style={{
      background:
        "repeating-linear-gradient(38deg, transparent 0 7px, rgba(103,232,249,0.45) 8px 9px), repeating-linear-gradient(-42deg, transparent 0 8px, rgba(56,189,248,0.4) 9px 10px), #06283d",
    }}
  />
);

const MaterialSwatch = () => (
  <Frame className="bg-gradient-to-b from-slate-100 to-slate-300">
    <div className="flex flex-col items-center gap-3">
      <div style={{ perspective: 400 }}>
        <div className="relative h-12 w-12" style={{ transformStyle: "preserve-3d", transform: "rotateX(-16deg) rotateY(-28deg)" }}>
          {[`rotateY(0deg) translateZ(24px)`, `rotateY(90deg) translateZ(24px)`, `rotateX(90deg) translateZ(24px)`].map((t, i) => (
            <div key={i} className="absolute inset-0 rounded ring-1 ring-black/10" style={{ transform: t, background: "#6366f1" }} />
          ))}
        </div>
      </div>
      <div className="flex gap-1.5">
        {["#6366f1", "#10b981", "#f43f5e", "#f59e0b"].map((c) => (
          <div key={c} className="h-3 w-3 rounded-full ring-1 ring-white" style={{ background: c }} />
        ))}
      </div>
    </div>
  </Frame>
);

const GridGlobeWireframe = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-24 w-24">
      <g fill="none" stroke="#22d3ee" strokeWidth="1" strokeOpacity="0.55">
        <circle cx="50" cy="50" r="34" />
        <ellipse cx="50" cy="50" rx="34" ry="12" />
        <ellipse cx="50" cy="50" rx="34" ry="24" />
        <ellipse cx="50" cy="50" rx="12" ry="34" />
        <ellipse cx="50" cy="50" rx="24" ry="34" />
      </g>
    </svg>
  </Frame>
);

const ParticleVortex = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g>
        {Array.from({ length: 60 }).map((_, i) => {
          const r = 4 + i * 0.7;
          const a = i * 0.5;
          const x = rnd(50 + Math.cos(a) * r);
          const y = rnd(50 + Math.sin(a) * r * 0.5);
          return <circle key={i} cx={x} cy={y} r="1.5" fill={`hsl(${rnd(270 - (r / 46) * 200)} 85% 68%)`} fillOpacity={rnd(1 - r / 50)} />;
        })}
      </g>
    </svg>
  </Frame>
);

const ConfettiBurst = () => (
  <Frame className="bg-slate-950">
    {[
      ["#6366f1", "30%", "30%", "20deg"], ["#f43f5e", "60%", "25%", "-30deg"],
      ["#10b981", "70%", "55%", "45deg"], ["#f59e0b", "25%", "60%", "-15deg"],
      ["#0ea5e9", "50%", "45%", "60deg"], ["#d946ef", "45%", "68%", "-50deg"],
      ["#6366f1", "38%", "20%", "10deg"], ["#10b981", "66%", "70%", "25deg"],
    ].map(([c, l, t, r], i) => (
      <div key={i} className="absolute h-2.5 w-1.5 rounded-[1px]" style={{ left: l, top: t, background: c, transform: `rotate(${r})` }} />
    ))}
  </Frame>
);

const MagnifyLens = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g fill="#334155">
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => <circle key={`${r}-${c}`} cx={12 + c * 15} cy={12 + r * 15} r="2" />),
        )}
      </g>
      <clipPath id="lens"><circle cx="58" cy="56" r="22" /></clipPath>
      <g clipPath="url(#lens)">
        <rect x="36" y="34" width="44" height="44" fill="#0b1220" />
        <g fill="#22d3ee">
          {Array.from({ length: 6 }).map((_, r) =>
            Array.from({ length: 6 }).map((_, c) => <circle key={`z-${r}-${c}`} cx={58 + (12 + c * 15 - 58) * 1.9} cy={56 + (12 + r * 15 - 56) * 1.9} r="3.4" />),
          )}
        </g>
      </g>
      <circle cx="58" cy="56" r="22" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2" />
    </svg>
  </Frame>
);

const Coverflow3DGallery = () => (
  <Frame className="bg-slate-950" style={{ perspective: "400px" }}>
    <div className="relative h-20 w-16" style={{ transformStyle: "preserve-3d" }}>
      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg" style={{ transform: "translateX(-26px) translateZ(-30px) rotateY(45deg)" }} />
      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg" style={{ transform: "translateX(26px) translateZ(-30px) rotateY(-45deg)" }} />
      <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 shadow-xl ring-1 ring-white/20" />
    </div>
  </Frame>
);

const SpotlightTilt = () => (
  <Frame className="bg-slate-950">
    <div className="relative h-24 w-32 overflow-hidden rounded-xl bg-slate-900 ring-1 ring-indigo-400/50" style={{ boxShadow: "0 0 24px rgba(99,102,241,0.4)" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 32% 30%, rgba(99,102,241,0.45), transparent 50%)" }} />
      <Star className="absolute left-3 top-3 h-4 w-4 text-indigo-400" />
      <div className="absolute bottom-3 left-3 h-2 w-16 rounded bg-white/70" />
    </div>
  </Frame>
);

/* ---------- 3D & WebGL — categories batch ---------- */

const PbrSpheres = () => (
  <Frame className="bg-slate-950">
    <div className="grid grid-cols-3 gap-2">
      {Array.from({ length: 9 }).map((_, i) => {
        const col = i % 3, row = Math.floor(i / 3), rough = row / 2, metal = col / 2;
        const baseL = 70 - metal * 44;
        return (
          <div
            key={i}
            className="h-8 w-8 rounded-full"
            style={{
              background: `radial-gradient(circle at 34% 30%, hsl(230 30% ${88 - rough * 34}%), hsl(230 42% ${baseL}%) ${20 + rough * 44}%, hsl(230 46% ${baseL * 0.5}%) 100%)`,
              boxShadow: "inset -2px -2px 4px rgba(0,0,0,0.4)",
            }}
          />
        );
      })}
    </div>
  </Frame>
);

const GlassRefraction = () => (
  <Frame className="bg-slate-900">
    <div className="absolute left-2 top-3 h-12 w-12 rounded-full bg-fuchsia-500 blur-xl" />
    <div className="absolute right-3 top-2 h-12 w-12 rounded-full bg-cyan-400 blur-xl" />
    <div className="absolute bottom-3 left-1/3 h-10 w-10 rounded-full bg-amber-400 blur-xl" />
    <div className="relative h-20 w-20 rounded-full bg-white/10 ring-1 ring-white/40 backdrop-blur-md">
      <div className="absolute left-3 top-2.5 h-5 w-8 rounded-full bg-white/40 blur-sm" />
    </div>
  </Frame>
);

const ThreePointLight = () => (
  <Frame className="bg-slate-950">
    <div className="relative grid h-24 w-24 place-items-center">
      <div className="h-16 w-16 rounded-full" style={{ background: "radial-gradient(circle at 32% 28%, #fff, #6366f1 38%, #1e1b4b 80%, #0b1020 100%)" }} />
      <div className="absolute left-1 top-3 h-2.5 w-2.5 rounded-full bg-yellow-300" style={{ boxShadow: "0 0 8px #fde047" }} />
      <div className="absolute right-1 top-7 h-2.5 w-2.5 rounded-full bg-blue-400" style={{ boxShadow: "0 0 8px #60a5fa" }} />
      <div className="absolute bottom-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-fuchsia-300" style={{ boxShadow: "0 0 8px #f0abfc" }} />
    </div>
  </Frame>
);

const ToonOutline = () => (
  <Frame className="bg-slate-950">
    <div
      className="h-24 w-24 rounded-full"
      style={{ background: "radial-gradient(circle at 35% 30%, #c7d2fe 0 30%, #818cf8 30% 55%, #4f46e5 55% 78%, #312e81 78% 100%)", border: "3px solid #0b1020", boxShadow: "0 0 0 1.5px #0b1020" }}
    />
  </Frame>
);

const BloomGlow = () => (
  <Frame className="bg-black">
    <div className="absolute left-[26%] top-[34%] h-8 w-8 rounded-full bg-cyan-400" style={{ boxShadow: "0 0 20px 6px #22d3ee, 0 0 44px 16px #22d3ee" }} />
    <div className="absolute right-[24%] top-[28%] h-8 w-8 rounded-full bg-fuchsia-300" style={{ boxShadow: "0 0 20px 6px #f0abfc, 0 0 44px 16px #f0abfc" }} />
    <div className="absolute bottom-[24%] left-[44%] h-8 w-8 rounded-full bg-lime-400" style={{ boxShadow: "0 0 20px 6px #a3e635, 0 0 44px 16px #a3e635" }} />
  </Frame>
);

const DepthOfField = () => (
  <Frame className="bg-slate-900">
    <div className="flex flex-col gap-1.5">
      {[0, 1, 2, 3, 4, 5, 6].map((r) => (
        <div key={r} className="flex gap-1.5" style={{ filter: `blur(${Math.abs(r - 3) * 1.4}px)`, opacity: 1 - Math.abs(r - 3) * 0.08 }}>
          {Array.from({ length: 8 }).map((_, c) => (
            <div key={c} className="h-3 w-3 rounded-sm" style={{ background: `hsl(${200 + c * 12} 70% 60%)` }} />
          ))}
        </div>
      ))}
    </div>
  </Frame>
);

const ChromaticAberration = () => (
  <Frame className="bg-black">
    <div className="relative grid h-full w-full place-items-center">
      <span className="absolute text-2xl font-extrabold text-cyan-400" style={{ mixBlendMode: "screen", transform: "translateX(4px)" }}>RGB</span>
      <span className="absolute text-2xl font-extrabold text-rose-500" style={{ mixBlendMode: "screen", transform: "translateX(-4px)" }}>RGB</span>
      <span className="absolute text-2xl font-extrabold text-white" style={{ mixBlendMode: "screen" }}>RGB</span>
    </div>
  </Frame>
);

const Pixelation = () => (
  <Frame className="bg-slate-950">
    <div className="grid h-24 w-24 grid-cols-6 overflow-hidden rounded">
      {Array.from({ length: 36 }).map((_, i) => {
        const x = i % 6, y = Math.floor(i / 6);
        return <div key={i} style={{ background: `hsl(${(x * 30 + y * 30) % 360} 70% 55%)` }} />;
      })}
    </div>
  </Frame>
);

const ClothFlag = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g stroke="#818cf8" strokeWidth="0.7" fill="none" strokeOpacity="0.6">
        {[20, 34, 48, 62, 76].map((y0, ri) => (
          <path key={ri} d={`M16 ${y0} ${[0, 1, 2, 3, 4, 5].map((c) => `L${16 + c * 14} ${rnd(y0 + Math.sin(c * 0.9 + ri * 0.5) * 5)}`).join(" ")}`} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((c) => (
          <path key={`v${c}`} d={`M${16 + c * 14} 20 ${[0, 1, 2, 3, 4].map((r) => `L${rnd(16 + c * 14 + Math.sin((r + 1) * 0.9 + c * 0.5) * 5)} ${20 + (r + 1) * 14}`).join(" ")}`} />
        ))}
      </g>
    </svg>
  </Frame>
);

const SmokeFluid = () => (
  <Frame className="bg-slate-950">
    <div className="absolute bottom-2 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full bg-cyan-500/60 blur-xl" />
    <div className="absolute bottom-8 left-[42%] h-10 w-10 rounded-full bg-sky-400/50 blur-xl" />
    <div className="absolute bottom-[3.5rem] left-[52%] h-9 w-9 rounded-full bg-indigo-400/40 blur-xl" />
    <div className="absolute bottom-[4.75rem] left-[46%] h-8 w-8 rounded-full bg-cyan-300/30 blur-lg" />
  </Frame>
);

const GpgpuFlow = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g fill="none" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.75">
        <path d="M10 30 Q40 20 60 40 T95 45" stroke="#22d3ee" />
        <path d="M8 55 Q35 65 55 55 T92 62" stroke="#818cf8" />
        <path d="M12 78 Q40 70 62 80 T96 78" stroke="#f0abfc" />
        <path d="M6 42 Q30 35 52 48 T90 38" stroke="#a3e635" />
      </g>
    </svg>
  </Frame>
);

const RigidBody = () => (
  <Frame className="bg-slate-950">
    <div className="flex flex-col items-center">
      <div className="h-5 w-12 rounded bg-fuchsia-500 ring-1 ring-white/20" style={{ transform: "translateX(3px)" }} />
      <div className="h-5 w-12 rounded bg-cyan-500 ring-1 ring-white/20" style={{ transform: "translateX(-2px)" }} />
      <div className="h-5 w-12 rounded bg-indigo-500 ring-1 ring-white/20" />
      <div className="mt-0.5 h-1.5 w-20 rounded bg-slate-700" />
    </div>
  </Frame>
);

const BarChart = () => (
  <Frame className="bg-slate-950" style={{ perspective: "300px" }}>
    <div className="flex items-end gap-1.5" style={{ transform: "rotateX(54deg) rotateZ(-4deg)", transformStyle: "preserve-3d" }}>
      {[5, 8, 4, 9, 6, 7, 3, 8].map((v, i) => (
        <div key={i} className="w-3 rounded-t-sm" style={{ height: v * 8, background: `hsl(${220 - v * 12} 75% 60%)` }} />
      ))}
    </div>
  </Frame>
);

const ScatterCloud = () => {
  const pts = [
    { x: 28, y: 40, c: "#22d3ee" }, { x: 34, y: 46, c: "#22d3ee" }, { x: 30, y: 52, c: "#22d3ee" }, { x: 24, y: 44, c: "#22d3ee" }, { x: 38, y: 40, c: "#22d3ee" }, { x: 32, y: 38, c: "#22d3ee" },
    { x: 64, y: 52, c: "#f0abfc" }, { x: 70, y: 46, c: "#f0abfc" }, { x: 68, y: 58, c: "#f0abfc" }, { x: 60, y: 50, c: "#f0abfc" }, { x: 74, y: 54, c: "#f0abfc" },
    { x: 48, y: 30, c: "#a3e635" }, { x: 54, y: 26, c: "#a3e635" }, { x: 50, y: 36, c: "#a3e635" }, { x: 44, y: 30, c: "#a3e635" }, { x: 52, y: 22, c: "#a3e635" },
  ];
  return (
    <Frame className="bg-slate-950">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="2.2" fill={p.c} fillOpacity="0.85" />
        ))}
      </svg>
    </Frame>
  );
};

const NetworkGraph = () => {
  const nodes = [
    { x: 30, y: 35, c: "#6366f1" }, { x: 55, y: 25, c: "#22d3ee" }, { x: 72, y: 45, c: "#f0abfc" },
    { x: 60, y: 68, c: "#6366f1" }, { x: 38, y: 62, c: "#22d3ee" }, { x: 48, y: 48, c: "#f0abfc" },
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [5, 0], [5, 1], [5, 3]];
  return (
    <Frame className="bg-slate-950">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <g stroke="#94a3b8" strokeOpacity="0.35" strokeWidth="0.8">
          {edges.map(([a, b], i) => (
            <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} />
          ))}
        </g>
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r="3.5" fill={n.c} />
        ))}
      </svg>
    </Frame>
  );
};

const TerrainHeightmap = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 70" className="h-full w-full">
      {Array.from({ length: 9 }).map((_, r) =>
        Array.from({ length: 13 }).map((_, c) => {
          const scale = 0.4 + (r / 9) * 1.1;
          const hgt = Math.sin(c * 0.5) * Math.cos(r * 0.6);
          const v = (hgt + 1) / 2;
          return (
            <rect
              key={`${r}-${c}`}
              x={rnd(50 + (c - 6) * 7 * scale)}
              y={rnd(14 + r * 5 * scale - hgt * 4)}
              width={rnd(3 * scale)}
              height={rnd(3 * scale)}
              fill={`hsl(${rnd(220 - v * 200)} 75% ${rnd(35 + v * 35)}%)`}
              fillOpacity={rnd(0.5 + (r / 9) * 0.5)}
            />
          );
        }),
      )}
    </svg>
  </Frame>
);

/* ---------- 3D & WebGL — categories batch 2 ---------- */

const Mandelbrot = () => (
  <Frame style={{ background: "radial-gradient(circle at 60% 50%, #f59e0b, #d946ef 30%, #6366f1 55%, #0f172a 80%)" }}>
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g fill="#0b1020">
        <circle cx="54" cy="50" r="20" />
        <circle cx="30" cy="50" r="11" />
        <circle cx="20" cy="50" r="5" />
        <circle cx="62" cy="33" r="5" />
        <circle cx="62" cy="67" r="5" />
      </g>
    </svg>
  </Frame>
);

const GameOfLife = () => {
  const on = new Set(["1,1", "2,1", "3,1", "5,5", "5,6", "6,5", "6,6", "8,2", "7,3", "8,3", "9,2", "2,7", "3,7", "3,8"]);
  return (
    <Frame className="bg-slate-950">
      <div className="grid grid-cols-10 gap-0.5">
        {Array.from({ length: 100 }).map((_, i) => {
          const x = i % 10, y = Math.floor(i / 10);
          return <div key={i} className="h-2.5 w-2.5 rounded-[1px]" style={{ background: on.has(`${x},${y}`) ? "#34d399" : "#0b1020" }} />;
        })}
      </div>
    </Frame>
  );
};

const LsystemTree = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full" stroke="#a3e635" strokeWidth="1.4" fill="none" strokeLinecap="round">
      <path d="M50 95 L50 65" />
      <path d="M50 65 L38 48 M50 65 L62 48" />
      <path d="M38 48 L30 35 M38 48 L44 34 M62 48 L56 34 M62 48 L70 35" />
      <path d="M30 35 L26 26 M30 35 L34 25 M70 35 L66 25 M70 35 L74 26 M44 34 L42 24 M56 34 L58 24" />
    </svg>
  </Frame>
);

const AudioBars = () => (
  <Frame className="bg-slate-950">
    <div className="flex h-20 items-end gap-1">
      {[6, 11, 8, 15, 10, 14, 7, 16, 9, 12, 18, 8, 13, 6].map((v, i) => (
        <div key={i} className="w-2 rounded-t" style={{ height: v * 4, background: `hsl(${(i / 14) * 300} 80% 60%)` }} />
      ))}
    </div>
  </Frame>
);

const TorusKnotThumb = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-20 w-20">
      <path d="M50 18 C72 22 80 50 60 60 C40 70 30 45 50 38 C70 31 64 66 44 64 C24 62 28 30 50 18 Z" fill="none" stroke="#818cf8" strokeWidth="5" strokeLinecap="round" />
    </svg>
  </Frame>
);

const VoxelTerrainThumb = () => {
  const cubes = [
    { x: 35, y: 42, t: "#22c55e", l: "#16a34a", r: "#15803d" },
    { x: 55, y: 52, t: "#3b82f6", l: "#2563eb", r: "#1d4ed8" },
    { x: 45, y: 60, t: "#a8a29e", l: "#78716c", r: "#57534e" },
    { x: 65, y: 42, t: "#22c55e", l: "#16a34a", r: "#15803d" },
  ];
  return (
    <Frame className="bg-slate-950">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        {cubes.map((c, i) => (
          <g key={i}>
            <polygon points={`${c.x},${c.y - 8} ${c.x + 12},${c.y} ${c.x},${c.y + 8} ${c.x - 12},${c.y}`} fill={c.t} />
            <polygon points={`${c.x - 12},${c.y} ${c.x},${c.y + 8} ${c.x},${c.y + 20} ${c.x - 12},${c.y + 12}`} fill={c.l} />
            <polygon points={`${c.x + 12},${c.y} ${c.x},${c.y + 8} ${c.x},${c.y + 20} ${c.x + 12},${c.y + 12}`} fill={c.r} />
          </g>
        ))}
      </svg>
    </Frame>
  );
};

const NoisePlane = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 70" className="h-full w-full">
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 12 }).map((_, c) => {
          const scale = 0.4 + (r / 8) * 1.1;
          const hgt = Math.sin(c * 0.5) * Math.cos(r * 0.6);
          const v = (hgt + 1) / 2;
          return (
            <rect
              key={`${r}-${c}`}
              x={rnd(50 + (c - 5.5) * 7 * scale)}
              y={rnd(12 + r * 6 * scale - hgt * 4)}
              width={rnd(6 * scale)}
              height={rnd(5 * scale)}
              fill={`hsl(${rnd(250 - v * 200)} 70% ${rnd(35 + v * 35)}%)`}
              fillOpacity={rnd(0.6 + (r / 8) * 0.4)}
            />
          );
        }),
      )}
    </svg>
  </Frame>
);

const LatheVaseThumb = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full" fill="none">
      {[[26, 9], [33, 13], [42, 17], [52, 18], [62, 15], [72, 11], [80, 9]].map(([cy, rx], i) => (
        <ellipse key={i} cx="50" cy={cy} rx={rx} ry={rx * 0.28} stroke={`hsl(28 60% ${40 + i * 4}%)`} strokeWidth="2.4" />
      ))}
    </svg>
  </Frame>
);

const StereoVr = () => (
  <Frame className="bg-slate-950">
    <div className="flex gap-1.5 rounded-xl bg-black/60 p-1.5 ring-1 ring-white/10">
      {[0, 1].map((i) => (
        <div key={i} className="grid h-16 w-16 place-items-center overflow-hidden rounded-[40%] bg-gradient-to-b from-indigo-950 to-black ring-1 ring-white/10">
          <div className="h-7 w-7 rotate-12 rounded bg-gradient-to-br from-cyan-400 to-indigo-600" />
        </div>
      ))}
    </div>
  </Frame>
);

const SpatialPanel = () => (
  <Frame className="bg-gradient-to-br from-slate-800 via-indigo-900 to-slate-900" style={{ perspective: "300px" }}>
    <div className="flex flex-col items-center">
      <div className="w-28 rounded-xl bg-white/10 p-2.5 ring-1 ring-white/30 backdrop-blur-md" style={{ transform: "rotateY(-12deg) rotateX(-4deg)" }}>
        <div className="flex items-center gap-1.5">
          <div className="h-5 w-5 rounded-md bg-white/25" />
          <div className="h-1.5 w-12 rounded bg-white/50" />
        </div>
        <div className="mt-2 h-1 w-full rounded bg-white/20"><div className="h-full w-2/3 rounded bg-white" /></div>
      </div>
      <div className="mt-3 h-2 w-20 rounded-[50%] bg-black/40 blur-md" />
    </div>
  </Frame>
);

const Panorama = () => (
  <Frame style={{ background: "linear-gradient(#1e3a8a, #7dd3fc 56%, #0f766e 56%)" }}>
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <circle cx="32" cy="34" r="8" fill="rgba(255,240,180,0.9)" />
      <polygon points="0,56 18,30 36,56" fill="#0e7490" />
      <polygon points="28,56 50,26 72,56" fill="#155e75" />
      <polygon points="64,56 84,32 100,56" fill="#0e7490" />
    </svg>
  </Frame>
);

const Portal = () => (
  <Frame className="bg-slate-950">
    <div className="relative h-24 w-20 overflow-hidden rounded-xl ring-1 ring-white/15" style={{ boxShadow: "inset 0 0 26px rgba(0,0,0,0.7)" }}>
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 to-slate-900" />
      <div className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-fuchsia-500/80" />
      <div className="absolute bottom-3 left-2 h-5 w-5 rounded-full bg-cyan-400/80" />
      <div className="absolute right-2 top-3 h-4 w-4 rounded bg-amber-400" />
    </div>
  </Frame>
);

/* ---------- 3D & WebGL — subcategory fill batch ---------- */

const EnvReflect = () => (
  <Frame className="bg-slate-950">
    <div className="relative h-24 w-24 overflow-hidden rounded-full" style={{ background: "linear-gradient(180deg,#bae6fd,#38bdf8 30%,#0c4a6e 50%,#1e293b 52%,#475569 70%,#0f172a)", boxShadow: "inset -6px -8px 16px rgba(0,0,0,0.6), inset 5px 5px 12px rgba(255,255,255,0.35)" }}>
      <div className="absolute left-5 top-4 h-5 w-8 rounded-full bg-white/60 blur-sm" />
    </div>
  </Frame>
);

const ColorGrade = () => (
  <Frame>
    <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-indigo-400 to-slate-700" />
    <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r-2 border-white/80">
      <div className="h-full w-[200%]" style={{ filter: "contrast(1.15) saturate(1.35) sepia(0.25) hue-rotate(-12deg)", backgroundImage: "linear-gradient(135deg,#7dd3fc,#818cf8,#334155)" }} />
    </div>
  </Frame>
);

const Halftone = () => (
  <Frame className="bg-slate-50">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g fill="#0f172a">
        {Array.from({ length: 8 }).map((_, ry) =>
          Array.from({ length: 8 }).map((_, cxi) => {
            const x = 6 + cxi * 12.5, y = 6 + ry * 12.5;
            const b = 0.5 + 0.5 * Math.sin(x * 0.12) * Math.cos(y * 0.12);
            const r = rnd((1 - b) * 6);
            return r > 0.3 ? <circle key={`${ry}-${cxi}`} cx={rnd(x)} cy={rnd(y)} r={r} /> : null;
          }),
        )}
      </g>
    </svg>
  </Frame>
);

const SpringChainThumb = () => (
  <Frame className="bg-slate-950">
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <path d="M50 14 Q66 44 56 72 Q50 84 52 88" fill="none" stroke="#818cf8" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="14" r="4" fill="#a5b4fc" />
      <circle cx="52" cy="88" r="7" fill="#22d3ee" />
    </svg>
  </Frame>
);

const GlobeBars = () => {
  const bars = [
    { x: 50, y: 12, c: "#fde047" }, { x: 24, y: 40, c: "#f59e0b" }, { x: 78, y: 44, c: "#fbbf24" },
    { x: 40, y: 80, c: "#fde047" }, { x: 68, y: 76, c: "#f59e0b" },
  ];
  return (
    <Frame className="bg-slate-950">
      <div className="relative grid h-24 w-24 place-items-center">
        <div className="absolute inset-0 rounded-full" style={{ backgroundImage: "radial-gradient(#0ea5e9 1px, transparent 1.4px)", backgroundSize: "7px 7px", boxShadow: "inset -8px -8px 20px rgba(2,6,23,0.8)" }} />
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          {bars.map((b, i) => {
            const a = Math.atan2(b.y - 50, b.x - 50);
            return (
              <g key={i}>
                <line x1={rnd(50 + Math.cos(a) * 34)} y1={rnd(50 + Math.sin(a) * 34)} x2={rnd(50 + Math.cos(a) * 46)} y2={rnd(50 + Math.sin(a) * 46)} stroke={b.c} strokeWidth="2" />
                <circle cx={rnd(50 + Math.cos(a) * 46)} cy={rnd(50 + Math.sin(a) * 46)} r="2" fill={b.c} />
              </g>
            );
          })}
        </svg>
      </div>
    </Frame>
  );
};

const ReactionDiff = () => (
  <Frame
    style={{
      background:
        "radial-gradient(circle at 30% 30%, #22d3ee 0 6%, transparent 7%), radial-gradient(circle at 55% 40%, #0891b2 0 8%, transparent 9%), radial-gradient(circle at 40% 60%, #22d3ee 0 5%, transparent 6%), radial-gradient(circle at 68% 65%, #0e7490 0 7%, transparent 8%), radial-gradient(circle at 25% 70%, #06b6d4 0 6%, transparent 7%), radial-gradient(circle at 75% 25%, #22d3ee 0 5%, transparent 6%), #042f2e",
    }}
  />
);

const FlowField = () => (
  <Frame className="bg-[#0a0c14]">
    <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7">
      <path d="M5 30 Q30 20 50 35 T95 40" stroke="#22d3ee" />
      <path d="M5 50 Q28 60 52 48 T95 55" stroke="#f0abfc" />
      <path d="M5 70 Q32 62 55 75 T95 70" stroke="#fbbf24" />
      <path d="M5 40 Q26 32 50 44 T95 36" stroke="#22d3ee" strokeOpacity="0.4" />
      <path d="M5 60 Q30 70 54 60 T95 64" stroke="#f0abfc" strokeOpacity="0.4" />
    </svg>
  </Frame>
);

const Julia = () => (
  <Frame style={{ background: "radial-gradient(circle at 50% 50%, #fde047, #f97316 18%, #be185d 38%, #6366f1 60%, #0f172a 85%)" }}>
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <g fill="#0b1020">
        <ellipse cx="50" cy="50" rx="26" ry="9" transform="rotate(35 50 50)" />
        <ellipse cx="50" cy="50" rx="9" ry="26" transform="rotate(35 50 50)" />
      </g>
    </svg>
  </Frame>
);

const Metaballs = () => (
  <Frame className="bg-slate-950">
    <div className="relative h-24 w-24">
      <div className="absolute left-2 top-6 h-12 w-12 rounded-full" style={{ background: "radial-gradient(circle at 40% 40%, #67e8f9, #0ea5e9)", filter: "blur(2px)" }} />
      <div className="absolute left-8 top-3 h-10 w-10 rounded-full" style={{ background: "radial-gradient(circle at 40% 40%, #67e8f9, #0ea5e9)", filter: "blur(2px)" }} />
      <div className="absolute left-10 top-10 h-14 w-14 rounded-full" style={{ background: "radial-gradient(circle at 40% 40%, #67e8f9, #0ea5e9)", filter: "blur(2px)" }} />
    </div>
  </Frame>
);

const Supershape = () => {
  const m = 6, n1 = 0.3, n23 = 1.7;
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const ang = (i / 120) * Math.PI * 2, tt = (m * ang) / 4;
    const p = Math.pow(Math.abs(Math.cos(tt)), n23) + Math.pow(Math.abs(Math.sin(tt)), n23);
    let r = Math.pow(p, -1 / n1);
    if (!isFinite(r)) r = 0;
    r = Math.min(r, 3);
    pts.push(`${rnd(50 + Math.cos(ang) * r * 16)},${rnd(50 + Math.sin(ang) * r * 16)}`);
  }
  return (
    <Frame className="bg-slate-950">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <polygon points={pts.join(" ")} fill="#818cf8" fillOpacity="0.85" stroke="#e0e7ff" strokeWidth="1" />
      </svg>
    </Frame>
  );
};

const HandPinch = () => (
  <Frame className="bg-slate-950">
    <div className="relative h-24 w-24">
      <div className="absolute left-1/2 top-3 h-7 w-7 -translate-x-1/2 rounded-md bg-gradient-to-br from-fuchsia-500 to-indigo-600" />
      <div className="absolute left-[36%] top-[52%] h-4 w-4 rounded-full bg-cyan-400 ring-2 ring-white/40" />
      <div className="absolute left-[54%] top-[52%] h-4 w-4 rounded-full bg-cyan-400 ring-2 ring-white/40" />
      <div className="absolute left-1/2 top-[64%] h-px w-6 -translate-x-1/2 bg-white/30" />
    </div>
  </Frame>
);

const ArPlane = () => (
  <Frame className="bg-gradient-to-b from-slate-700 to-slate-900">
    <div className="absolute bottom-0 left-0 right-0 h-1/2 overflow-hidden" style={{ perspective: "120px" }}>
      <div className="absolute inset-0" style={{ transform: "rotateX(60deg)", transformOrigin: "bottom", backgroundImage: "linear-gradient(rgba(34,211,238,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.4) 1px,transparent 1px)", backgroundSize: "16px 16px" }} />
    </div>
    <div className="relative -mt-2 h-10 w-10 rounded bg-gradient-to-br from-indigo-400 to-fuchsia-600 ring-1 ring-white/20" style={{ transform: "rotate(8deg)" }} />
    <div className="absolute left-1/2 top-[60%] h-7 w-7 -translate-x-1/2 rounded-full border-2 border-emerald-400" />
  </Frame>
);

export const thumbsMore: Record<string, React.ComponentType> = {
  "layered-parallax-cards": LayeredParallax,
  "rotating-3d-cube": Rotating3DCube,
  "floating-geometry": FloatingGeometry,
  "animated-gradient-shader": AnimatedGradientShader,
  "plasma-noise-shader": PlasmaNoiseShader,
  "orbit-product-viewer": OrbitProductViewer,
  "dotted-globe": DottedGlobe,
  "constellation-particles": ConstellationParticles,
  "starfield-warp": StarfieldWarp,
  "rgb-shift-hover": RgbShiftHover,
  "scroll-zoom-tunnel": ScrollZoomTunnel,
  "holographic-foil-card": HolographicFoilCard,
  "wireframe-terrain": WireframeTerrain,
  "morphing-blob": MorphingBlob,
  "fresnel-glow-shader": FresnelGlow,
  "voronoi-cells-shader": VoronoiCells,
  "exploded-view": ExplodedView,
  "globe-arcs": GlobeArcs,
  "particle-wave": ParticleWave,
  "cursor-repel-particles": CursorRepel,
  "ripple-hover": RippleHover,
  "parallax-depth-scene": ParallaxDepth,
  "glass-depth-card": GlassDepth,
  "instanced-particles-sphere": InstancedSphere,
  "floating-3d-text": Floating3DText,
  "raymarched-sphere": RaymarchedSphere,
  "water-caustics-shader": WaterCaustics,
  "material-swatch-viewer": MaterialSwatch,
  "grid-globe-wireframe": GridGlobeWireframe,
  "particle-vortex": ParticleVortex,
  "confetti-burst": ConfettiBurst,
  "magnify-lens": MagnifyLens,
  "coverflow-3d-gallery": Coverflow3DGallery,
  "spotlight-tilt-card": SpotlightTilt,
  "pbr-material-spheres": PbrSpheres,
  "glass-refraction-material": GlassRefraction,
  "three-point-lighting": ThreePointLight,
  "toon-outline-shading": ToonOutline,
  "bloom-glow-pipeline": BloomGlow,
  "depth-of-field-tilt-shift": DepthOfField,
  "chromatic-aberration-post": ChromaticAberration,
  "pixelation-shader": Pixelation,
  "cloth-flag-simulation": ClothFlag,
  "smoke-fluid-sim": SmokeFluid,
  "gpgpu-flow-field": GpgpuFlow,
  "rigid-body-stack": RigidBody,
  "bar-chart-3d": BarChart,
  "scatter-point-cloud-viz": ScatterCloud,
  "network-graph-3d": NetworkGraph,
  "terrain-heightmap-viz": TerrainHeightmap,
  "mandelbrot-fractal": Mandelbrot,
  "game-of-life": GameOfLife,
  "lsystem-tree": LsystemTree,
  "audio-reactive-bars": AudioBars,
  "torus-knot": TorusKnotThumb,
  "voxel-terrain": VoxelTerrainThumb,
  "noise-displaced-plane": NoisePlane,
  "lathe-vase": LatheVaseThumb,
  "stereo-vr-view": StereoVr,
  "spatial-ui-panel": SpatialPanel,
  "panorama-360": Panorama,
  "portal-window": Portal,
  "environment-reflection": EnvReflect,
  "color-grade-lut": ColorGrade,
  "halftone-dots": Halftone,
  "spring-chain": SpringChainThumb,
  "globe-data-bars": GlobeBars,
  "reaction-diffusion-sim": ReactionDiff,
  "flow-field-art": FlowField,
  "julia-set": Julia,
  "sdf-metaballs": Metaballs,
  "supershape-3d": Supershape,
  "hand-tracking-pinch": HandPinch,
  "ar-plane-overlay": ArPlane,
  "claymorphism-card": Claymorphism,
  "pricing-section": Pricing,
  accordion: Accordion,
  "command-palette": CommandPalette,
  "toast-stack": ToastStack,
  marquee: Marquee,
  "number-counter": NumberCounter,
  "dot-grid-background": DotGrid,
  "mesh-gradient": MeshGradient,
  "color-palette": ColorPalette,
  "blend-cursor": BlendCursor,
  "auth-card": AuthCard,
  "outline-text": OutlineText,
  "compound-components": CompoundComponents,
};
