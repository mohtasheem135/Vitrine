import type { ReactNode } from "react";
import { Search, Check, Star, Bell } from "lucide-react";

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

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

export const thumbsMore: Record<string, React.ComponentType> = {
  "layered-parallax-cards": LayeredParallax,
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
