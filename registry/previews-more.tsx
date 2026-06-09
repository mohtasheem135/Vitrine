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

/* ---------- 3D & WebGL ---------- */

/* Shared animation-loop canvas filling its parent, with pointer tracking. */
function FullCanvas({
  dark = true,
  render,
}: {
  dark?: boolean;
  render: (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, s: any) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const renderRef = useRef(render);
  renderRef.current = render;
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const parent = canvas.parentElement!;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const s: any = { mx: -1, my: -1 };
    const resize = () => {
      s.w = parent.clientWidth;
      s.h = parent.clientHeight;
      canvas.width = s.w * dpr;
      canvas.height = s.h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      s.init = false;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      s.mx = e.clientX - r.left;
      s.my = e.clientY - r.top;
    };
    const leave = () => { s.mx = -1; s.my = -1; };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    let raf = 0;
    let start = 0;
    const loop = (ts: number) => {
      if (!start) start = ts;
      renderRef.current(ctx, s.w, s.h, (ts - start) / 1000, s);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);
  return (
    <div className={`relative min-h-dvh w-full overflow-hidden ${dark ? "bg-slate-950" : "bg-slate-50"}`}>
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/* Rotating 3D Cube (Three.js) — CSS 3D stand-in, auto-spinning */
function Rotating3DCube() {
  const size = 130;
  const tz = size / 2;
  const faces = [
    { t: `rotateY(0deg) translateZ(${tz}px)`, c: "from-indigo-400 to-indigo-700" },
    { t: `rotateY(90deg) translateZ(${tz}px)`, c: "from-fuchsia-400 to-fuchsia-700" },
    { t: `rotateY(180deg) translateZ(${tz}px)`, c: "from-cyan-400 to-cyan-700" },
    { t: `rotateY(-90deg) translateZ(${tz}px)`, c: "from-violet-400 to-violet-700" },
    { t: `rotateX(90deg) translateZ(${tz}px)`, c: "from-sky-400 to-sky-700" },
    { t: `rotateX(-90deg) translateZ(${tz}px)`, c: "from-emerald-400 to-emerald-700" },
  ];
  return (
    <Center dark>
      <div style={{ perspective: 700 }}>
        <motion.div
          style={{ width: size, height: size, position: "relative", transformStyle: "preserve-3d" }}
          animate={{ rotateX: 360, rotateY: 360 }}
          transition={{ duration: 14, ease: "linear", repeat: Infinity }}
        >
          {faces.map((f, i) => (
            <div
              key={i}
              className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${f.c} ring-1 ring-white/20`}
              style={{ transform: f.t }}
            >
              <Star className="h-6 w-6 text-white/40" />
            </div>
          ))}
        </motion.div>
      </div>
    </Center>
  );
}

/* Floating Geometry Field — bobbing pastel shapes */
function FloatingGeometry() {
  const shapes = [
    { x: "8%", y: "20%", el: <div className="h-16 w-16 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 shadow-xl shadow-indigo-900/40" />, d: 5, r: 0 },
    { x: "62%", y: "12%", el: <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-fuchsia-400 to-fuchsia-600 shadow-xl shadow-fuchsia-900/40" />, d: 6.5, r: 40 },
    { x: "70%", y: "58%", el: <div className="h-14 w-14 rounded-full border-[6px] border-cyan-400/80 shadow-xl shadow-cyan-900/40" />, d: 5.5, r: 0 },
    { x: "20%", y: "62%", el: <div className="h-16 w-16 rotate-45 rounded-lg bg-gradient-to-br from-violet-400 to-violet-600 shadow-xl shadow-violet-900/40" />, d: 7, r: 90 },
    { x: "42%", y: "40%", el: <div className="h-24 w-24 rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 opacity-80 shadow-2xl shadow-sky-900/40" />, d: 8, r: 0 },
    { x: "40%", y: "74%", el: <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-300 to-rose-400 shadow-lg shadow-amber-900/40" />, d: 4.5, r: 0 },
  ];
  return (
    <Center dark>
      <div className="relative h-80 w-full max-w-md">
        {shapes.map((sh, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{ left: sh.x, top: sh.y }}
            animate={{ y: [0, -20, 0], rotate: [0, sh.r, 0] }}
            transition={{ duration: sh.d, ease: "easeInOut", repeat: Infinity, delay: i * 0.4 }}
          >
            {sh.el}
          </motion.div>
        ))}
      </div>
    </Center>
  );
}

/* Animated Gradient Shader — flowing mesh-gradient blobs */
function AnimatedGradientShader() {
  const blobs = [
    { c: "bg-indigo-500", l: "5%", t: "10%", dx: 80, dy: 60 },
    { c: "bg-fuchsia-500", l: "55%", t: "0%", dx: -70, dy: 90 },
    { c: "bg-cyan-400", l: "40%", t: "50%", dx: 60, dy: -70 },
    { c: "bg-violet-600", l: "10%", t: "55%", dx: 90, dy: -50 },
  ];
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute h-72 w-72 rounded-full ${b.c} blur-3xl`}
          style={{ left: b.l, top: b.t, opacity: 0.55 }}
          animate={{ x: [0, b.dx, 0], y: [0, b.dy, 0], scale: [1, 1.25, 1] }}
          transition={{ duration: 9 + i, ease: "easeInOut", repeat: Infinity }}
        />
      ))}
      <div className="absolute inset-0 bg-slate-950/10 backdrop-blur-2xl" />
    </div>
  );
}

/* Plasma / Noise Shader — low-res fbm-style plasma, CSS-upscaled */
function PlasmaNoiseShader() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 150, H = 96;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    let raf = 0;
    let t = 0;
    const frame = () => {
      t += 0.035;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const v =
            Math.sin(x * 0.07 + t) +
            Math.sin(y * 0.08 + t * 1.2) +
            Math.sin((x + y) * 0.05 + t * 0.8) +
            Math.sin(Math.hypot(x - W / 2, y - H / 2) * 0.08 - t * 1.4);
          const n = (v + 4) / 8;
          const i = (y * W + x) * 4;
          d[i] = 70 + 150 * Math.sin(n * Math.PI * 2);
          d[i + 1] = 40 + 110 * Math.sin(n * Math.PI * 2 + 2.2);
          d[i + 2] = 150 + 100 * Math.sin(n * Math.PI * 2 + 4.4);
          d[i + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      <canvas
        ref={ref}
        className="absolute inset-0 h-full w-full"
        style={{ filter: "blur(2px) saturate(1.35)" }}
      />
    </div>
  );
}

/* Orbit Product Viewer — drag-to-rotate cube on a studio stage */
function OrbitProductViewer() {
  const ry = useMotionValue(-28);
  const rx = useMotionValue(-14);
  const drag = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (!drag.current) ry.set(ry.get() + 0.35);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ry]);
  const size = 120;
  const tz = size / 2;
  const faces = [
    `rotateY(0deg) translateZ(${tz}px)`,
    `rotateY(90deg) translateZ(${tz}px)`,
    `rotateY(180deg) translateZ(${tz}px)`,
    `rotateY(-90deg) translateZ(${tz}px)`,
    `rotateX(90deg) translateZ(${tz}px)`,
    `rotateX(-90deg) translateZ(${tz}px)`,
  ];
  return (
    <div
      className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-gradient-to-b from-slate-100 to-slate-300 select-none"
      onPointerDown={(e) => { drag.current = true; lastX.current = e.clientX; lastY.current = e.clientY; }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        ry.set(ry.get() + (e.clientX - lastX.current) * 0.5);
        rx.set(Math.max(-50, Math.min(50, rx.get() - (e.clientY - lastY.current) * 0.5)));
        lastX.current = e.clientX;
        lastY.current = e.clientY;
      }}
      onPointerUp={() => (drag.current = false)}
      onPointerLeave={() => (drag.current = false)}
    >
      <div className="relative" style={{ perspective: 700 }}>
        <motion.div style={{ width: size, height: size, position: "relative", transformStyle: "preserve-3d", rotateX: rx, rotateY: ry }}>
          {faces.map((t, i) => (
            <div
              key={i}
              className="absolute inset-0 grid place-items-center rounded-md bg-gradient-to-br from-slate-700 to-slate-900 ring-1 ring-white/10"
              style={{ transform: t }}
            >
              <Star className="h-7 w-7 text-white/30" />
            </div>
          ))}
        </motion.div>
        <div className="mx-auto mt-10 h-5 w-44 rounded-[50%] bg-black/25 blur-md" />
      </div>
      <p className="absolute bottom-5 text-xs font-medium tracking-wide text-slate-500">drag to rotate</p>
    </div>
  );
}

/* Dotted Interactive Globe — rotating point-cloud sphere on canvas */
function DottedGlobe() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.pts) {
          const N = 700;
          s.pts = Array.from({ length: N }, (_, i) => {
            const y = 1 - (i / (N - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const phi = i * 2.399963229728653; // golden angle
            return { x: Math.cos(phi) * r, y, z: Math.sin(phi) * r };
          });
        }
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const cy = h / 2;
        const R = Math.min(w, h) * 0.33;
        // atmosphere glow
        const g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.5);
        g.addColorStop(0, "rgba(56,189,248,0.18)");
        g.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.5, 0, Math.PI * 2);
        ctx.fill();
        const a = t * 0.3;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        for (const p of s.pts) {
          const x = p.x * ca - p.z * sa;
          const z = p.x * sa + p.z * ca;
          const sx = cx + x * R;
          const sy = cy + p.y * R;
          const depth = (z + 1) / 2; // 0 back .. 1 front
          ctx.globalAlpha = 0.15 + depth * 0.85;
          ctx.fillStyle = depth > 0.5 ? "#67e8f9" : "#38bdf8";
          ctx.beginPath();
          ctx.arc(sx, sy, 0.6 + depth * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Constellation Particle Field — drifting network with cursor links */
function ConstellationParticles() {
  return (
    <FullCanvas
      render={(ctx, w, h, _t, s) => {
        if (!s.init) {
          const n = Math.max(28, Math.min(90, Math.round((w * h) / 11000)));
          s.ps = Array.from({ length: n }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
          }));
          s.init = true;
        }
        ctx.clearRect(0, 0, w, h);
        const ps = s.ps;
        for (const p of ps) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        const D = 120;
        ctx.lineWidth = 1;
        for (let i = 0; i < ps.length; i++) {
          for (let j = i + 1; j < ps.length; j++) {
            const dx = ps[i].x - ps[j].x;
            const dy = ps[i].y - ps[j].y;
            const d = Math.hypot(dx, dy);
            if (d < D) {
              ctx.strokeStyle = `rgba(129,140,248,${(1 - d / D) * 0.5})`;
              ctx.beginPath();
              ctx.moveTo(ps[i].x, ps[i].y);
              ctx.lineTo(ps[j].x, ps[j].y);
              ctx.stroke();
            }
          }
          if (s.mx >= 0) {
            const d = Math.hypot(ps[i].x - s.mx, ps[i].y - s.my);
            if (d < D * 1.4) {
              ctx.strokeStyle = `rgba(34,211,238,${(1 - d / (D * 1.4)) * 0.7})`;
              ctx.beginPath();
              ctx.moveTo(ps[i].x, ps[i].y);
              ctx.lineTo(s.mx, s.my);
              ctx.stroke();
            }
          }
        }
        ctx.fillStyle = "#a5b4fc";
        for (const p of ps) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }}
    />
  );
}

