"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  animate,
} from "framer-motion";
import { Search, Check, ChevronDown, Bell, Star, ArrowUpRight } from "lucide-react";

function Center({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`flex min-h-dvh w-full items-center justify-center p-8 ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      {children}
    </div>
  );
}

/* Claymorphism Card */
function ClaymorphismCard() {
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-[#e0e7ff] p-8">
      <div
        className="w-72 rounded-[2rem] bg-[#eef2ff] p-6"
        style={{ boxShadow: "16px 16px 40px #c3caf0, -10px -10px 30px #ffffff, inset 2px 2px 6px #ffffff" }}
      >
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-500 text-white" style={{ boxShadow: "6px 6px 16px #a5b0e8, inset 2px 2px 6px rgba(255,255,255,.4)" }}>
          <Star className="h-6 w-6" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-indigo-950">Claymorphism</h3>
        <p className="mt-1 text-sm text-indigo-900/60">Puffy, soft, clay-like surfaces with double shadows.</p>
      </div>
    </div>
  );
}

/* Pricing Section */
function PricingSection() {
  const tiers = [
    { name: "Starter", price: "$0", feats: ["1 project", "Community"], pop: false },
    { name: "Pro", price: "$19", feats: ["Unlimited", "Priority support", "Analytics"], pop: true },
    { name: "Team", price: "$49", feats: ["Everything", "SSO", "Roles"], pop: false },
  ];
  return (
    <Center>
      <div className="grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
        {tiers.map((t) => (
          <div key={t.name} className={`rounded-2xl border p-5 ${t.pop ? "border-indigo-500 bg-white shadow-xl ring-1 ring-indigo-500" : "border-black/10 bg-white"}`}>
            {t.pop && <span className="rounded-full bg-indigo-500 px-2 py-0.5 text-[10px] font-semibold text-white">POPULAR</span>}
            <h3 className="mt-2 font-semibold text-slate-900">{t.name}</h3>
            <p className="mt-1 text-3xl font-bold text-slate-900">{t.price}<span className="text-sm font-normal text-slate-400">/mo</span></p>
            <ul className="mt-4 space-y-1.5">
              {t.feats.map((f) => (
                <li key={f} className="flex items-center gap-1.5 text-sm text-slate-600"><Check className="h-4 w-4 text-emerald-500" />{f}</li>
              ))}
            </ul>
            <button className={`mt-5 w-full rounded-lg py-2 text-sm font-medium ${t.pop ? "bg-indigo-600 text-white" : "border border-black/10 text-slate-700"}`}>Choose</button>
          </div>
        ))}
      </div>
    </Center>
  );
}

/* Accordion */
function Accordion() {
  const items = [
    { q: "What is Vitrine?", a: "A repository of UI patterns with live previews and AI prompts." },
    { q: "Is there a database?", a: "No — content is MDX + JSON, statically generated." },
    { q: "Can I add my own?", a: "Yes — drop an MDX file and commit." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Center>
      <div className="w-full max-w-md divide-y divide-black/10 rounded-2xl border border-black/10 bg-white">
        {items.map((it, i) => (
          <div key={i}>
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between p-4 text-left text-sm font-medium text-slate-900">
              {it.q}
              <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${open === i ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <p className="px-4 pb-4 text-sm text-slate-500">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Center>
  );
}

/* Command Palette */
function CommandPalette() {
  const all = ["Open settings", "Toggle dark mode", "New design", "Search docs", "Copy prompt", "Go to browse"];
  const [q, setQ] = useState("");
  const results = all.filter((x) => x.toLowerCase().includes(q.toLowerCase()));
  return (
    <Center dark>
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-4">
          <Search className="h-4 w-4 text-white/40" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type a command…" className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-white/30" />
          <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-white/50">⌘K</kbd>
        </div>
        <ul className="max-h-56 overflow-auto p-2">
          {results.map((r, i) => (
            <li key={r} className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${i === 0 ? "bg-indigo-500/20 text-white" : "text-white/70"}`}>
              {r}{i === 0 && <span className="text-[10px] text-white/40">↵</span>}
            </li>
          ))}
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-white/30">No results</li>}
        </ul>
      </div>
    </Center>
  );
}