/* Starfield Warp Speed — projected stars streaking outward */
function StarfieldWarp() {
  return (
    <FullCanvas
      render={(ctx, w, h, _t, s) => {
        const cx = w / 2;
        const cy = h / 2;
        const depth = w;
        if (!s.init) {
          s.stars = Array.from({ length: 240 }, () => ({
            x: (Math.random() - 0.5) * w,
            y: (Math.random() - 0.5) * h,
            z: Math.random() * depth,
          }));
          s.init = true;
        }
        ctx.fillStyle = "rgba(2,6,23,0.35)";
        ctx.fillRect(0, 0, w, h);
        const speed = 6;
        ctx.strokeStyle = "#e2e8f0";
        for (const st of s.stars) {
          const px = cx + (st.x / st.z) * cx;
          const py = cy + (st.y / st.z) * cy;
          st.z -= speed;
          if (st.z <= 0) {
            st.x = (Math.random() - 0.5) * w;
            st.y = (Math.random() - 0.5) * h;
            st.z = depth;
          }
          const x = cx + (st.x / st.z) * cx;
          const y = cy + (st.y / st.z) * cy;
          const k = 1 - st.z / depth;
          ctx.globalAlpha = k;
          ctx.lineWidth = k * 2;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* RGB Shift Distortion (Hover) — channel split on a wordmark */
function RgbShiftHover() {
  const [hover, setHover] = useState(false);
  const o = hover ? 7 : 1.5;
  const Word = ({ className = "", style = {} }: { className?: string; style?: React.CSSProperties }) => (
    <span className={`absolute inset-0 grid place-items-center text-6xl font-extrabold tracking-tight ${className}`} style={style}>
      AURORA
    </span>
  );
  return (
    <Center dark>
      <div
        className="relative grid h-56 w-96 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-black ring-1 ring-white/10"
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
      >
        <Word className="text-cyan-400" style={{ mixBlendMode: "screen", transform: `translateX(${o}px)`, transition: "transform .25s" }} />
        <Word className="text-rose-500" style={{ mixBlendMode: "screen", transform: `translateX(${-o}px)`, transition: "transform .25s" }} />
        <Word className="text-white" style={{ mixBlendMode: "screen" }} />
        <span className="absolute bottom-4 text-[11px] font-medium tracking-wide text-white/40">hover to split channels</span>
      </div>
    </Center>
  );
}

/* Scroll-Driven Zoom Tunnel — auto-looping rings flying toward the camera */
function ScrollZoomTunnel() {
  const rings = [0, 1, 2, 3, 4, 5];
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-slate-950" style={{ perspective: 600 }}>
      <div className="relative" style={{ transformStyle: "preserve-3d" }}>
        {rings.map((i) => (
          <motion.div
            key={i}
            className="absolute h-48 w-48 rounded-full border-2 border-cyan-400/70"
            style={{ left: -96, top: -96, boxShadow: "0 0 24px rgba(34,211,238,0.4)" }}
            animate={{ z: [-1600, 350], opacity: [0, 0.9, 0], scale: [0.2, 1.6] }}
            transition={{ duration: 5, repeat: Infinity, delay: i * (5 / rings.length), ease: "linear" }}
          />
        ))}
      </div>
      <div className="absolute text-lg font-semibold tracking-wide text-white/80">scroll to enter</div>
    </div>
  );
}

/* Holographic Foil Card (3D Tilt) */
function HolographicFoilCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const [pos, setPos] = useState({ x: 50, y: 50 });
  return (
    <Center dark>
      <div style={{ perspective: 800 }}>
        <motion.div
          ref={ref}
          onMouseMove={(e) => {
            const r = ref.current!.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            ry.set((px - 0.5) * 26);
            rx.set(-(py - 0.5) * 26);
            setPos({ x: px * 100, y: py * 100 });
          }}
          onMouseLeave={() => { rx.set(0); ry.set(0); setPos({ x: 50, y: 50 }); }}
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="relative h-64 w-96 overflow-hidden rounded-2xl bg-slate-900 p-6 shadow-2xl ring-1 ring-white/10"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: "conic-gradient(from 0deg, #f0f, #0ff, #ff0, #f0f, #0ff, #ff0, #f0f)",
              backgroundSize: "200% 200%",
              backgroundPosition: `${pos.x}% ${pos.y}%`,
              mixBlendMode: "color-dodge",
              opacity: 0.5,
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.5), transparent 45%)` }}
          />
          <div className="relative flex h-full flex-col justify-between" style={{ transform: "translateZ(40px)" }}>
            <div className="flex items-center justify-between">
              <div className="h-8 w-11 rounded-md bg-gradient-to-br from-amber-300 to-yellow-500 shadow-inner" />
              <Star className="h-6 w-6 text-white/80" />
            </div>
            <div>
              <p className="font-mono text-lg tracking-widest text-white/90">5282 •••• •••• 0931</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-white/50">Holographic Member</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Center>
  );
}

/* ---------- 3D & WebGL — batch 2 ---------- */

/* Wireframe Terrain — scrolling neon mesh on canvas */
function WireframeTerrain() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const COLS = 26, ROWS = 16;
        const cx = w / 2;
        const horizon = h * 0.34;
        const pts: [number, number][][] = [];
        for (let r = 0; r < ROWS; r++) {
          const row: [number, number][] = [];
          const scale = 0.3 + (r / ROWS) * 1.25;
          for (let c = 0; c < COLS; c++) {
            const hgt = Math.sin(c * 0.5 + t * 1.6) + Math.cos(r * 0.6 - t * 1.6);
            const x = cx + (c - (COLS - 1) / 2) * ((w * 0.95) / COLS) * scale;
            const y = horizon + (r / ROWS) * (h * 0.62) - hgt * 8 * scale;
            row.push([x, y]);
          }
          pts.push(row);
        }
        ctx.lineWidth = 1;
        for (let r = 0; r < ROWS; r++) {
          ctx.strokeStyle = `rgba(232,121,249,${0.12 + (r / ROWS) * 0.6})`;
          ctx.beginPath();
          for (let c = 0; c < COLS; c++) {
            const [x, y] = pts[r][c];
            c ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
        ctx.strokeStyle = "rgba(99,102,241,0.3)";
        for (let c = 0; c < COLS; c++) {
          ctx.beginPath();
          for (let r = 0; r < ROWS; r++) {
            const [x, y] = pts[r][c];
            r ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
      }}
    />
  );
}

/* Morphing 3D Blob — gradient blob breathing via animated border-radius */
function MorphingBlob() {
  return (
    <Center dark>
      <motion.div
        className="h-48 w-48 bg-gradient-to-br from-violet-400 via-fuchsia-500 to-indigo-500"
        style={{ boxShadow: "0 20px 70px rgba(139,92,246,0.55)" }}
        animate={{
          borderRadius: [
            "60% 40% 30% 70% / 60% 30% 70% 40%",
            "30% 60% 70% 40% / 50% 60% 30% 60%",
            "50% 50% 40% 60% / 40% 50% 60% 50%",
            "60% 40% 30% 70% / 60% 30% 70% 40%",
          ],
          rotate: [0, 120, 240, 360],
          scale: [1, 1.08, 0.97, 1],
        }}
        transition={{ duration: 9, ease: "easeInOut", repeat: Infinity }}
      />
    </Center>
  );
}

/* Fresnel Rim-Glow — dark orb with a pulsing cyan silhouette */
function FresnelGlowShader() {
  return (
    <Center dark>
      <motion.div
        className="h-48 w-48 rounded-full"
        style={{ background: "radial-gradient(circle at 50% 50%, #0b1220 52%, #22d3ee 100%)" }}
        animate={{
          boxShadow: [
            "0 0 40px rgba(34,211,238,0.4), inset 0 0 30px rgba(34,211,238,0.25)",
            "0 0 90px rgba(34,211,238,0.85), inset 0 0 55px rgba(34,211,238,0.45)",
            "0 0 40px rgba(34,211,238,0.4), inset 0 0 30px rgba(34,211,238,0.25)",
          ],
        }}
        transition={{ duration: 3.2, ease: "easeInOut", repeat: Infinity }}
      />
    </Center>
  );
}

/* Voronoi Cells — animated cellular noise, low-res CSS-upscaled */
function VoronoiCellsShader() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 124, H = 80, N = 14;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    const seeds = Array.from({ length: N }, () => ({
      bx: Math.random() * W,
      by: Math.random() * H,
      px: Math.random() * Math.PI * 2,
      py: Math.random() * Math.PI * 2,
    }));
    const cols = [
      [99, 102, 241], [217, 70, 239], [34, 211, 238], [139, 92, 246], [56, 189, 248],
    ];
    let raf = 0, t = 0;
    const frame = () => {
      t += 0.018;
      const sx = seeds.map((s) => s.bx + Math.sin(t + s.px) * 11);
      const sy = seeds.map((s) => s.by + Math.cos(t + s.py) * 11);
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          let m = 1e9, m2 = 1e9, mi = 0;
          for (let i = 0; i < N; i++) {
            const dx = x - sx[i], dy = y - sy[i], dd = dx * dx + dy * dy;
            if (dd < m) { m2 = m; m = dd; mi = i; } else if (dd < m2) m2 = dd;
          }
          const edge = Math.sqrt(m2) - Math.sqrt(m);
          const k = 0.3 + 0.7 * Math.min(1, edge / 6);
          const col = cols[mi % cols.length];
          const i4 = (y * W + x) * 4;
          d[i4] = col[0] * k;
          d[i4 + 1] = col[1] * k;
          d[i4 + 2] = col[2] * k;
          d[i4 + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" style={{ filter: "saturate(1.2)" }} />
    </div>
  );
}

/* Exploded Product View — stacked plates lifting apart in a loop */
function ExplodedView() {
  const layers = [0, 1, 2, 3];
  return (
    <div className="grid min-h-dvh w-full place-items-center bg-gradient-to-b from-slate-100 to-slate-300" style={{ perspective: 800 }}>
      <div className="relative h-40 w-40" style={{ transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-8deg)" }}>
        {layers.map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-xl ring-1 ring-white/40 shadow-lg"
            style={{ background: `linear-gradient(135deg, hsl(${220 + i * 22} 65% ${62 - i * 6}%), hsl(${250 + i * 18} 60% ${46 - i * 5}%))` }}
            animate={{ z: [i * 6, i * 36 + 6, i * 6] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>
    </div>
  );
}

/* Globe with Connection Arcs — dotted sphere + comet arcs on canvas */
function GlobeArcs() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.pts) {
          const M = 560;
          s.pts = Array.from({ length: M }, (_, i) => {
            const y = 1 - (i / (M - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const phi = i * 2.399963229728653;
            return { x: Math.cos(phi) * r, y, z: Math.sin(phi) * r };
          });
          const onSphere = (lat: number, lon: number) => {
            const p = (90 - lat) * (Math.PI / 180);
            const th = (lon + 180) * (Math.PI / 180);
            return { x: -Math.sin(p) * Math.cos(th), y: Math.cos(p), z: Math.sin(p) * Math.sin(th) };
          };
          const slerp = (a: any, b: any, u: number) => {
            const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
            const o = Math.acos(dot);
            if (o < 1e-3) return a;
            const si = Math.sin(o), w1 = Math.sin((1 - u) * o) / si, w2 = Math.sin(u * o) / si;
            return { x: a.x * w1 + b.x * w2, y: a.y * w1 + b.y * w2, z: a.z * w1 + b.z * w2 };
          };
          const cities: [number, number][] = [
            [40, -74], [51, 0], [35, 139], [-33, 151], [1, 103], [37, -122], [-23, -46],
          ];
          const pairs = [[0, 1], [1, 2], [0, 5], [2, 3], [1, 4], [5, 6], [4, 3]];
          s.arcs = pairs.map(([i, j], k) => {
            const a = onSphere(...cities[i]), b = onSphere(...cities[j]);
            const samples = Array.from({ length: 36 }, (_, n) => {
              const u = n / 35;
              const p = slerp(a, b, u);
              const lift = 1 + Math.sin(u * Math.PI) * 0.22;
              return { x: p.x * lift, y: p.y * lift, z: p.z * lift };
            });
            return { samples, phase: k / pairs.length };
          });
        }
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.33;
        const a = t * 0.28, ca = Math.cos(a), sa = Math.sin(a);
        const rot = (p: any) => ({ x: p.x * ca - p.z * sa, y: p.y, z: p.x * sa + p.z * ca });
        const g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.5);
        g.addColorStop(0, "rgba(56,189,248,0.16)");
        g.addColorStop(1, "rgba(56,189,248,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.5, 0, Math.PI * 2);
        ctx.fill();
        for (const p of s.pts) {
          const q = rot(p);
          const depth = (q.z + 1) / 2;
          ctx.globalAlpha = 0.12 + depth * 0.7;
          ctx.fillStyle = depth > 0.5 ? "#67e8f9" : "#0ea5e9";
          ctx.beginPath();
          ctx.arc(cx + q.x * R, cy + q.y * R, 0.5 + depth * 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
        for (const arc of s.arcs) {
          ctx.globalAlpha = 0.5;
          ctx.strokeStyle = "rgba(34,211,238,0.5)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          arc.samples.forEach((sp: any, n: number) => {
            const q = rot(sp);
            const X = cx + q.x * R, Y = cy + q.y * R;
            n ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
          });
          ctx.stroke();
          const head = ((t * 0.3 + arc.phase) % 1) * 35;
          const hi = Math.floor(head);
          const q = rot(arc.samples[hi]);
          ctx.globalAlpha = 1;
          ctx.fillStyle = "#fde047";
          ctx.beginPath();
          ctx.arc(cx + q.x * R, cy + q.y * R, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Particle Wave Grid — rippling dot grid in perspective */
function ParticleWave() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cols = 30, rows = 18;
        const cx = w / 2, cy = h * 0.46;
        const spacing = Math.min(w, h * 1.6) / cols;
        ctx.fillStyle = "#67e8f9";
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const hgt = Math.sin(c * 0.4 + t * 1.4) + Math.cos(r * 0.4 + t * 1.4);
            const depth = r / rows;
            const scale = 1 - depth * 0.55;
            const x = cx + (c - cols / 2) * spacing * scale;
            const y = cy + (r - rows / 2) * spacing * 0.7 * scale - hgt * 12 * scale;
            ctx.globalAlpha = 0.25 + scale * 0.6;
            ctx.beginPath();
            ctx.arc(x, y, Math.max(0.5, 1.3 * scale + (hgt + 2) * 0.5), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Cursor-Repel Particle Field — dots scatter from the pointer, spring home */
function CursorRepelParticles() {
  return (
    <FullCanvas
      render={(ctx, w, h, _t, s) => {
        if (!s.init) {
          s.ps = [];
          const gap = 30;
          for (let y = gap; y < h; y += gap)
            for (let x = gap; x < w; x += gap)
              s.ps.push({ x, y, hx: x, hy: y, vx: 0, vy: 0 });
          s.init = true;
        }
        const R = 90;
        for (const p of s.ps) {
          if (s.mx >= 0) {
            const dx = p.x - s.mx, dy = p.y - s.my, dist = Math.hypot(dx, dy) || 1;
            if (dist < R) {
              const f = (1 - dist / R) * 5;
              p.vx += (dx / dist) * f;
              p.vy += (dy / dist) * f;
            }
          }
          p.vx += (p.hx - p.x) * 0.05;
          p.vy += (p.hy - p.y) * 0.05;
          p.vx *= 0.86;
          p.vy *= 0.86;
          p.x += p.vx;
          p.y += p.vy;
        }
        ctx.clearRect(0, 0, w, h);
        for (const p of s.ps) {
          const sp = Math.hypot(p.vx, p.vy);
          ctx.fillStyle = sp > 1 ? "#22d3ee" : "#6366f1";
          ctx.globalAlpha = 0.5 + Math.min(0.5, sp * 0.12);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Water Ripple Distortion — dot grid displaced by expanding wavefronts */
function RippleHover() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.init) {
          s.grid = [];
          const gap = 24;
          for (let y = gap / 2; y < h; y += gap)
            for (let x = gap / 2; x < w; x += gap) s.grid.push({ x, y });
          s.ripples = [];
          s.last = 0;
          s.init = true;
        }
        if (t - s.last > 1.1) {
          s.last = t;
          s.ripples.push({ x: Math.random() * w, y: Math.random() * h, r: 0, life: 1 });
        }
        if (s.mx >= 0) {
          const dm = Math.hypot(s.mx - (s.pmx ?? s.mx), s.my - (s.pmy ?? s.my));
          if (dm > 22) {
            s.ripples.push({ x: s.mx, y: s.my, r: 0, life: 1 });
            s.pmx = s.mx;
            s.pmy = s.my;
          }
        }
        for (const rp of s.ripples) {
          rp.r += 3.2;
          rp.life -= 0.012;
        }
        s.ripples = s.ripples.filter((rp: any) => rp.life > 0 && rp.r < Math.max(w, h));
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#67e8f9";
        for (const p of s.grid) {
          let ox = 0, oy = 0;
          for (const rp of s.ripples) {
            const dx = p.x - rp.x, dy = p.y - rp.y, d = Math.hypot(dx, dy) || 1;
            const edge = d - rp.r;
            if (Math.abs(edge) < 34) {
              const push = Math.sin(edge * 0.18) * 7 * rp.life;
              ox += (dx / d) * push;
              oy += (dy / d) * push;
            }
          }
          const disp = Math.hypot(ox, oy);
          ctx.globalAlpha = 0.3 + Math.min(0.65, disp * 0.07);
          ctx.beginPath();
          ctx.arc(p.x + ox, p.y + oy, 1.5 + Math.min(2, disp * 0.12), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Parallax Depth Scene — layers slide by depth with the pointer */
function ParallaxDepthScene() {
  const ref = useRef<HTMLDivElement>(null);
  const [o, setO] = useState({ x: 0, y: 0 });
  const range = 44;
  const layers = [
    { d: 0.15, c: "h-56 w-56 rounded-full bg-indigo-700/40 blur-2xl", l: "8%", t: "14%" },
    { d: 0.35, c: "h-44 w-44 rounded-2xl bg-fuchsia-600/50 blur-md", l: "58%", t: "16%" },
    { d: 0.6, c: "h-28 w-28 rounded-full bg-cyan-400/80", l: "22%", t: "54%" },
    { d: 1, c: "h-20 w-20 rotate-45 rounded-xl bg-white shadow-2xl", l: "62%", t: "58%" },
  ];
  return (
    <div
      ref={ref}
      className="relative min-h-dvh w-full overflow-hidden bg-slate-950"
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        setO({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      onMouseLeave={() => setO({ x: 0, y: 0 })}
    >
      {layers.map((ly, i) => (
        <div
          key={i}
          className={`absolute ${ly.c}`}
          style={{
            left: ly.l,
            top: ly.t,
            transform: `translate(${-o.x * ly.d * range}px, ${-o.y * ly.d * range}px)`,
            transition: "transform .2s ease-out",
          }}
        />
      ))}
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-white/40">move the cursor</p>
    </div>
  );
}

/* Glass Depth Card (3D Tilt) — frosted panes parallax on tilt */
function GlassDepthCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const [pos, setPos] = useState({ x: 50, y: 50 });
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-cyan-500">
      <div style={{ perspective: 800 }}>
        <motion.div
          ref={ref}
          onMouseMove={(e) => {
            const r = ref.current!.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            ry.set((px - 0.5) * 22);
            rx.set(-(py - 0.5) * 22);
            setPos({ x: px * 100, y: py * 100 });
          }}
          onMouseLeave={() => { rx.set(0); ry.set(0); setPos({ x: 50, y: 50 }); }}
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="relative h-64 w-80 rounded-2xl bg-white/10 shadow-2xl ring-1 ring-white/30 backdrop-blur-md"
        >
          <div style={{ transform: "translateZ(30px)" }} className="absolute left-6 top-6">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/20 ring-1 ring-white/40">
              <Star className="h-6 w-6 text-white" />
            </div>
          </div>
          <div style={{ transform: "translateZ(60px)" }} className="absolute bottom-6 left-6 text-white">
            <p className="text-3xl font-bold">2,847</p>
            <p className="text-sm text-white/70">active sessions</p>
          </div>
          <div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{ background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.4), transparent 50%)` }}
          />
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- 3D & WebGL — batch 3 ---------- */

/* Instanced Particle Sphere — fibonacci point cloud swirling on canvas */
function InstancedParticlesSphere() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.pts) {
          const N = 900;
          s.pts = Array.from({ length: N }, (_, i) => {
            const y = 1 - (i / (N - 1)) * 2;
            return { y, r: Math.sqrt(1 - y * y), base: i * 2.399963229728653 };
          });
        }
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.34;
        const ct = Math.cos(0.5), st = Math.sin(0.5);
        for (const p of s.pts) {
          const lon = p.base + t * (0.3 + (1 - Math.abs(p.y)) * 0.8);
          const x = Math.cos(lon) * p.r;
          const z = Math.sin(lon) * p.r;
          const y2 = p.y * ct - z * st;
          const z2 = p.y * st + z * ct;
          const depth = (z2 + 1) / 2;
          ctx.globalAlpha = 0.1 + depth * 0.9;
          ctx.fillStyle = `hsl(${250 - depth * 60}, 85%, ${48 + depth * 28}%)`;
          ctx.beginPath();
          ctx.arc(cx + x * R, cy + y2 * R, 0.5 + depth * 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Extruded 3D Text — layered text-shadow extrusion, floating */
function Floating3DText() {
  const depth = Array.from({ length: 16 }, (_, i) => `${i + 1}px ${i + 1}px 0 hsl(250 55% ${42 - i * 1.6}%)`).join(",");
  return (
    <Center dark>
      <motion.h1
        className="text-7xl font-extrabold text-indigo-200"
        style={{ textShadow: depth }}
        animate={{ rotate: [-4, 4, -4], y: [0, -8, 0] }}
        transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
      >
        HELLO
      </motion.h1>
    </Center>
  );
}

/* Raymarched SDF Sphere — analytic sphere shaded per-pixel, moving light */
function RaymarchedSphere() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 96, H = 96;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    let raf = 0, t = 0;
    const frame = () => {
      t += 0.02;
      let lx = Math.cos(t) * 0.9, ly = 0.5, lz = Math.sin(t) * 0.9;
      const ll = Math.hypot(lx, ly, lz);
      lx /= ll; ly /= ll; lz /= ll;
      const R = 1.05;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const u = (x / W - 0.5) * 2.4;
          const v = -(y / H - 0.5) * 2.4;
          const i4 = (y * W + x) * 4;
          const disc = R * R - (u * u + v * v);
          if (disc > 0) {
            const zz = Math.sqrt(disc);
            const nx = u / R, ny = v / R, nz = zz / R;
            const diff = Math.max(0, nx * lx + ny * ly + nz * lz);
            const fres = Math.pow(1 - nz, 3) * 0.6;
            d[i4] = Math.min(255, 26 + diff * 120 + fres * 70);
            d[i4 + 1] = Math.min(255, 36 + diff * 100 + fres * 150);
            d[i4 + 2] = Math.min(255, 110 + diff * 150 + fres * 210);
            d[i4 + 3] = 255;
          } else {
            d[i4] = 8; d[i4 + 1] = 11; d[i4 + 2] = 20; d[i4 + 3] = 255;
          }
        }
      }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <Center dark>
      <canvas ref={ref} className="h-72 w-72 rounded-full" style={{ boxShadow: "0 20px 60px rgba(56,189,248,0.35)" }} />
    </Center>
  );
}

/* Water Caustics Shader — sharpened folded sines, low-res CSS-upscaled */
function WaterCausticsShader() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 150, H = 96;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    let raf = 0, t = 0;
    const frame = () => {
      t += 0.025;
      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const ux = (x / W) * 6, uy = (y / H) * 6;
          let f = Math.sin(ux + t) + Math.sin(uy * 1.3 - t * 0.8);
          f += Math.sin((ux + uy) * 0.7 + t * 1.2);
          const cc = Math.pow(1 - Math.abs(Math.sin(f)), 8);
          const i4 = (y * W + x) * 4;
          d[i4] = Math.min(255, 0 * (1 - cc) + 102 * cc + cc * 110);
          d[i4 + 1] = Math.min(255, 38 * (1 - cc) + 230 * cc + cc * 40);
          d[i4 + 2] = Math.min(255, 77 * (1 - cc) + 255 * cc);
          d[i4 + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" style={{ filter: "blur(1px) saturate(1.2)" }} />
    </div>
  );
}

/* Material Swatch Configurator — auto-rotating cube + live color swatches */
function MaterialSwatchViewer() {
  const swatches = [
    { c: "#6366f1", n: "Indigo" },
    { c: "#10b981", n: "Emerald" },
    { c: "#f43f5e", n: "Rose" },
    { c: "#f59e0b", n: "Amber" },
    { c: "#0ea5e9", n: "Sky" },
  ];
  const [sel, setSel] = useState(0);
  const ry = useMotionValue(-25);
  useEffect(() => {
    let raf = 0;
    const tick = () => { ry.set(ry.get() + 0.3); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ry]);
  const size = 110, tz = size / 2;
  const faces = [
    `rotateY(0deg) translateZ(${tz}px)`,
    `rotateY(90deg) translateZ(${tz}px)`,
    `rotateY(180deg) translateZ(${tz}px)`,
    `rotateY(-90deg) translateZ(${tz}px)`,
    `rotateX(90deg) translateZ(${tz}px)`,
    `rotateX(-90deg) translateZ(${tz}px)`,
  ];
  const color = swatches[sel].c;
  return (
    <div className="relative grid min-h-dvh w-full place-items-center bg-gradient-to-b from-slate-100 to-slate-300">
      <div style={{ perspective: 700 }}>
        <motion.div style={{ width: size, height: size, position: "relative", transformStyle: "preserve-3d", rotateX: -15, rotateY: ry }}>
          {faces.map((tf, i) => (
            <div key={i} className="absolute inset-0 rounded-md ring-1 ring-black/10" style={{ transform: tf, background: color, transition: "background .35s" }} />
          ))}
        </motion.div>
        <div className="mx-auto mt-8 h-4 w-32 rounded-[50%] bg-black/20 blur-md" />
      </div>
      <div className="absolute bottom-6 flex gap-3">
        {swatches.map((sw, i) => (
          <button
            key={i}
            onClick={() => setSel(i)}
            aria-label={sw.n}
            className={`h-8 w-8 rounded-full ring-2 transition ${i === sel ? "scale-110 ring-slate-900" : "ring-white"}`}
            style={{ background: sw.c }}
          />
        ))}
      </div>
    </div>
  );
}

/* Wireframe Grid Globe — rotating graticule on canvas */
function GridGlobeWireframe() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.34;
        const a = t * 0.3, ca = Math.cos(a), sa = Math.sin(a);
        const tilt = 0.42, ct = Math.cos(tilt), st = Math.sin(tilt);
        const project = (lat: number, lon: number) => {
          const p = ((90 - lat) * Math.PI) / 180, th = (lon * Math.PI) / 180;
          const x = Math.sin(p) * Math.cos(th), y = Math.cos(p), z = Math.sin(p) * Math.sin(th);
          const x2 = x * ca - z * sa, z2 = x * sa + z * ca;
          const y2 = y * ct - z2 * st, z3 = y * st + z2 * ct;
          return { x: x2, y: y2, z: z3 };
        };
        const drawLine = (pts: { x: number; y: number; z: number }[]) => {
          ctx.beginPath();
          let fs = 0;
          pts.forEach((pt, i) => {
            fs += pt.z;
            const X = cx + pt.x * R, Y = cy + pt.y * R;
            i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
          });
          const front = (fs / pts.length + 1) / 2;
          ctx.strokeStyle = `rgba(34,211,238,${0.1 + front * 0.6})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        };
        for (let lat = -60; lat <= 60; lat += 30) {
          const pts = [];
          for (let lon = 0; lon <= 360; lon += 12) pts.push(project(lat, lon));
          drawLine(pts);
        }
        for (let lon = 0; lon < 180; lon += 30) {
          const pts = [];
          for (let lat = -90; lat <= 90; lat += 12) pts.push(project(lat, lon));
          drawLine(pts);
        }
        ctx.strokeStyle = "rgba(34,211,238,0.25)";
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();
      }}
    />
  );
}

/* Particle Vortex / Galaxy — differential-rotation spiral on canvas */
function ParticleVortex() {
  return (
    <FullCanvas
      render={(ctx, w, h, _t, s) => {
        if (!s.parts || s.pw !== w) {
          const maxR = Math.min(w, h) * 0.42;
          const N = Math.min(420, Math.round((w * h) / 2200));
          s.parts = Array.from({ length: N }, () => {
            const arm = Math.floor(Math.random() * 3);
            const r = Math.pow(Math.random(), 0.6) * maxR;
            return { r, a: Math.random() * 0.5 + arm * ((Math.PI * 2) / 3) + r * 0.012 };
          });
          s.maxR = maxR;
          s.pw = w;
        }
        ctx.fillStyle = "rgba(2,6,23,0.25)";
        ctx.fillRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, s.maxR * 0.5);
        g.addColorStop(0, "rgba(196,181,253,0.5)");
        g.addColorStop(1, "rgba(196,181,253,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(cx, cy, s.maxR * 0.5, 0, Math.PI * 2);
        ctx.fill();
        for (const p of s.parts) {
          p.a += 0.6 / (p.r + 40);
          const x = cx + Math.cos(p.a) * p.r;
          const y = cy + Math.sin(p.a) * p.r * 0.5;
          ctx.globalAlpha = 0.3 + 0.7 * (1 - p.r / s.maxR);
          ctx.fillStyle = `hsl(${270 - (p.r / s.maxR) * 200}, 85%, 68%)`;
          ctx.beginPath();
          ctx.arc(x, y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Confetti Particle Burst — gravity + spin, re-firing on a loop */
function ConfettiBurst() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.init) {
          s.parts = [];
          s.last = -1;
          s.pal = ["#6366f1", "#f43f5e", "#10b981", "#f59e0b", "#0ea5e9", "#d946ef"];
          s.init = true;
        }
        if (t - s.last > 2.6) {
          s.last = t;
          const cx = w / 2, cy = h * 0.62;
          for (let i = 0; i < 120; i++)
            s.parts.push({
              x: cx, y: cy,
              vx: (Math.random() - 0.5) * 11,
              vy: -Math.random() * 13 - 4,
              rot: Math.random() * 6.28,
              vr: (Math.random() - 0.5) * 0.4,
              color: s.pal[i % 6],
              life: 1,
              w: 4 + Math.random() * 4,
              h: 2 + Math.random() * 3,
            });
        }
        for (const p of s.parts) {
          p.vy += 0.3; p.vx *= 0.99;
          p.x += p.vx; p.y += p.vy;
          p.rot += p.vr; p.life -= 0.008;
        }
        s.parts = s.parts.filter((p: any) => p.life > 0 && p.y < h + 20);
        ctx.clearRect(0, 0, w, h);
        for (const p of s.parts) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }}
    />
  );
}

/* Magnify Lens Distortion — clipped scaled redraw following the cursor */
function MagnifyLens() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        ctx.clearRect(0, 0, w, h);
        const gap = 26;
        const dots = (color: string) => {
          ctx.fillStyle = color;
          for (let y = gap; y < h; y += gap)
            for (let x = gap; x < w; x += gap) {
              ctx.beginPath();
              ctx.arc(x, y, 2.5, 0, Math.PI * 2);
              ctx.fill();
            }
        };
        const label = (color: string) => {
          ctx.fillStyle = color;
          ctx.font = "bold 44px sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText("ZOOM", w / 2, h / 2);
        };
        dots("#334155");
        label("#475569");
        const lx = s.mx >= 0 ? s.mx : w / 2 + Math.cos(t * 0.8) * w * 0.18;
        const ly = s.my >= 0 ? s.my : h / 2 + Math.sin(t * 0.8) * h * 0.18;
        const Rl = Math.min(w, h) * 0.22, zoom = 1.9;
        ctx.save();
        ctx.beginPath();
        ctx.arc(lx, ly, Rl, 0, Math.PI * 2);
        ctx.clip();
        ctx.fillStyle = "#0b1220";
        ctx.fillRect(lx - Rl, ly - Rl, Rl * 2, Rl * 2);
        ctx.translate(lx, ly);
        ctx.scale(zoom, zoom);
        ctx.translate(-lx, -ly);
        dots("#22d3ee");
        label("#67e8f9");
        ctx.restore();
        ctx.strokeStyle = "rgba(255,255,255,0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(lx, ly, Rl, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,0.15)";
        ctx.beginPath();
        ctx.arc(lx - Rl * 0.3, ly - Rl * 0.3, Rl * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }}
    />
  );
}

/* 3D Coverflow Gallery — arc of cards auto-cycling the active index */
function Coverflow3DGallery() {
  const colors = [
    "from-indigo-500 to-violet-600",
    "from-fuchsia-500 to-pink-600",
    "from-cyan-500 to-blue-600",
    "from-emerald-500 to-teal-600",
    "from-amber-500 to-orange-600",
  ];
  const [active, setActive] = useState(2);
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % colors.length), 1800);
    return () => clearInterval(id);
  }, [colors.length]);
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-slate-950" style={{ perspective: 1200 }}>
      <div className="relative h-44 w-44" style={{ transformStyle: "preserve-3d" }}>
        {colors.map((c, i) => {
          const off = i - active;
          return (
            <motion.div
              key={i}
              className={`absolute inset-0 grid place-items-center rounded-xl bg-gradient-to-br ${c} text-3xl font-bold text-white shadow-2xl ring-1 ring-white/20`}
              animate={{
                x: off * 120,
                z: -Math.abs(off) * 200,
                rotateY: Math.max(-55, Math.min(55, off * -45)),
                opacity: Math.abs(off) > 2 ? 0 : 1,
                scale: off === 0 ? 1 : 0.85,
              }}
              transition={{ type: "spring", stiffness: 200, damping: 26 }}
              style={{ transformStyle: "preserve-3d", zIndex: 10 - Math.abs(off) }}
            >
              {i + 1}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* Spotlight Tilt Card — tilt + pointer spotlight + hover glow */
function SpotlightTiltCard() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 150, damping: 15 });
  const ry = useSpring(0, { stiffness: 150, damping: 15 });
  const [p, setP] = useState({ x: 50, y: 50, on: false });
  return (
    <Center dark>
      <div style={{ perspective: 800 }}>
        <motion.div
          ref={ref}
          onMouseMove={(e) => {
            const r = ref.current!.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            ry.set((px - 0.5) * 20);
            rx.set(-(py - 0.5) * 20);
            setP({ x: px * 100, y: py * 100, on: true });
          }}
          onMouseLeave={() => { rx.set(0); ry.set(0); setP({ x: 50, y: 50, on: false }); }}
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className={`relative h-64 w-80 overflow-hidden rounded-2xl bg-slate-900 ring-1 transition-shadow ${p.on ? "shadow-[0_0_44px_rgba(99,102,241,0.45)] ring-indigo-400/60" : "ring-white/10"}`}
        >
          <div
            className="pointer-events-none absolute inset-0 transition-opacity"
            style={{ opacity: p.on ? 1 : 0, background: `radial-gradient(circle at ${p.x}% ${p.y}%, rgba(99,102,241,0.35), transparent 45%)` }}
          />
          <div className="relative flex h-full flex-col justify-end p-6" style={{ transform: "translateZ(40px)" }}>
            <Star className="mb-auto h-7 w-7 text-indigo-400" />
            <p className="text-xl font-bold text-white">Spotlight</p>
            <p className="mt-1 text-sm text-white/50">Hover to light the surface and border.</p>
          </div>
        </motion.div>
      </div>
    </Center>
  );
}

/* ---------- 3D & WebGL — categories batch (materials / post / physics / dataviz) ---------- */

/* PBR Material Spheres — metalness × roughness grid */
function PbrMaterialSpheres() {
  return (
    <Center dark>
      <div className="grid grid-cols-5 gap-3">
        {Array.from({ length: 25 }).map((_, i) => {
          const col = i % 5, row = Math.floor(i / 5);
          const rough = row / 4, metal = col / 4;
          const hi = Math.round(18 + rough * 46);
          const baseL = Math.round(72 - metal * 46);
          return (
            <div
              key={i}
              className="h-11 w-11 rounded-full"
              style={{
                background: `radial-gradient(circle at 34% 30%, hsl(230 30% ${Math.round(88 - rough * 34)}%), hsl(230 42% ${baseL}%) ${hi}%, hsl(230 46% ${Math.round(baseL * 0.5)}%) 100%)`,
                boxShadow: "inset -3px -3px 6px rgba(0,0,0,0.4)",
              }}
            />
          );
        })}
      </div>
    </Center>
  );
}

/* Glass / Refraction Material — frosted orb over moving color blobs */
function GlassRefractionMaterial() {
  const blobs = [
    { c: "bg-fuchsia-500", l: "8%", t: "20%", dx: 60, dy: 40 },
    { c: "bg-cyan-400", l: "55%", t: "12%", dx: -50, dy: 60 },
    { c: "bg-amber-400", l: "34%", t: "55%", dx: 44, dy: -50 },
  ];
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-slate-900">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute h-40 w-40 rounded-full ${b.c} blur-2xl`}
          style={{ left: b.l, top: b.t, opacity: 0.7 }}
          animate={{ x: [0, b.dx, 0], y: [0, b.dy, 0] }}
          transition={{ duration: 7 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="relative h-44 w-44 rounded-full bg-white/10 shadow-2xl ring-1 ring-white/40 backdrop-blur-md">
        <div className="absolute left-6 top-5 h-10 w-16 rounded-full bg-white/40 blur-md" />
        <div className="absolute inset-0 rounded-full" style={{ boxShadow: "inset 8px 8px 20px rgba(255,255,255,0.25), inset -10px -10px 24px rgba(0,0,0,0.3)" }} />
      </div>
    </div>
  );
}

/* Three-Point Lighting Rig — lit sphere + key/fill/rim markers */
function ThreePointLighting() {
  const lights = [
    { l: "Key", c: "#fde047", pos: "left-3 top-6" },
    { l: "Fill", c: "#60a5fa", pos: "right-3 top-12" },
    { l: "Rim", c: "#f0abfc", pos: "bottom-5 left-1/2 -translate-x-1/2" },
  ];
  return (
    <Center dark>
      <div className="relative grid h-64 w-64 place-items-center">
        <div
          className="h-36 w-36 rounded-full"
          style={{ background: "radial-gradient(circle at 32% 28%, #fff, #6366f1 38%, #1e1b4b 78%, #0b1020 100%)", boxShadow: "0 0 32px rgba(99,102,241,0.3)" }}
        />
        {lights.map((x, i) => (
          <motion.div
            key={i}
            className={`absolute ${x.pos} flex flex-col items-center gap-1`}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
          >
            <div className="h-3 w-3 rounded-full" style={{ background: x.c, boxShadow: `0 0 12px ${x.c}` }} />
            <span className="text-[10px] text-white/50">{x.l}</span>
          </motion.div>
        ))}
      </div>
    </Center>
  );
}

/* Toon / Cel Shading — hard-banded sphere with ink outline */
function ToonOutlineShading() {
  return (
    <Center dark>
      <div
        className="h-40 w-40 rounded-full"
        style={{
          background: "radial-gradient(circle at 35% 30%, #c7d2fe 0 30%, #818cf8 30% 55%, #4f46e5 55% 78%, #312e81 78% 100%)",
          border: "4px solid #0b1020",
          boxShadow: "0 0 0 2px #0b1020, 0 14px 30px rgba(0,0,0,0.5)",
        }}
      />
    </Center>
  );
}

/* Bloom / Glow — pulsing emissive orbs with heavy glow */
function BloomGlowPipeline() {
  const items = [
    { c: "#22d3ee", l: "26%", t: "34%" },
    { c: "#f0abfc", l: "60%", t: "28%" },
    { c: "#a3e635", l: "46%", t: "60%" },
  ];
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-black">
      {items.map((x, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ left: x.l, top: x.t }}
          animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.12, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.5 }}
        >
          <div className="h-16 w-16 rounded-full" style={{ background: x.c, boxShadow: `0 0 40px 12px ${x.c}, 0 0 90px 30px ${x.c}` }} />
        </motion.div>
      ))}
      <span className="relative text-2xl font-bold text-white" style={{ textShadow: "0 0 18px #fff, 0 0 42px #67e8f9" }}>BLOOM</span>
    </div>
  );
}