/* Toast Stack */
function ToastStack() {
  const [n, setN] = useState(0);
  const toasts = [
    { icon: <Check className="h-4 w-4 text-emerald-500" />, t: "Saved", d: "Your changes were saved." },
    { icon: <Bell className="h-4 w-4 text-indigo-500" />, t: "New message", d: "Alex sent you a file." },
    { icon: <Star className="h-4 w-4 text-amber-500" />, t: "Starred", d: "Added to favorites." },
  ];
  return (
    <Center>
      <div className="flex flex-col items-center gap-4">
        <div className="flex w-72 flex-col gap-2">
          <AnimatePresence>
            {toasts.map((x, i) => (
              <motion.div key={`${n}-${i}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.12, type: "spring", stiffness: 300, damping: 26 }}
                className="flex items-start gap-3 rounded-xl border border-black/10 bg-white p-3 shadow-lg">
                <div className="mt-0.5">{x.icon}</div>
                <div><p className="text-sm font-medium text-slate-900">{x.t}</p><p className="text-xs text-slate-500">{x.d}</p></div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <button onClick={() => setN((v) => v + 1)} className="rounded-full border px-4 py-2 text-sm text-slate-600">Replay</button>
      </div>
    </Center>
  );
}

/* Marquee */
function Marquee() {
  const logos = ["Acme", "Globex", "Umbrella", "Initech", "Hooli", "Stark"];
  const row = [...logos, ...logos];
  return (
    <Center>
      <div className="relative w-full max-w-xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-[marquee_18s_linear_infinite] gap-10">
          {row.map((l, i) => (
            <span key={i} className="text-xl font-bold tracking-tight text-slate-400">{l}</span>
          ))}
        </div>
      </div>
    </Center>
  );
}

/* Number Counter */
function NumberCounter() {
  const [vals, setVals] = useState([0, 0, 0]);
  const targets = [12840, 99, 4.9];
  const run = () => {
    targets.forEach((t, i) => {
      animate(0, t, {
        duration: 1.4,
        ease: "easeOut",
        onUpdate: (v) => setVals((prev) => prev.map((p, j) => (j === i ? v : p))),
      });
    });
  };
  useEffect(() => { run(); /* eslint-disable-next-line */ }, []);
  return (
    <Center>
      <div className="flex flex-col items-center gap-6">
        <div className="grid grid-cols-3 gap-8 text-center">
          <div><div className="text-3xl font-extrabold text-slate-900">{Math.round(vals[0]).toLocaleString()}</div><div className="text-xs text-slate-400">Users</div></div>
          <div><div className="text-3xl font-extrabold text-slate-900">{Math.round(vals[1])}%</div><div className="text-xs text-slate-400">Uptime</div></div>
          <div><div className="text-3xl font-extrabold text-slate-900">{vals[2].toFixed(1)}</div><div className="text-xs text-slate-400">Rating</div></div>
        </div>
        <button onClick={run} className="rounded-full border px-4 py-2 text-sm text-slate-600">Replay</button>
      </div>
    </Center>
  );
}

/* Dot Grid Background */
function DotGridBackground() {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center bg-slate-950"
      style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,.18) 1px, transparent 1px)", backgroundSize: "22px 22px" }}>
      <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 50%, transparent, #020617 75%)" }} />
      <h2 className="relative text-3xl font-bold text-white">Dot grid</h2>
    </div>
  );
}

/* Mesh Gradient */
function MeshGradient() {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(at 20% 20%, #6366f1 0px, transparent 50%), radial-gradient(at 80% 0%, #ec4899 0px, transparent 50%), radial-gradient(at 0% 80%, #22d3ee 0px, transparent 50%), radial-gradient(at 80% 80%, #f59e0b 0px, transparent 50%), #0f172a" }}>
      <h2 className="text-3xl font-bold text-white drop-shadow">Mesh gradient</h2>
    </div>
  );
}

/* Color Palette */
function ColorPalette() {
  const [copied, setCopied] = useState<string | null>(null);
  const colors = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b", "#10b981"];
  return (
    <Center>
      <div className="grid grid-cols-3 gap-3">
        {colors.map((c) => (
          <button key={c} onClick={() => { setCopied(c); setTimeout(() => setCopied(null), 1000); }}
            className="group flex h-24 w-28 flex-col justify-end rounded-xl p-2 shadow-md transition-transform hover:-translate-y-1" style={{ background: c }}>
            <span className="rounded bg-black/20 px-1.5 py-0.5 text-[11px] font-mono text-white">{copied === c ? "copied!" : c}</span>
          </button>
        ))}
      </div>
    </Center>
  );
}

/* Blend Cursor (scoped to container) */
function BlendCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 28 });
  const sy = useSpring(y, { stiffness: 300, damping: 28 });
  return (
    <div ref={ref} onMouseMove={(e) => { const r = ref.current!.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}
      className="relative min-h-dvh w-full cursor-none overflow-hidden bg-black">
      <div className="flex min-h-dvh items-center justify-center">
        <h2 className="text-5xl font-extrabold text-white">DESIGN</h2>
      </div>
      <motion.div style={{ x: sx, y: sy }} className="pointer-events-none absolute left-0 top-0 -ml-12 -mt-12 h-24 w-24 rounded-full bg-white mix-blend-difference" />
    </div>
  );
}

/* Auth Card */
function AuthCard() {
  return (
    <Center>
      <div className="w-80 rounded-2xl border border-black/10 bg-white p-6 shadow-xl">
        <h3 className="text-lg font-bold text-slate-900">Welcome back</h3>
        <p className="text-sm text-slate-500">Sign in to continue</p>
        <div className="mt-5 space-y-3">
          <input placeholder="Email" className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none" />
          <input placeholder="Password" type="password" className="w-full rounded-lg border border-black/10 px-3 py-2 text-sm outline-none" />
          <button className="w-full rounded-lg bg-slate-900 py-2 text-sm font-medium text-white">Sign in</button>
          <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-black/10 py-2 text-sm text-slate-700">Continue with Google</button>
        </div>
      </div>
    </Center>
  );
}

/* Layered Parallax Cards (3D) */
function LayeredParallaxCards() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 120, damping: 18 });
  const ry = useSpring(0, { stiffness: 120, damping: 18 });
  return (
    <Center dark>
      <div style={{ perspective: 1000 }}>
        <motion.div
          ref={ref}
          onMouseMove={(e) => {
            const r = ref.current!.getBoundingClientRect();
            ry.set(((e.clientX - r.left) / r.width - 0.5) * 24);
            rx.set(-((e.clientY - r.top) / r.height - 0.5) * 24);
          }}
          onMouseLeave={() => { rx.set(0); ry.set(0); }}
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="relative h-64 w-80 rounded-2xl bg-slate-900"
        >
          <div style={{ transform: "translateZ(0px)" }} className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 ring-1 ring-white/10" />
          <div style={{ transform: "translateZ(40px)" }} className="absolute left-6 top-6 h-16 w-40 rounded-xl bg-indigo-500/80 shadow-lg" />
          <div style={{ transform: "translateZ(80px)" }} className="absolute bottom-8 right-6 grid h-20 w-20 place-items-center rounded-xl bg-fuchsia-500 shadow-2xl"><Star className="h-8 w-8 text-white" /></div>
          <div style={{ transform: "translateZ(120px)" }} className="absolute left-8 bottom-10 text-lg font-bold text-white">Depth</div>
        </motion.div>
      </div>
    </Center>
  );
}

/* Outline Text */
function OutlineText() {
  return (
    <Center dark>
      <h1 className="text-6xl font-extrabold text-transparent" style={{ WebkitTextStroke: "1.5px #fff" }}>OUTLINE</h1>
    </Center>
  );
}

export const previewsMore: Record<string, React.ComponentType> = {
  "claymorphism-card": ClaymorphismCard,
  "pricing-section": PricingSection,
  accordion: Accordion,
  "command-palette": CommandPalette,
  "toast-stack": ToastStack,
  marquee: Marquee,
  "number-counter": NumberCounter,
  "dot-grid-background": DotGridBackground,
  "mesh-gradient": MeshGradient,
  "color-palette": ColorPalette,
  "blend-cursor": BlendCursor,
  "auth-card": AuthCard,
  "outline-text": OutlineText,
  "layered-parallax-cards": LayeredParallaxCards,
};