/* Depth of Field / Tilt-Shift — focal band sharp, rows blur with distance */
function DepthOfFieldTiltShift() {
  const rows = [0, 1, 2, 3, 4, 5, 6];
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-slate-900">
      <div className="flex flex-col gap-3">
        {rows.map((r) => (
          <div key={r} className="flex gap-3" style={{ filter: `blur(${Math.abs(r - 3) * 1.6}px)`, opacity: 1 - Math.abs(r - 3) * 0.07 }}>
            {Array.from({ length: 9 }).map((_, c) => (
              <div key={c} className="h-6 w-6 rounded" style={{ background: `hsl(${200 + c * 12} 70% 60%)` }} />
            ))}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-12 -translate-y-1/2 ring-1 ring-white/20" />
    </div>
  );
}

/* Chromatic Aberration — auto-animated RGB split */
function ChromaticAberrationPost() {
  return (
    <Center dark>
      <div className="relative grid h-40 w-full max-w-md place-items-center">
        {[
          { c: "#22d3ee", dir: 1 },
          { c: "#f43f5e", dir: -1 },
        ].map((x, i) => (
          <motion.span
            key={i}
            className="absolute text-5xl font-extrabold tracking-tight"
            style={{ color: x.c, mixBlendMode: "screen" }}
            animate={{ x: [x.dir * 2, x.dir * 8, x.dir * 2] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            CHROMA
          </motion.span>
        ))}
        <span className="text-5xl font-extrabold tracking-tight text-white" style={{ mixBlendMode: "screen" }}>CHROMA</span>
      </div>
    </Center>
  );
}

/* Pixelation / Mosaic — low-res buffer with animated cell count */
function PixelationShader() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0, t = 0;
    const draw = () => {
      t += 0.02;
      const cells = Math.round(8 + (Math.sin(t) * 0.5 + 0.5) * 34);
      c.width = cells;
      c.height = cells;
      for (let y = 0; y < cells; y++)
        for (let x = 0; x < cells; x++) {
          const hue = ((x / cells) * 120 + (y / cells) * 120 + t * 30) % 360;
          ctx.fillStyle = `hsl(${hue} 70% 55%)`;
          ctx.fillRect(x, y, 1, 1);
        }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-slate-950">
      <canvas ref={ref} className="h-72 w-72 rounded-lg" style={{ imageRendering: "pixelated" }} />
    </div>
  );
}

/* Cloth / Flag Simulation — Verlet grid pinned on the left, wind */
function ClothFlagSimulation() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.init || s.pw !== w) {
          const cols = 16, rows = 11;
          const spacing = Math.min(w / (cols + 5), h / (rows + 5));
          const ox = w * 0.26, oy = h * 0.26;
          s.cols = cols; s.rows = rows; s.spacing = spacing;
          s.pts = [];
          for (let y = 0; y < rows; y++)
            for (let x = 0; x < cols; x++) {
              const px = ox + x * spacing, py = oy + y * spacing;
              s.pts.push({ x: px, y: py, px, py, pin: x === 0 });
            }
          s.init = true; s.pw = w;
        }
        const { cols, rows, spacing, pts } = s;
        const idx = (x: number, y: number) => y * cols + x;
        const grav = 0.16, wind = Math.sin(t * 1.5) * 0.5 + 0.32;
        for (const p of pts) {
          if (p.pin) continue;
          const vx = (p.x - p.px) * 0.98, vy = (p.y - p.py) * 0.98;
          p.px = p.x; p.py = p.y;
          p.x += vx + wind; p.y += vy + grav;
        }
        const relax = (a: any, b: any) => {
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          const k = (d - spacing) / d / 2, mx = dx * k, my = dy * k;
          if (!a.pin) { a.x += mx; a.y += my; }
          if (!b.pin) { b.x -= mx; b.y -= my; }
        };
        for (let it = 0; it < 4; it++)
          for (let y = 0; y < rows; y++)
            for (let x = 0; x < cols; x++) {
              if (x < cols - 1) relax(pts[idx(x, y)], pts[idx(x + 1, y)]);
              if (y < rows - 1) relax(pts[idx(x, y)], pts[idx(x, y + 1)]);
            }
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(129,140,248,0.6)";
        ctx.lineWidth = 1;
        for (let y = 0; y < rows; y++)
          for (let x = 0; x < cols; x++) {
            const p = pts[idx(x, y)];
            if (x < cols - 1) { const q = pts[idx(x + 1, y)]; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
            if (y < rows - 1) { const q = pts[idx(x, y + 1)]; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
          }
      }}
    />
  );
}

/* Smoke / Fluid — rising dye particles on a curl-ish field */
function SmokeFluidSim() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.init) { s.ps = []; s.init = true; }
        if (s.ps.length < 260)
          for (let i = 0; i < 3; i++)
            s.ps.push({ x: w / 2 + (Math.random() - 0.5) * 40, y: h * 0.85, vx: 0, vy: 0, life: 1, hue: 200 + Math.random() * 60 });
        ctx.fillStyle = "rgba(2,6,23,0.12)";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        for (const p of s.ps) {
          const ang = Math.sin(p.x * 0.01 + t) * 1.5 + Math.cos(p.y * 0.01 - t) * 1.5;
          p.vx += Math.cos(ang) * 0.05;
          p.vy += -0.06 + Math.sin(ang) * 0.04;
          p.vx *= 0.96; p.vy *= 0.96;
          p.x += p.vx; p.y += p.vy; p.life -= 0.006;
          ctx.fillStyle = `hsla(${p.hue},80%,60%,${p.life * 0.18})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 8 * (1 - p.life) + 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalCompositeOperation = "source-over";
        s.ps = s.ps.filter((p: any) => p.life > 0 && p.y > -20);
      }}
    />
  );
}

/* GPGPU Flow-Field — particles streaming along a noise current */
function GpgpuFlowField() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.init || s.pw !== w) {
          const N = Math.min(900, Math.round((w * h) / 700));
          s.ps = Array.from({ length: N }, () => ({ x: Math.random() * w, y: Math.random() * h }));
          s.init = true; s.pw = w;
        }
        ctx.fillStyle = "rgba(2,6,23,0.08)";
        ctx.fillRect(0, 0, w, h);
        for (const p of s.ps) {
          const a = (Math.sin(p.x * 0.008 + t * 0.3) + Math.cos(p.y * 0.008 - t * 0.2)) * Math.PI;
          p.x += Math.cos(a) * 1.4;
          p.y += Math.sin(a) * 1.4;
          if (p.x < 0) p.x += w; if (p.x > w) p.x -= w;
          if (p.y < 0) p.y += h; if (p.y > h) p.y -= h;
          const hue = (((a * 40 + t * 20) % 360) + 360) % 360;
          ctx.fillStyle = `hsla(${hue},80%,65%,0.5)`;
          ctx.fillRect(p.x, p.y, 1.4, 1.4);
        }
      }}
    />
  );
}

/* Rigid-Body Stack — boxes fall, bounce, and settle into a pile */
function RigidBodyStack() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        const floor = h - 14;
        const bw = Math.min(64, w * 0.22), bh = bw * 0.5;
        if (!s.init) { s.boxes = []; s.stackTop = floor; s.last = -1; s.falling = null; s.n = 0; s.pal = ["#6366f1", "#f43f5e", "#10b981", "#f59e0b", "#0ea5e9", "#d946ef"]; s.init = true; }
        if (!s.falling && t - s.last > 0.7) {
          s.last = t;
          if (s.stackTop < h * 0.32) { s.boxes = []; s.stackTop = floor; }
          s.falling = { x: w / 2 + (Math.random() - 0.5) * 20, y: -bh, vy: 0, color: s.pal[s.n % 6] };
          s.n++;
        }
        if (s.falling) {
          s.falling.vy += 0.6;
          s.falling.y += s.falling.vy;
          const landY = s.stackTop - bh;
          if (s.falling.y >= landY) {
            s.falling.y = landY;
            if (s.falling.vy > 3) s.falling.vy *= -0.32;
            else { s.boxes.push({ x: s.falling.x, y: landY, color: s.falling.color }); s.stackTop = landY; s.falling = null; }
          }
        }
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#1e293b";
        ctx.fillRect(0, floor, w, h - floor);
        const roundRect = (x: number, y: number, wd: number, ht: number, r: number) => {
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.arcTo(x + wd, y, x + wd, y + ht, r);
          ctx.arcTo(x + wd, y + ht, x, y + ht, r);
          ctx.arcTo(x, y + ht, x, y, r);
          ctx.arcTo(x, y, x + wd, y, r);
          ctx.closePath();
        };
        const drawBox = (b: any) => {
          ctx.fillStyle = b.color;
          roundRect(b.x - bw / 2, b.y, bw, bh, 6);
          ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,0.16)";
          roundRect(b.x - bw / 2, b.y, bw, bh * 0.4, 6);
          ctx.fill();
        };
        for (const b of s.boxes) drawBox(b);
        if (s.falling) drawBox(s.falling);
      }}
    />
  );
}

/* 3D Bar Chart — isometric instanced bars growing in */
function BarChart3D() {
  const data = [5, 8, 4, 9, 6, 7, 3, 8, 5, 6, 9, 4];
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-slate-950" style={{ perspective: 700 }}>
      <motion.div
        className="flex items-end gap-2"
        style={{ rotateX: 54, transformStyle: "preserve-3d" }}
        animate={{ rotateZ: [-6, 6, -6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        {data.map((v, i) => (
          <motion.div
            key={i}
            className="w-5 rounded-t-sm"
            style={{ height: v * 16, background: `hsl(${220 - v * 12} 75% 60%)`, transformOrigin: "bottom" }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.8, delay: i * 0.06, ease: "easeOut" }}
          />
        ))}
      </motion.div>
    </div>
  );
}

/* 3D Scatter / Point Cloud — rotating colored clusters */
function ScatterPointCloudViz() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.pts) {
          const clusters = [
            { cx: -0.4, cy: 0.2, cz: 0, col: "#22d3ee" },
            { cx: 0.4, cy: -0.1, cz: 0.3, col: "#f0abfc" },
            { cx: 0, cy: 0.4, cz: -0.3, col: "#a3e635" },
          ];
          s.pts = [];
          for (const cl of clusters)
            for (let i = 0; i < 140; i++)
              s.pts.push({ x: cl.cx + (Math.random() - 0.5) * 0.5, y: cl.cy + (Math.random() - 0.5) * 0.5, z: cl.cz + (Math.random() - 0.5) * 0.5, col: cl.col });
        }
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.34;
        const a = t * 0.3, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(0.4), st = Math.sin(0.4);
        const proj = s.pts.map((p: any) => {
          const x = p.x * ca - p.z * sa, z = p.x * sa + p.z * ca;
          const y = p.y * ct - z * st, z2 = p.y * st + z * ct;
          return { sx: cx + x * R, sy: cy + y * R, depth: (z2 + 1) / 2, col: p.col };
        });
        proj.sort((m: any, n: any) => m.depth - n.depth);
        for (const p of proj) {
          ctx.globalAlpha = 0.25 + p.depth * 0.75;
          ctx.fillStyle = p.col;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 1 + p.depth * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* 3D Force Network — rotating nodes + edges */
function NetworkGraph3D() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.nodes) {
          const N = 14;
          const pal = ["#6366f1", "#22d3ee", "#f0abfc"];
          s.nodes = Array.from({ length: N }, () => {
            let x = 0, y = 0, z = 0;
            do { x = Math.random() * 2 - 1; y = Math.random() * 2 - 1; z = Math.random() * 2 - 1; } while (x * x + y * y + z * z > 1);
            return { x, y, z, col: pal[Math.floor(Math.random() * 3)] };
          });
          s.edges = [];
          for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (Math.random() < 0.18) s.edges.push([i, j]);
        }
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.32;
        const a = t * 0.3, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(0.35), st = Math.sin(0.35);
        const P = s.nodes.map((p: any) => {
          const x = p.x * ca - p.z * sa, z = p.x * sa + p.z * ca;
          const y = p.y * ct - z * st, z2 = p.y * st + z * ct;
          return { sx: cx + x * R, sy: cy + y * R, depth: (z2 + 1) / 2, col: p.col };
        });
        ctx.strokeStyle = "rgba(148,163,184,0.3)";
        ctx.lineWidth = 1;
        for (const [i, j] of s.edges) {
          ctx.globalAlpha = 0.15 + Math.min(P[i].depth, P[j].depth) * 0.5;
          ctx.beginPath();
          ctx.moveTo(P[i].sx, P[i].sy);
          ctx.lineTo(P[j].sx, P[j].sy);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
        const order = P.map((_: any, i: number) => i).sort((m: number, n: number) => P[m].depth - P[n].depth);
        for (const i of order) {
          const p = P[i];
          ctx.globalAlpha = 0.4 + p.depth * 0.6;
          ctx.fillStyle = p.col;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2 + p.depth * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Heightmap Terrain — colored surface in perspective */
function TerrainHeightmapViz() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const COLS = 30, ROWS = 20;
        const cx = w / 2, horizon = h * 0.3;
        for (let r = 0; r < ROWS; r++) {
          const scale = 0.35 + (r / ROWS) * 1.2;
          for (let c = 0; c < COLS; c++) {
            const hgt = Math.sin(c * 0.4 + t * 0.8) * Math.cos(r * 0.5 - t * 0.5);
            const x = cx + (c - (COLS - 1) / 2) * ((w * 0.95) / COLS) * scale;
            const y = horizon + (r / ROWS) * (h * 0.62) - hgt * 10 * scale;
            const v = (hgt + 1) / 2;
            ctx.globalAlpha = 0.5 + (r / ROWS) * 0.5;
            ctx.fillStyle = `hsl(${220 - v * 200} 75% ${35 + v * 35}%)`;
            ctx.fillRect(x, y, 3.4 * scale, 3.4 * scale);
          }
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* ---------- 3D & WebGL — categories batch 2 (generative / procedural / spatial) ---------- */

function drawTreeBranch(ctx: CanvasRenderingContext2D, x: number, y: number, len: number, angle: number, depth: number, sway: number) {
  if (depth <= 0) return;
  const x2 = x + Math.cos(angle) * len, y2 = y + Math.sin(angle) * len;
  ctx.lineWidth = Math.max(1, depth * 0.6);
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  const a = 0.4 + sway;
  drawTreeBranch(ctx, x2, y2, len * 0.74, angle - a, depth - 1, sway);
  drawTreeBranch(ctx, x2, y2, len * 0.74, angle + a, depth - 1, sway);
}

const VOX_PAL = [
  { top: "#3b82f6", left: "#2563eb", right: "#1d4ed8" },
  { top: "#22c55e", left: "#16a34a", right: "#15803d" },
  { top: "#a8a29e", left: "#78716c", right: "#57534e" },
];
function drawIsoCube(ctx: CanvasRenderingContext2D, x: number, y: number, ew: number, eh: number, ch: number, pal: { top: string; left: string; right: string }) {
  ctx.fillStyle = pal.top;
  ctx.beginPath(); ctx.moveTo(x, y - eh); ctx.lineTo(x + ew, y); ctx.lineTo(x, y + eh); ctx.lineTo(x - ew, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = pal.left;
  ctx.beginPath(); ctx.moveTo(x - ew, y); ctx.lineTo(x, y + eh); ctx.lineTo(x, y + eh + ch); ctx.lineTo(x - ew, y + ch); ctx.closePath(); ctx.fill();
  ctx.fillStyle = pal.right;
  ctx.beginPath(); ctx.moveTo(x + ew, y); ctx.lineTo(x, y + eh); ctx.lineTo(x, y + eh + ch); ctx.lineTo(x + ew, y + ch); ctx.closePath(); ctx.fill();
}

/* Mandelbrot Fractal Zoom — per-pixel iteration, looping zoom */
function MandelbrotFractal() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 132, H = 92;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    const cxC = -0.743643887, cyC = 0.131825904;
    let raf = 0, t = 0;
    const frame = () => {
      t += 0.012;
      if (t > 14) t = 0;
      const scale = 3.0 * Math.exp(-t * 0.25);
      const maxI = Math.min(160, 60 + Math.floor(t * 12));
      for (let py = 0; py < H; py++)
        for (let px = 0; px < W; px++) {
          const x0 = cxC + (px / W - 0.5) * scale * (W / H);
          const y0 = cyC + (py / H - 0.5) * scale;
          let x = 0, y = 0, i = 0;
          while (x * x + y * y <= 4 && i < maxI) { const xt = x * x - y * y + x0; y = 2 * x * y + y0; x = xt; i++; }
          const idx = (py * W + px) * 4;
          if (i >= maxI) { d[idx] = 4; d[idx + 1] = 6; d[idx + 2] = 14; }
          else {
            const mu = (i - Math.log2(Math.log2(Math.max(x * x + y * y, 1.0001)))) * 0.12;
            d[idx] = Math.floor(128 + 127 * Math.cos(3 + mu));
            d[idx + 1] = Math.floor(128 + 127 * Math.cos(3 + mu + 0.6));
            d[idx + 2] = Math.floor(128 + 127 * Math.cos(3 + mu + 1.0));
          }
          d[idx + 3] = 255;
        }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/* Conway's Game of Life — toroidal grid, decoupled tick */
function GameOfLife() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        const cell = 11;
        const cols = Math.max(8, Math.floor(w / cell)), rows = Math.max(8, Math.floor(h / cell));
        if (!s.init || s.cols !== cols || s.rows !== rows) {
          s.cols = cols; s.rows = rows;
          s.cur = Uint8Array.from({ length: cols * rows }, () => (Math.random() < 0.3 ? 1 : 0));
          s.next = new Uint8Array(cols * rows);
          s.last = t; s.gen = 0; s.init = true;
        }
        if (t - s.last > 0.085) {
          s.last = t;
          const { cur, next, cols: C, rows: R } = s;
          for (let y = 0; y < R; y++)
            for (let x = 0; x < C; x++) {
              let n = 0;
              for (let dy = -1; dy <= 1; dy++)
                for (let dx = -1; dx <= 1; dx++) {
                  if (!dx && !dy) continue;
                  n += cur[((y + dy + R) % R) * C + ((x + dx + C) % C)];
                }
              const a = cur[y * C + x];
              next[y * C + x] = (a && (n === 2 || n === 3)) || (!a && n === 3) ? 1 : 0;
            }
          s.cur = next; s.next = cur; s.gen++;
          if (s.gen > 380) { s.cur = Uint8Array.from({ length: C * R }, () => (Math.random() < 0.3 ? 1 : 0)); s.gen = 0; }
        }
        ctx.fillStyle = "#020617";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#34d399";
        const { cur, cols: C, rows: R } = s;
        for (let y = 0; y < R; y++)
          for (let x = 0; x < C; x++)
            if (cur[y * C + x]) ctx.fillRect(x * cell + 1, y * cell + 1, cell - 2, cell - 2);
      }}
    />
  );
}

/* L-System Fractal Plant — recursive branching tree, wind sway */
function LsystemTree() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "#a3e635";
        ctx.globalAlpha = 0.85;
        drawTreeBranch(ctx, w / 2, h * 0.95, Math.min(w, h) * 0.16, -Math.PI / 2, 9, Math.sin(t * 0.9) * 0.06);
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Audio-Reactive Visualizer — faux FFT spectrum bars */
function AudioReactiveBars() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const n = 40, bw = w / n;
        const beat = 0.5 + 0.5 * Math.sin(t * 4);
        for (let i = 0; i < n; i++) {
          const f = i / n;
          const v = Math.abs(Math.sin(i * 0.5 + t * 3) * Math.cos(i * 0.13 - t * 2)) * (1 - f * 0.55) * (0.55 + 0.45 * beat);
          const bh = v * h * 0.85;
          ctx.fillStyle = `hsl(${f * 300} 80% 60%)`;
          ctx.fillRect(i * bw + 1, h - bh, bw - 2, bh);
        }
      }}
    />
  );
}

/* Parametric Torus Knot — (p,q) curve swept as a depth-shaded tube */
function TorusKnot() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.pts) {
          const N = 300, p = 2, q = 3;
          s.pts = Array.from({ length: N }, (_, i) => {
            const u = (i / N) * Math.PI * 2, r = 2 + Math.cos(q * u);
            return { x: Math.cos(p * u) * r, y: Math.sin(p * u) * r, z: Math.sin(q * u) };
          });
        }
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.13;
        const a = t * 0.4, ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(0.5), st = Math.sin(0.5);
        const P = s.pts.map((pt: any) => {
          const x = pt.x * ca - pt.z * sa, z = pt.x * sa + pt.z * ca;
          const y = pt.y * ct - z * st, z2 = pt.y * st + z * ct;
          return { x: cx + x * R, y: cy + y * R, depth: (z2 + 3) / 6 };
        });
        for (let i = 0; i < P.length; i++) {
          const a1 = P[i], b = P[(i + 1) % P.length], dp = a1.depth;
          ctx.strokeStyle = `hsl(${260 - dp * 60} 80% ${40 + dp * 40}%)`;
          ctx.lineWidth = 2 + dp * 5;
          ctx.beginPath();
          ctx.moveTo(a1.x, a1.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }}
    />
  );
}

/* Voxel Terrain — isometric noise blocks, color-banded by height */
function VoxelTerrain() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const N = 12, ew = Math.min(w, h) * 0.05, eh = ew * 0.5;
        const cx = w / 2, cy = h * 0.3;
        const cells: { gx: number; gz: number; hh: number }[] = [];
        for (let gx = 0; gx < N; gx++)
          for (let gz = 0; gz < N; gz++) {
            const hgt = (Math.sin(gx * 0.6 + t * 0.5) + Math.cos(gz * 0.6 - t * 0.4)) * 0.5 + 1;
            cells.push({ gx, gz, hh: Math.floor(hgt * 3) });
          }
        cells.sort((a, b) => a.gx + a.gz - (b.gx + b.gz));
        for (const c of cells) {
          const colH = 6 + c.hh * 5;
          const ix = cx + (c.gx - c.gz) * ew;
          const iy = cy + (c.gx + c.gz) * eh - colH;
          const pal = VOX_PAL[c.hh < 2 ? 0 : c.hh < 4 ? 1 : 2];
          drawIsoCube(ctx, ix, iy, ew, eh, colH, pal);
        }
      }}
    />
  );
}

/* Noise-Displaced Plane — filled, shaded surface rolling in perspective */
function NoiseDisplacedPlane() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const COLS = 26, ROWS = 18, cx = w / 2, horizon = h * 0.32;
        const proj = (c: number, r: number) => {
          const scale = 0.35 + (r / ROWS) * 1.2;
          const hgt = Math.sin(c * 0.45 + t * 0.7) * Math.cos(r * 0.5 - t * 0.5);
          return { x: cx + (c - (COLS - 1) / 2) * ((w * 0.95) / COLS) * scale, y: horizon + (r / ROWS) * (h * 0.62) - hgt * 12 * scale, v: (hgt + 1) / 2 };
        };
        for (let r = 0; r < ROWS - 1; r++)
          for (let c = 0; c < COLS - 1; c++) {
            const a = proj(c, r), b = proj(c + 1, r), d = proj(c + 1, r + 1), e = proj(c, r + 1);
            const v = (a.v + d.v) / 2;
            ctx.fillStyle = `hsl(${250 - v * 200} 70% ${30 + v * 40}%)`;
            ctx.globalAlpha = 0.6 + (r / ROWS) * 0.4;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(d.x, d.y); ctx.lineTo(e.x, e.y);
            ctx.closePath();
            ctx.fill();
          }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Lathe-Revolved Vase — stacked ellipses from a profile, turning sheen */
function LatheVase() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cyTop = h * 0.2, vh = h * 0.6, RW = Math.min(w, h) * 0.5;
        const prof = (u: number) => 0.18 + 0.32 * Math.sin(u * Math.PI * 0.95 + 0.2) + 0.06 * Math.sin(u * 6);
        const M = 44, light = 0.5 + 0.5 * Math.cos(t * 0.5);
        for (let i = 0; i < M; i++) {
          const u = i / (M - 1), rad = prof(u) * RW, yy = cyTop + (1 - u) * vh;
          ctx.strokeStyle = `hsl(28 55% ${38 + u * 16 + light * 14}%)`;
          ctx.lineWidth = vh / M + 1.5;
          ctx.beginPath();
          ctx.ellipse(cx, yy, rad, rad * 0.28, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }}
    />
  );
}

/* WebXR Stereo VR Scene — two synchronized eyes in a headset frame */
function StereoVrView() {
  const size = 70, tz = size / 2;
  const faces = [
    `rotateY(0deg) translateZ(${tz}px)`,
    `rotateY(90deg) translateZ(${tz}px)`,
    `rotateY(180deg) translateZ(${tz}px)`,
    `rotateY(-90deg) translateZ(${tz}px)`,
    `rotateX(90deg) translateZ(${tz}px)`,
    `rotateX(-90deg) translateZ(${tz}px)`,
  ];
  const Eye = () => (
    <div className="relative grid h-44 w-44 place-items-center overflow-hidden rounded-[44%] bg-gradient-to-b from-indigo-950 via-slate-900 to-black ring-1 ring-white/10" style={{ perspective: 400 }}>
      <motion.div
        style={{ width: size, height: size, position: "relative", transformStyle: "preserve-3d" }}
        animate={{ rotateX: 360, rotateY: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        {faces.map((f, i) => (
          <div key={i} className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-indigo-600 ring-1 ring-white/20" style={{ transform: f, opacity: 0.9 }} />
        ))}
      </motion.div>
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 0 40px rgba(0,0,0,0.7)" }} />
    </div>
  );
  return (
    <div className="relative grid min-h-dvh w-full place-items-center bg-slate-950">
      <div className="flex gap-2 rounded-3xl bg-black/60 p-3 ring-1 ring-white/10">
        <Eye />
        <Eye />
      </div>
      <p className="absolute bottom-6 text-xs text-white/40">stereo VR view</p>
    </div>
  );
}

/* Floating Spatial UI Panel — frosted glass, parallax, contact shadow */
function SpatialUiPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(-6, { stiffness: 120, damping: 14 });
  const ry = useSpring(-10, { stiffness: 120, damping: 14 });
  const [pos, setPos] = useState({ x: 50, y: 30 });
  return (
    <div
      ref={ref}
      className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-gradient-to-br from-slate-800 via-indigo-900 to-slate-900"
      style={{ perspective: 1000 }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 20 - 10);
        rx.set(-(py - 0.5) * 20 - 2);
        setPos({ x: px * 100, y: py * 100 });
      }}
      onMouseLeave={() => { rx.set(-6); ry.set(-10); setPos({ x: 50, y: 30 }); }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative w-72 rounded-3xl bg-white/10 p-6 shadow-2xl ring-1 ring-white/30 backdrop-blur-xl">
        <div style={{ transform: "translateZ(50px)" }}>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/40"><Star className="h-6 w-6 text-white" /></div>
            <div>
              <p className="font-semibold text-white">Now Playing</p>
              <p className="text-xs text-white/60">Spatial Mix</p>
            </div>
          </div>
          <div className="mt-5 h-1.5 w-full rounded-full bg-white/20"><div className="h-full w-2/3 rounded-full bg-white" /></div>
          <div className="mt-4 flex justify-center gap-4">
            <div className="h-9 w-9 rounded-full bg-white/15" />
            <div className="h-9 w-9 rounded-full bg-white/30" />
            <div className="h-9 w-9 rounded-full bg-white/15" />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-3xl" style={{ background: `radial-gradient(circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.3), transparent 55%)` }} />
      </motion.div>
      <div className="mt-10 h-6 w-56 translate-y-5 rounded-[50%] bg-black/40 blur-xl" />
    </div>
  );
}

/* 360 Panorama Viewer — auto/cursor-panned looping landscape */
function Panorama360() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        const pan = (s.mx >= 0 ? (s.mx / w - 0.5) * 2 : 0) * w * 0.4 + t * 16;
        const horizon = h * 0.56;
        const sky = ctx.createLinearGradient(0, 0, 0, horizon);
        sky.addColorStop(0, "#1e3a8a");
        sky.addColorStop(1, "#7dd3fc");
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, horizon);
        const sunX = (((w * 0.5 - pan * 0.5) % (w * 1.5)) + w * 1.5) % (w * 1.5);
        ctx.fillStyle = "rgba(255,240,180,0.9)";
        ctx.beginPath();
        ctx.arc(sunX, horizon - 44, 22, 0, Math.PI * 2);
        ctx.fill();
        const ridge = (off: number, col: string, scale: number) => {
          ctx.fillStyle = col;
          const span = 120 * scale;
          const ph = ((pan * off) % span + span) % span;
          for (let x = -span; x < w + span; x += span) {
            const bx = x - ph;
            ctx.beginPath();
            ctx.moveTo(bx, horizon);
            ctx.lineTo(bx + span / 2, horizon - 70 * scale);
            ctx.lineTo(bx + span, horizon);
            ctx.closePath();
            ctx.fill();
          }
        };
        ridge(0.3, "#0e7490", 1.4);
        ridge(0.6, "#155e75", 1.0);
        ctx.fillStyle = "#0f766e";
        ctx.fillRect(0, horizon, w, h - horizon);
      }}
    />
  );
}

/* 3D Portal Window — framed parallax room you peer into */
function PortalWindow() {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useSpring(0, { stiffness: 120, damping: 16 });
  const ry = useSpring(0, { stiffness: 120, damping: 16 });
  const tx = useSpring(0, { stiffness: 120, damping: 16 });
  const ty = useSpring(0, { stiffness: 120, damping: 16 });
  return (
    <Center dark>
      <div
        ref={ref}
        className="relative h-72 w-64 overflow-hidden rounded-2xl ring-1 ring-white/15"
        style={{ perspective: 800 }}
        onMouseMove={(e) => {
          const r = ref.current!.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
          ry.set(px * 16); rx.set(-py * 16); tx.set(-px * 30); ty.set(-py * 30);
        }}
        onMouseLeave={() => { rx.set(0); ry.set(0); tx.set(0); ty.set(0); }}
      >
        <motion.div className="absolute inset-0" style={{ rotateX: rx, rotateY: ry, x: tx, y: ty, transformStyle: "preserve-3d" }}>
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-900 to-slate-900" style={{ transform: "translateZ(-300px) scale(1.6)" }} />
          <div className="absolute left-1/2 top-1/2 h-20 w-20 rounded-2xl bg-fuchsia-500/80 shadow-2xl" style={{ transform: "translate(-50%,-50%) translateZ(-150px)" }} />
          <div className="absolute bottom-8 left-6 h-12 w-12 rounded-full bg-cyan-400/80" style={{ transform: "translateZ(-60px)" }} />
          <div className="absolute right-5 top-10 grid h-10 w-10 place-items-center rounded-xl bg-amber-400" style={{ transform: "translateZ(20px)" }}><Star className="h-5 w-5 text-white" /></div>
        </motion.div>
        <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ boxShadow: "inset 0 0 44px rgba(0,0,0,0.7)" }} />
        <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] text-white/40">peek inside</p>
      </div>
    </Center>
  );
}

/* ---------- 3D & WebGL — subcategory fill batch ---------- */

/* Environment Map Reflection — chrome sphere mirroring a turning env */
function EnvironmentReflection() {
  return (
    <Center dark>
      <motion.div
        className="relative h-48 w-48 overflow-hidden rounded-full"
        style={{
          background: "linear-gradient(180deg, #bae6fd 0%, #38bdf8 30%, #0c4a6e 50%, #1e293b 52%, #475569 70%, #0f172a 100%)",
          boxShadow: "inset -12px -16px 30px rgba(0,0,0,0.6), inset 10px 10px 24px rgba(255,255,255,0.35), 0 24px 50px rgba(0,0,0,0.5)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute left-10 top-8 h-10 w-16 rounded-full bg-white/60 blur-md" />
      </motion.div>
    </Center>
  );
}

/* Color Grading / LUT — sweeping before/after grade divider */
function ColorGradeLut() {
  const Scene = ({ graded = false }: { graded?: boolean }) => (
    <div className="absolute inset-0" style={graded ? { filter: "contrast(1.15) saturate(1.35) sepia(0.25) hue-rotate(-12deg)" } : undefined}>
      <div className="absolute inset-0 bg-gradient-to-br from-sky-300 via-indigo-400 to-slate-700" />
      <div className="absolute left-[20%] top-[28%] h-24 w-24 rounded-full bg-amber-300" />
      <div className="absolute right-[16%] bottom-[20%] h-28 w-20 rounded-2xl bg-rose-400" />
      <div className="absolute bottom-[30%] left-[38%] h-16 w-40 rounded-xl bg-emerald-400" />
    </div>
  );
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-900">
      <Scene />
      <motion.div
        className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-white/80"
        animate={{ width: ["30%", "74%", "30%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative h-full w-screen"><Scene graded /></div>
      </motion.div>
      <div className="absolute left-4 top-4 text-xs font-medium text-white/70">graded</div>
      <div className="absolute right-4 top-4 text-xs font-medium text-white/70">raw</div>
    </div>
  );
}

/* Halftone Dots — dot grid sized by underlying brightness */
function HalftoneDots() {
  return (
    <FullCanvas
      dark={false}
      render={(ctx, w, h, t) => {
        ctx.fillStyle = "#f8fafc";
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#0f172a";
        const gap = 13;
        for (let y = gap / 2; y < h; y += gap)
          for (let x = gap / 2; x < w; x += gap) {
            const b = 0.5 + 0.5 * Math.sin(x * 0.02 + t) * Math.cos(y * 0.02 - t * 0.8);
            const r = (1 - b) * gap * 0.62;
            if (r > 0.3) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
          }
      }}
    />
  );
}

/* Spring Chain / Rope — Verlet chain swinging from a moving anchor */
function SpringChain() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.init || s.pw !== w) {
          const N = 18, rest = Math.min(w, h) * 0.035;
          s.pts = Array.from({ length: N }, (_, i) => ({ x: w / 2, y: h * 0.15 + i * rest, px: w / 2, py: h * 0.15 + i * rest }));
          s.rest = rest; s.init = true; s.pw = w;
        }
        const { pts, rest } = s;
        const ax = s.mx >= 0 ? s.mx : w / 2 + Math.sin(t * 1.3) * w * 0.18;
        const ay = s.my >= 0 ? s.my : h * 0.15;
        for (let i = 1; i < pts.length; i++) {
          const p = pts[i], vx = (p.x - p.px) * 0.99, vy = (p.y - p.py) * 0.99;
          p.px = p.x; p.py = p.y;
          p.x += vx; p.y += vy + 0.5;
        }
        pts[0].x = ax; pts[0].y = ay; pts[0].px = ax; pts[0].py = ay;
        for (let k = 0; k < 10; k++)
          for (let i = 0; i < pts.length - 1; i++) {
            const a = pts[i], b = pts[i + 1];
            const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, diff = (d - rest) / d / 2;
            if (i) { a.x += dx * diff; a.y += dy * diff; }
            b.x -= dx * diff; b.y -= dy * diff;
          }
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "#818cf8";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
        const e = pts[pts.length - 1];
        ctx.fillStyle = "#22d3ee";
        ctx.beginPath(); ctx.arc(e.x, e.y, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#a5b4fc";
        ctx.beginPath(); ctx.arc(pts[0].x, pts[0].y, 5, 0, Math.PI * 2); ctx.fill();
      }}
    />
  );
}

/* Globe Data Bars — rotating globe with value bars per city */
function GlobeDataBars() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.pts) {
          const M = 420;
          s.pts = Array.from({ length: M }, (_, i) => {
            const y = 1 - (i / (M - 1)) * 2, r = Math.sqrt(1 - y * y), phi = i * 2.399963229728653;
            return { x: Math.cos(phi) * r, y, z: Math.sin(phi) * r };
          });
          const onS = (lat: number, lon: number) => {
            const p = (90 - lat) * (Math.PI / 180), th = (lon + 180) * (Math.PI / 180);
            return { x: -Math.sin(p) * Math.cos(th), y: Math.cos(p), z: Math.sin(p) * Math.sin(th) };
          };
          const cities: [number, number, number][] = [[40, -74, 1], [51, 0, 0.7], [35, 139, 0.9], [-33, 151, 0.6], [1, 103, 0.8], [37, -122, 1], [-23, -46, 0.7], [55, 37, 0.6], [28, 77, 0.85]];
          s.bars = cities.map(([la, lo, v]) => ({ p: onS(la, lo), v }));
        }
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.32, a = t * 0.3, ca = Math.cos(a), sa = Math.sin(a);
        const rot = (p: any) => ({ x: p.x * ca - p.z * sa, y: p.y, z: p.x * sa + p.z * ca });
        for (const p of s.pts) {
          const q = rot(p), depth = (q.z + 1) / 2;
          ctx.globalAlpha = 0.1 + depth * 0.5;
          ctx.fillStyle = "#0ea5e9";
          ctx.beginPath(); ctx.arc(cx + q.x * R, cy + q.y * R, 0.5 + depth * 1.1, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        for (const b of s.bars) {
          const q = rot(b.p), depth = (q.z + 1) / 2, len = R * 0.5 * b.v;
          const bx = cx + q.x * R, by = cy + q.y * R, ox = cx + q.x * (R + len), oy = cy + q.y * (R + len);
          ctx.strokeStyle = `hsl(${50 - b.v * 50} 90% ${50 + depth * 10}%)`;
          ctx.lineWidth = 2 + depth * 2;
          ctx.globalAlpha = 0.4 + depth * 0.6;
          ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ox, oy); ctx.stroke();
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.arc(ox, oy, 1.5 + depth * 1.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Reaction-Diffusion — Gray-Scott solver, low-res upscaled */
function ReactionDiffusionSim() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 100, H = 66;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    let A = new Float32Array(W * H).fill(1), B = new Float32Array(W * H);
    let A2 = new Float32Array(W * H), B2 = new Float32Array(W * H);
    for (let y = (H >> 1) - 4; y < (H >> 1) + 4; y++) for (let x = (W >> 1) - 4; x < (W >> 1) + 4; x++) B[y * W + x] = 1;
    const Da = 1, Db = 0.5, feed = 0.0545, kill = 0.062;
    const ix = (x: number, y: number) => ((y + H) % H) * W + ((x + W) % W);
    let raf = 0;
    const step = () => {
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const i = y * W + x;
          const la = 0.2 * (A[ix(x - 1, y)] + A[ix(x + 1, y)] + A[ix(x, y - 1)] + A[ix(x, y + 1)]) + 0.05 * (A[ix(x - 1, y - 1)] + A[ix(x + 1, y - 1)] + A[ix(x - 1, y + 1)] + A[ix(x + 1, y + 1)]) - A[i];
          const lb = 0.2 * (B[ix(x - 1, y)] + B[ix(x + 1, y)] + B[ix(x, y - 1)] + B[ix(x, y + 1)]) + 0.05 * (B[ix(x - 1, y - 1)] + B[ix(x + 1, y - 1)] + B[ix(x - 1, y + 1)] + B[ix(x + 1, y + 1)]) - B[i];
          const a = A[i], b = B[i], r = a * b * b;
          A2[i] = a + (Da * la - r + feed * (1 - a));
          B2[i] = b + (Db * lb + r - (kill + feed) * b);
        }
      [A, A2] = [A2, A];
      [B, B2] = [B2, B];
    };
    const frame = () => {
      for (let st = 0; st < 8; st++) step();
      for (let i = 0; i < W * H; i++) {
        const v = Math.max(0, Math.min(1, B[i])), j = i * 4;
        d[j] = 20 + v * 40; d[j + 1] = 30 + v * 180; d[j + 2] = 60 + v * 180; d[j + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" style={{ filter: "saturate(1.2)" }} />
    </div>
  );
}

/* Flow-Field Ink Art — particles leaving accumulating trails */
function FlowFieldArt() {
  return (
    <FullCanvas
      render={(ctx, w, h, t, s) => {
        if (!s.init || s.pw !== w) {
          const N = Math.min(500, Math.round((w * h) / 1400)), cols = ["#22d3ee", "#f0abfc", "#fbbf24"];
          s.ps = Array.from({ length: N }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, c: cols[i % 3] }));
          ctx.fillStyle = "#0a0c14";
          ctx.fillRect(0, 0, w, h);
          s.init = true; s.pw = w;
        }
        ctx.fillStyle = "rgba(10,12,20,0.03)";
        ctx.fillRect(0, 0, w, h);
        for (const p of s.ps) {
          const a = (Math.sin(p.x * 0.004 + t * 0.1) + Math.cos(p.y * 0.004 - t * 0.1)) * Math.PI;
          const nx = p.x + Math.cos(a) * 1.6, ny = p.y + Math.sin(a) * 1.6;
          ctx.strokeStyle = p.c;
          ctx.globalAlpha = 0.35;
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(nx, ny); ctx.stroke();
          p.x = nx; p.y = ny;
          if (p.x < 0 || p.x > w || p.y < 0 || p.y > h) { p.x = Math.random() * w; p.y = Math.random() * h; }
        }
        ctx.globalAlpha = 1;
      }}
    />
  );
}

/* Animated Julia Set — per-pixel iteration, c orbiting over time */
function JuliaSet() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 140, H = 96;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    let raf = 0, t = 0;
    const frame = () => {
      t += 0.01;
      const cre = 0.7885 * Math.cos(t), cim = 0.7885 * Math.sin(t), scale = 3;
      for (let py = 0; py < H; py++)
        for (let px = 0; px < W; px++) {
          let zx = (px / W - 0.5) * scale * (W / H), zy = (py / H - 0.5) * scale, i = 0;
          const maxI = 140;
          while (zx * zx + zy * zy <= 4 && i < maxI) { const xt = zx * zx - zy * zy + cre; zy = 2 * zx * zy + cim; zx = xt; i++; }
          const j = (py * W + px) * 4;
          if (i >= maxI) { d[j] = 4; d[j + 1] = 6; d[j + 2] = 14; }
          else {
            const mu = (i - Math.log2(Math.log2(Math.max(zx * zx + zy * zy, 1.0001)))) * 0.15;
            d[j] = Math.floor(128 + 127 * Math.cos(2 + mu));
            d[j + 1] = Math.floor(128 + 127 * Math.cos(2 + mu + 0.5));
            d[j + 2] = Math.floor(128 + 127 * Math.cos(2 + mu + 1.0));
          }
          d[j + 3] = 255;
        }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/* SDF Metaballs — summed fields thresholded, blobs merging */
function SdfMetaballs() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const W = 120, H = 80;
    c.width = W;
    c.height = H;
    const img = ctx.createImageData(W, H);
    const d = img.data;
    const radii = [11, 9, 13, 8, 10];
    let raf = 0, t = 0;
    const frame = () => {
      t += 0.02;
      const bs = radii.map((r, i) => ({ x: W / 2 + Math.cos(t * 0.7 + i * 1.3) * (W * 0.3), y: H / 2 + Math.sin(t * 0.9 + i * 2.1) * (H * 0.3), r }));
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          let sum = 0;
          for (const b of bs) { const dx = x - b.x, dy = y - b.y; sum += (b.r * b.r) / (dx * dx + dy * dy + 1); }
          const j = (y * W + x) * 4;
          if (sum > 1) {
            const e = Math.min(1, (sum - 1) * 0.5);
            d[j] = 40 + e * 60; d[j + 1] = 120 + e * 120; d[j + 2] = 220 + e * 35; d[j + 3] = 255;
          } else { d[j] = 8; d[j + 1] = 11; d[j + 2] = 20; d[j + 3] = 255; }
        }
      ctx.putImageData(img, 0, 0);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-slate-950">
      <canvas ref={ref} className="absolute inset-0 h-full w-full" style={{ filter: "blur(1px)" }} />
    </div>
  );
}

/* Superformula Shape — morphing parametric silhouette */
function Supershape3d() {
  return (
    <FullCanvas
      render={(ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.32;
        const m = Math.floor(3 + (Math.sin(t * 0.2) * 0.5 + 0.5) * 9);
        const n1 = 0.3 + (Math.sin(t * 0.3) * 0.5 + 0.5) * 1.2;
        const n23 = 0.3 + (Math.cos(t * 0.25) * 0.5 + 0.5) * 1.5;
        const superR = (ang: number) => {
          const tt = (m * ang) / 4;
          const p = Math.pow(Math.abs(Math.cos(tt)), n23) + Math.pow(Math.abs(Math.sin(tt)), n23);
          return Math.pow(p, -1 / n1);
        };
        ctx.beginPath();
        for (let i = 0; i <= 240; i++) {
          const ang = (i / 240) * Math.PI * 2;
          let r = superR(ang);
          if (!isFinite(r)) r = 0;
          r = Math.min(r, 3);
          const x = cx + Math.cos(ang) * r * R * 0.5, y = cy + Math.sin(ang) * r * R * 0.5;
          i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.closePath();
        const grad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
        grad.addColorStop(0, "#22d3ee");
        grad.addColorStop(0.5, "#818cf8");
        grad.addColorStop(1, "#f0abfc");
        ctx.fillStyle = grad;
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = "#e0e7ff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }}
    />
  );
}

/* Hand-Tracking Pinch — thumb + index converge, object lifts */
function HandTrackingPinch() {
  return (
    <Center dark>
      <div className="relative h-56 w-72">
        <motion.div
          className="absolute left-1/2 h-12 w-12 -translate-x-1/2 rounded-xl bg-gradient-to-br from-fuchsia-500 to-indigo-600 shadow-xl"
          animate={{ top: ["55%", "30%", "55%"] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute h-5 w-5 rounded-full bg-cyan-400 ring-2 ring-white/40"
          style={{ left: "40%", top: "50%" }}
          animate={{ x: [-18, 6, -18], y: [18, -20, 18] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute h-5 w-5 rounded-full bg-cyan-400 ring-2 ring-white/40"
          style={{ left: "40%", top: "50%" }}
          animate={{ x: [18, -6, 18], y: [-18, -22, -18] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
        <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-xs text-white/40">pinch to grab</p>
      </div>
    </Center>
  );
}

/* AR Plane Placement — grid floor, reticle, placed spinning object */
function ArPlaneOverlay() {
  const size = 64, tz = size / 2;
  const faces = [
    `rotateY(0deg) translateZ(${tz}px)`,
    `rotateY(90deg) translateZ(${tz}px)`,
    `rotateY(180deg) translateZ(${tz}px)`,
    `rotateY(-90deg) translateZ(${tz}px)`,
    `rotateX(90deg) translateZ(${tz}px)`,
    `rotateX(-90deg) translateZ(${tz}px)`,
  ];
  return (
    <div className="relative grid min-h-dvh w-full place-items-center overflow-hidden bg-gradient-to-b from-slate-700 to-slate-900">
      <div className="absolute bottom-0 left-0 right-0 h-1/2 overflow-hidden" style={{ perspective: "200px" }}>
        <div
          className="absolute inset-0"
          style={{
            transform: "rotateX(60deg)",
            transformOrigin: "bottom",
            backgroundImage: "linear-gradient(rgba(34,211,238,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(34,211,238,0.3) 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>
      <div className="relative -mt-6" style={{ perspective: 400 }}>
        <motion.div
          style={{ width: size, height: size, position: "relative", transformStyle: "preserve-3d" }}
          animate={{ rotateY: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        >
          {faces.map((f, i) => (
            <div key={i} className="absolute inset-0 rounded bg-gradient-to-br from-indigo-400 to-fuchsia-600 ring-1 ring-white/20" style={{ transform: f }} />
          ))}
        </motion.div>
        <div className="mx-auto mt-3 h-3 w-16 rounded-[50%] bg-black/40 blur-md" />
      </div>
      <motion.div
        className="absolute"
        style={{ top: "64%" }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.6, repeat: Infinity }}
      >
        <div className="h-12 w-12 rounded-full border-2 border-emerald-400" />
      </motion.div>
      <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs text-white/50">tap to place</p>
    </div>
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
  "fresnel-glow-shader": FresnelGlowShader,
  "voronoi-cells-shader": VoronoiCellsShader,
  "exploded-view": ExplodedView,
  "globe-arcs": GlobeArcs,
  "particle-wave": ParticleWave,
  "cursor-repel-particles": CursorRepelParticles,
  "ripple-hover": RippleHover,
  "parallax-depth-scene": ParallaxDepthScene,
  "glass-depth-card": GlassDepthCard,
  "instanced-particles-sphere": InstancedParticlesSphere,
  "floating-3d-text": Floating3DText,
  "raymarched-sphere": RaymarchedSphere,
  "water-caustics-shader": WaterCausticsShader,
  "material-swatch-viewer": MaterialSwatchViewer,
  "grid-globe-wireframe": GridGlobeWireframe,
  "particle-vortex": ParticleVortex,
  "confetti-burst": ConfettiBurst,
  "magnify-lens": MagnifyLens,
  "coverflow-3d-gallery": Coverflow3DGallery,
  "spotlight-tilt-card": SpotlightTiltCard,
  "pbr-material-spheres": PbrMaterialSpheres,
  "glass-refraction-material": GlassRefractionMaterial,
  "three-point-lighting": ThreePointLighting,
  "toon-outline-shading": ToonOutlineShading,
  "bloom-glow-pipeline": BloomGlowPipeline,
  "depth-of-field-tilt-shift": DepthOfFieldTiltShift,
  "chromatic-aberration-post": ChromaticAberrationPost,
  "pixelation-shader": PixelationShader,
  "cloth-flag-simulation": ClothFlagSimulation,
  "smoke-fluid-sim": SmokeFluidSim,
  "gpgpu-flow-field": GpgpuFlowField,
  "rigid-body-stack": RigidBodyStack,
  "bar-chart-3d": BarChart3D,
  "scatter-point-cloud-viz": ScatterPointCloudViz,
  "network-graph-3d": NetworkGraph3D,
  "terrain-heightmap-viz": TerrainHeightmapViz,
  "mandelbrot-fractal": MandelbrotFractal,
  "game-of-life": GameOfLife,
  "lsystem-tree": LsystemTree,
  "audio-reactive-bars": AudioReactiveBars,
  "torus-knot": TorusKnot,
  "voxel-terrain": VoxelTerrain,
  "noise-displaced-plane": NoiseDisplacedPlane,
  "lathe-vase": LatheVase,
  "stereo-vr-view": StereoVrView,
  "spatial-ui-panel": SpatialUiPanel,
  "panorama-360": Panorama360,
  "portal-window": PortalWindow,
  "environment-reflection": EnvironmentReflection,
  "color-grade-lut": ColorGradeLut,
  "halftone-dots": HalftoneDots,
  "spring-chain": SpringChain,
  "globe-data-bars": GlobeDataBars,
  "reaction-diffusion-sim": ReactionDiffusionSim,
  "flow-field-art": FlowFieldArt,
  "julia-set": JuliaSet,
  "sdf-metaballs": SdfMetaballs,
  "supershape-3d": Supershape3d,
  "hand-tracking-pinch": HandTrackingPinch,
  "ar-plane-overlay": ArPlaneOverlay,
};
