import type { ReactNode } from "react";

/**
 * STYLE SCENES — one spec per design-style/aesthetic drives BOTH the card
 * thumbnail (compact) and the full live preview. Add a style by adding a spec
 * here; the thumbnail + preview + maps are generated automatically below.
 *
 * Pure JSX (no hooks/window) so thumbnails render cheaply in listings.
 */

type Spec = {
  /** canvas background + base font classes */
  page: string;
  /** the panel/card classes (use "bg-transparent" for background-led styles) */
  card: string;
  /** heading classes */
  title: string;
  /** short evocative heading word */
  sample: string;
  /** paragraph classes */
  body: string;
  /** button classes */
  button: string;
  /** optional absolutely-positioned background decoration */
  decoration?: ReactNode;
  /** full custom render (overrides the generic scene) */
  render?: (compact: boolean) => ReactNode;
};

const S = (s: Spec) => s;

// Small helpers for decorations
const Blob = ({ className }: { className: string }) => <div className={`absolute rounded-full blur-2xl ${className}`} />;

export const STYLE_SPECS: Record<string, Spec> = {
  /* ---------- Minimal & Functional ---------- */
  minimalism: S({
    page: "bg-white text-neutral-900",
    card: "bg-white",
    title: "font-medium tracking-tight text-neutral-900",
    sample: "Less, but better",
    body: "text-neutral-400",
    button: "rounded-full bg-neutral-900 text-white",
  }),
  "swiss-international": S({
    page: "bg-white text-black",
    card: "bg-white border-l-4 border-red-600 pl-4",
    title: "font-bold uppercase tracking-tight text-black",
    sample: "Helvetica",
    body: "text-neutral-500",
    button: "rounded-none bg-black text-white uppercase tracking-wide text-xs",
    decoration: <div className="absolute left-0 top-0 h-full w-px bg-black/10" />,
  }),
  monochrome: S({
    page: "bg-neutral-100 text-neutral-900",
    card: "bg-white border border-neutral-300 rounded-lg",
    title: "font-semibold text-neutral-900",
    sample: "Grayscale",
    body: "text-neutral-500",
    button: "rounded-md bg-neutral-800 text-white",
  }),
  "editorial-minimal": S({
    page: "bg-[#faf9f6] text-neutral-900 font-serif",
    card: "bg-transparent",
    title: "font-serif italic text-neutral-900",
    sample: "The Feature",
    body: "text-neutral-500 font-serif",
    button: "rounded-none border-b border-neutral-900 text-neutral-900",
  }),
  scandinavian: S({
    page: "bg-[#f3efe9] text-stone-800",
    card: "bg-white rounded-2xl",
    title: "font-medium text-stone-800",
    sample: "Hygge",
    body: "text-stone-400",
    button: "rounded-full bg-stone-800 text-[#f3efe9]",
  }),
  japandi: S({
    page: "bg-[#e7e1d6] text-[#4a443a]",
    card: "bg-[#f4f0e8] rounded-md border border-[#d8cfbd]",
    title: "font-light tracking-widest uppercase text-[#4a443a]",
    sample: "侘 Wabi",
    body: "text-[#9b9281]",
    button: "rounded-none bg-[#6b5d47] text-[#f4f0e8] tracking-widest text-xs uppercase",
  }),
  functionalism: S({
    page: "bg-[#ededed] text-neutral-900 font-sans",
    card: "bg-white rounded border border-neutral-200",
    title: "font-semibold text-neutral-900",
    sample: "As little design",
    body: "text-neutral-500",
    button: "rounded-sm bg-[#f5821f] text-white",
    decoration: <div className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#f5821f]" />,
  }),

  /* ---------- Flat & System ---------- */
  "flat-design": S({
    page: "bg-[#1abc9c] text-white",
    card: "bg-[#16a085] rounded-lg",
    title: "font-bold text-white",
    sample: "Flat",
    body: "text-white/80",
    button: "rounded-md bg-white text-[#16a085] font-semibold",
  }),
  material: S({
    page: "bg-[#fafafa] text-neutral-900",
    card: "bg-white rounded-lg shadow-[0_2px_6px_rgba(0,0,0,.18)]",
    title: "font-medium text-neutral-900",
    sample: "Material",
    body: "text-neutral-500",
    button: "rounded bg-[#6200ee] text-white uppercase tracking-wide text-xs shadow-md",
  }),
  fluent: S({
    page: "bg-gradient-to-br from-sky-100 to-indigo-100 text-neutral-900",
    card: "bg-white/60 backdrop-blur-md rounded-xl border border-white/70 shadow-sm",
    title: "font-semibold text-neutral-800",
    sample: "Acrylic",
    body: "text-neutral-500",
    button: "rounded-md bg-[#0078d4] text-white",
  }),
  "corporate-memphis": S({
    page: "bg-[#f5f3ff] text-indigo-950",
    card: "bg-transparent",
    title: "font-bold text-indigo-950",
    sample: "Alegria",
    body: "text-indigo-400",
    button: "rounded-full bg-indigo-500 text-white",
    decoration: (
      <>
        <div className="absolute left-6 top-6 h-12 w-12 rounded-full bg-violet-400" />
        <div className="absolute bottom-8 right-10 h-10 w-16 rounded-full bg-amber-300" />
        <div className="absolute right-1/3 top-10 h-8 w-8 rotate-45 bg-emerald-300" />
      </>
    ),
  }),

  /* ---------- Soft & Dimensional (new ones) ---------- */
  skeuomorphism: S({
    page: "bg-gradient-to-b from-[#d9d4c5] to-[#bcae90] text-stone-800",
    card: "rounded-xl bg-gradient-to-b from-[#fdfcf7] to-[#e7e1cf] border border-[#b9ad8c] shadow-[inset_0_1px_0_#fff,0_4px_8px_rgba(0,0,0,.3)]",
    title: "font-bold text-stone-800 [text-shadow:0_1px_0_#fff]",
    sample: "Realism",
    body: "text-stone-500",
    button: "rounded-lg bg-gradient-to-b from-[#fefefe] to-[#cfcabb] border border-[#9c947d] text-stone-700 shadow-[inset_0_1px_0_#fff]",
  }),
  neumorphism: S({
    page: "bg-[#e0e5ec] text-slate-500",
    card: "rounded-2xl bg-[#e0e5ec] shadow-[8px_8px_16px_#a3b1c6,-8px_-8px_16px_#ffffff]",
    title: "font-semibold text-slate-600",
    sample: "Soft UI",
    body: "text-slate-400",
    button: "rounded-xl bg-[#e0e5ec] text-slate-500 shadow-[4px_4px_8px_#a3b1c6,-4px_-4px_8px_#ffffff]",
  }),
  "aurora-ui": S({
    page: "bg-slate-900 text-white",
    card: "bg-white/10 backdrop-blur-xl rounded-2xl border border-white/15",
    title: "font-semibold text-white",
    sample: "Aurora",
    body: "text-white/60",
    button: "rounded-full bg-white/20 text-white backdrop-blur",
    decoration: (
      <>
        <Blob className="-left-6 top-2 h-40 w-40 bg-fuchsia-500/50" />
        <Blob className="bottom-0 right-0 h-40 w-40 bg-cyan-400/50" />
        <Blob className="left-1/3 top-1/2 h-40 w-40 bg-indigo-500/50" />
      </>
    ),
  }),
  "frutiger-aero": S({
    page: "bg-gradient-to-b from-sky-300 to-sky-500 text-sky-950",
    card: "bg-white/70 backdrop-blur-md rounded-2xl border border-white shadow-lg",
    title: "font-bold text-sky-900 [text-shadow:0_1px_0_#fff]",
    sample: "Aero",
    body: "text-sky-700",
    button: "rounded-full bg-gradient-to-b from-lime-300 to-green-500 text-white shadow",
    decoration: <Blob className="bottom-0 left-1/4 h-40 w-56 bg-white/40" />,
  }),

  /* ---------- Brutalist & Raw (new ones) ---------- */
  brutalism: S({
    page: "bg-white text-black font-mono",
    card: "bg-white border-2 border-black",
    title: "font-bold underline text-black",
    sample: "BRUTAL.HTML",
    body: "text-black",
    button: "rounded-none border-2 border-black bg-white text-black",
    decoration: <div className="absolute inset-0 border-[6px] border-black" />,
  }),
  "anti-design": S({
    page: "bg-[#00ff66] text-black font-mono",
    card: "bg-[#ff00aa] border-4 border-black -rotate-2",
    title: "font-black uppercase text-black",
    sample: "UGLY?",
    body: "text-black",
    button: "rounded-none bg-yellow-300 border-2 border-black text-black rotate-2",
  }),
  "monospace-developer": S({
    page: "bg-[#0d1117] text-[#c9d1d9] font-mono",
    card: "bg-[#161b22] rounded-md border border-[#30363d]",
    title: "font-mono text-[#58a6ff]",
    sample: "$ ./ship",
    body: "text-[#8b949e]",
    button: "rounded-md bg-[#238636] text-white font-mono",
    decoration: <div className="absolute left-3 top-3 flex gap-1"><span className="h-2 w-2 rounded-full bg-[#ff5f56]" /><span className="h-2 w-2 rounded-full bg-[#ffbd2e]" /><span className="h-2 w-2 rounded-full bg-[#27c93f]" /></div>,
  }),

  /* ---------- Retro & Nostalgic ---------- */
  y2k: S({
    page: "bg-gradient-to-br from-[#c0c0ff] to-[#ffc0f0] text-fuchsia-950",
    card: "rounded-2xl bg-white/40 backdrop-blur border border-white shadow-[0_0_20px_#fff]",
    title: "font-black italic text-fuchsia-700 [text-shadow:0_0_8px_#fff]",
    sample: "Y2K ✦",
    body: "text-fuchsia-500",
    button: "rounded-full bg-gradient-to-b from-white to-[#d0d0ff] border border-white text-fuchsia-700 shadow",
    decoration: <div className="absolute right-4 top-4 text-2xl">✿</div>,
  }),
  vaporwave: S({
    page: "bg-gradient-to-b from-[#ff71ce] via-[#b967ff] to-[#01cdfe] text-white",
    card: "bg-transparent",
    title: "font-bold tracking-[0.3em] uppercase text-white [text-shadow:2px_2px_0_#ff2e97]",
    sample: "ＡＥＳＴＨＥＴＩＣ",
    body: "text-white/80",
    button: "rounded-none bg-white/20 border border-white text-white tracking-widest uppercase text-xs",
    decoration: <div className="absolute bottom-0 left-0 right-0 h-1/3" style={{ background: "repeating-linear-gradient(transparent,transparent 10px,rgba(255,255,255,.3) 10px,rgba(255,255,255,.3) 11px)", transform: "perspective(120px) rotateX(45deg)", transformOrigin: "bottom" }} />,
  }),
  synthwave: S({
    page: "bg-[#1a0033] text-[#ff2e97]",
    card: "bg-transparent",
    title: "font-black uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-[#ff8ad8] to-[#ff2e97] [text-shadow:0_0_18px_#ff2e97]",
    sample: "OUTRUN",
    body: "text-[#21d4fd]",
    button: "rounded bg-gradient-to-r from-[#ff2e97] to-[#ff8a00] text-white",
    decoration: (
      <>
        <div className="absolute bottom-0 left-0 right-0 h-1/2" style={{ background: "repeating-linear-gradient(90deg,transparent,transparent 18px,#ff2e97 18px,#ff2e97 19px), repeating-linear-gradient(transparent,transparent 18px,#21d4fd 18px,#21d4fd 19px)", transform: "perspective(140px) rotateX(60deg)", transformOrigin: "bottom", opacity: 0.5 }} />
        <div className="absolute left-1/2 top-6 h-16 w-16 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#ff8a00] to-[#ff2e97]" />
      </>
    ),
  }),
  "retro-vintage": S({
    page: "bg-[#f0e6d2] text-[#5a3e2b]",
    card: "bg-[#e9dcc0] rounded-md border-2 border-[#8a6d3b]",
    title: "font-bold uppercase tracking-wide text-[#8a3324]",
    sample: "Vintage Co.",
    body: "text-[#7a5c3e]",
    button: "rounded-sm bg-[#8a3324] text-[#f0e6d2] uppercase tracking-wide text-xs",
  }),
  "mid-century-modern": S({
    page: "bg-[#e8dcc4] text-[#3a3a3a]",
    card: "bg-[#f4ecd8] rounded-lg",
    title: "font-semibold text-[#c2562f]",
    sample: "Atomic",
    body: "text-[#6b6b6b]",
    button: "rounded-full bg-[#2f6b5e] text-[#f4ecd8]",
    decoration: (
      <>
        <div className="absolute left-5 top-5 h-10 w-10 rounded-full bg-[#e0a020]" />
        <div className="absolute bottom-6 right-6 h-0 w-0 border-x-8 border-b-[16px] border-x-transparent border-b-[#c2562f]" />
      </>
    ),
  }),
  "art-deco": S({
    page: "bg-[#0e0e1a] text-[#e8c87a]",
    card: "bg-[#11111f] border border-[#caa45a]",
    title: "font-serif tracking-[0.25em] uppercase text-[#e8c87a]",
    sample: "GATSBY",
    body: "text-[#b89a5e]",
    button: "rounded-none border border-[#caa45a] text-[#e8c87a] tracking-widest uppercase text-xs",
    decoration: <div className="absolute inset-2 border border-[#caa45a]/40" />,
  }),
  "art-nouveau": S({
    page: "bg-[#e9e4d0] text-[#3d4a2a] font-serif",
    card: "bg-[#f3eedd] rounded-[40%_60%_55%_45%/55%_45%_60%_40%] border-2 border-[#6b7a3a]",
    title: "font-serif italic text-[#6b3a2a]",
    sample: "Mucha",
    body: "text-[#6b7a3a]",
    button: "rounded-full bg-[#6b7a3a] text-[#f3eedd] font-serif",
  }),
  "pixel-art": S({
    page: "bg-[#0f380f] text-[#9bbc0f] font-mono",
    card: "bg-[#306230] border-4 border-[#9bbc0f]",
    title: "font-mono uppercase text-[#9bbc0f]",
    sample: "8-BIT",
    body: "text-[#8bac0f]",
    button: "rounded-none bg-[#9bbc0f] text-[#0f380f] font-mono uppercase text-xs",
    decoration: <div className="absolute right-3 top-3 grid grid-cols-3 gap-px">{Array.from({ length: 9 }).map((_, i) => <span key={i} className={`h-2 w-2 ${i % 2 ? "bg-[#9bbc0f]" : "bg-transparent"}`} />)}</div>,
  }),
  risograph: S({
    page: "bg-[#f5f0e6] text-[#1a1a1a]",
    card: "bg-[#ff5470] mix-blend-multiply rounded-md",
    title: "font-bold uppercase text-[#1a1a1a]",
    sample: "Riso Print",
    body: "text-[#1a1a1a]/70",
    button: "rounded-none bg-[#3b5bdb] text-white uppercase text-xs",
    decoration: <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle,#1a1a1a 1px,transparent 1px)", backgroundSize: "4px 4px" }} />,
  }),
  "pop-art": S({
    page: "bg-[#ffe600] text-black",
    card: "bg-white border-4 border-black rounded-md",
    title: "font-black uppercase text-[#e3001b]",
    sample: "POW!",
    body: "text-black",
    button: "rounded-full bg-[#0057b8] text-white border-2 border-black uppercase text-xs",
    decoration: <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle,#e3001b 2px,transparent 2px)", backgroundSize: "12px 12px" }} />,
  }),
  memphis: S({
    page: "bg-[#fdf6e3] text-black",
    card: "bg-white border-2 border-black rounded-lg -rotate-1",
    title: "font-black uppercase text-black",
    sample: "MEMPHIS",
    body: "text-black/60",
    button: "rounded-full bg-[#ff4f79] text-white border-2 border-black",
    decoration: (
      <>
        <div className="absolute left-5 top-5 h-8 w-8 rounded-full border-4 border-[#00c2cb]" />
        <div className="absolute bottom-6 left-10 h-6 w-6 rotate-45 bg-[#ffd23f]" />
        <div className="absolute right-6 top-8 text-2xl text-[#ff4f79]">〜</div>
        <div className="absolute bottom-8 right-8 grid grid-cols-3 gap-0.5">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="h-1.5 w-1.5 rounded-full bg-black" />)}</div>
      </>
    ),
  }),
  grunge: S({
    page: "bg-[#1c1a17] text-[#d8cfc0]",
    card: "bg-[#2a2723] border border-[#4a443a]",
    title: "font-black uppercase tracking-tight text-[#cfc2a8]",
    sample: "DISTRESS",
    body: "text-[#9b9281]",
    button: "rounded-none bg-[#7a1f1f] text-[#e8dcc0] uppercase text-xs",
    decoration: <div className="absolute inset-0 opacity-20 mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />,
  }),
  psychedelic: S({
    page: "bg-[#1a0a2e] text-white",
    card: "bg-transparent",
    title: "font-black uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#ff2e97] via-[#f9d423] to-[#21d4fd]",
    sample: "FAR OUT",
    body: "text-fuchsia-200",
    button: "rounded-full bg-gradient-to-r from-[#ff2e97] to-[#21d4fd] text-white",
    decoration: <div className="absolute inset-0 opacity-60" style={{ background: "repeating-radial-gradient(circle at 50% 50%, #ff2e97 0 12px, #f9d423 12px 24px, #21d4fd 24px 36px)" }} />,
  }),
  retrofuturism: S({
    page: "bg-[#0b1d2a] text-[#ffcf6b]",
    card: "bg-[#102836] rounded-xl border border-[#ffcf6b]/40",
    title: "font-bold uppercase tracking-widest text-[#ffcf6b]",
    sample: "TOMORROW",
    body: "text-[#7fd4e0]",
    button: "rounded-full bg-[#ffcf6b] text-[#0b1d2a] uppercase text-xs tracking-wider",
    decoration: <div className="absolute right-6 top-6 h-12 w-12 rounded-full border-2 border-[#7fd4e0]" />,
  }),
  steampunk: S({
    page: "bg-[#2b1d12] text-[#d9b382]",
    card: "bg-[#3a2817] rounded-lg border-2 border-[#a9763f]",
    title: "font-serif uppercase tracking-wide text-[#e0b074]",
    sample: "Aether Co.",
    body: "text-[#b08a5e]",
    button: "rounded-md bg-[#a9763f] text-[#2b1d12] font-serif",
    decoration: <div className="absolute right-4 top-4 h-10 w-10 rounded-full border-4 border-[#a9763f] border-dashed" />,
  }),

  /* ---------- Art & Design Movements ---------- */
  bauhaus: S({
    page: "bg-[#f0ebe1] text-black",
    card: "bg-white border-2 border-black",
    title: "font-bold uppercase tracking-tight text-black",
    sample: "BAUHAUS",
    body: "text-neutral-600",
    button: "rounded-none bg-[#1f3a93] text-white uppercase text-xs",
    decoration: (
      <>
        <div className="absolute left-4 top-4 h-10 w-10 rounded-full bg-[#e2241a]" />
        <div className="absolute bottom-5 left-1/2 h-0 w-0 border-x-8 border-b-[16px] border-x-transparent border-b-[#f2c200]" />
        <div className="absolute right-5 top-6 h-8 w-8 bg-[#1f3a93]" />
      </>
    ),
  }),
  constructivism: S({
    page: "bg-[#e8e2d5] text-black",
    card: "bg-[#d8231e] -rotate-3 border-2 border-black",
    title: "font-black uppercase tracking-tight text-white",
    sample: "ПРОПАГАНДА",
    body: "text-white/80",
    button: "rounded-none bg-black text-white uppercase text-xs",
    decoration: <div className="absolute -left-2 top-1/2 h-1.5 w-1/2 -rotate-12 bg-black" />,
  }),
  "de-stijl": S({
    page: "bg-white text-black",
    card: "bg-transparent",
    title: "",
    sample: "",
    body: "",
    button: "",
    render: (compact) => (
      <div className="absolute inset-0 bg-white" style={{ padding: compact ? 8 : 16 }}>
        <div className="grid h-full w-full grid-cols-3 grid-rows-3 gap-[6px] bg-black p-[6px]">
          <div className="col-span-2 bg-[#e30613]" />
          <div className="bg-white" />
          <div className="bg-white" />
          <div className="bg-[#1d3fb5]" />
          <div className="row-span-2 bg-white" />
          <div className="col-span-2 bg-white" />
          <div className="bg-[#ffce00]" />
        </div>
      </div>
    ),
  }),

  /* ---------- Bold & Expressive ---------- */
  maximalism: S({
    page: "bg-[#2d004d] text-white",
    card: "bg-[#ff007a] rounded-2xl border-4 border-[#f9d423] rotate-1",
    title: "font-black uppercase text-[#f9d423]",
    sample: "MORE!!!",
    body: "text-white",
    button: "rounded-full bg-[#21d4fd] text-black border-2 border-white",
    decoration: (
      <>
        <Blob className="left-2 top-2 h-32 w-32 bg-orange-500/60" />
        <Blob className="bottom-2 right-2 h-32 w-32 bg-emerald-400/60" />
        <div className="absolute right-8 top-6 text-3xl">★</div>
      </>
    ),
  }),
  cyberpunk: S({
    page: "bg-[#05010d] text-[#00fff0] font-mono",
    card: "bg-[#0a0420] border border-[#ff003c] [clip-path:polygon(0_0,100%_0,100%_80%,90%_100%,0_100%)]",
    title: "font-bold uppercase tracking-wider text-[#fcee0a] [text-shadow:0_0_8px_#fcee0a]",
    sample: "NIGHT_CITY",
    body: "text-[#00fff0]",
    button: "rounded-none bg-[#ff003c] text-white uppercase text-xs [clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]",
    decoration: <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(transparent,transparent 2px,#00fff0 2px,#00fff0 3px)" }} />,
  }),
  "dark-luxury": S({
    page: "bg-[#0a0a0a] text-[#e6c98a]",
    card: "bg-[#111] rounded-xl border border-[#caa45a]/40",
    title: "font-serif tracking-wide text-[#e6c98a]",
    sample: "Atelier",
    body: "text-neutral-500",
    button: "rounded-full bg-gradient-to-r from-[#caa45a] to-[#e6c98a] text-black",
  }),
  "gradient-heavy": S({
    page: "bg-gradient-to-br from-indigo-600 via-fuchsia-600 to-orange-500 text-white",
    card: "bg-white/10 backdrop-blur-md rounded-2xl border border-white/20",
    title: "font-bold text-white",
    sample: "Gradient",
    body: "text-white/70",
    button: "rounded-full bg-white text-fuchsia-700 font-semibold",
  }),
  "glitch-art": S({
    page: "bg-black text-white font-mono",
    card: "bg-transparent",
    title: "font-black uppercase text-white relative",
    sample: "GL1TCH",
    body: "text-white/50",
    button: "rounded-none border border-[#00fff0] text-[#00fff0] uppercase text-xs",
    render: (compact) => (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-black font-mono">
        <div className="relative">
          <span className={`${compact ? "text-2xl" : "text-5xl"} font-black uppercase tracking-tight text-white`}>GL1TCH</span>
          <span className={`absolute inset-0 ${compact ? "text-2xl" : "text-5xl"} font-black uppercase tracking-tight text-[#ff003c]`} style={{ clipPath: "inset(20% 0 50% 0)", transform: "translateX(-3px)" }}>GL1TCH</span>
          <span className={`absolute inset-0 ${compact ? "text-2xl" : "text-5xl"} font-black uppercase tracking-tight text-[#00fff0]`} style={{ clipPath: "inset(55% 0 10% 0)", transform: "translateX(3px)" }}>GL1TCH</span>
        </div>
      </div>
    ),
  }),
  holographic: S({
    page: "bg-neutral-900 text-white",
    card: "rounded-2xl border border-white/20 text-neutral-900",
    title: "font-bold text-neutral-900",
    sample: "Iridescent",
    body: "text-neutral-700",
    button: "rounded-full bg-black text-white",
    decoration: undefined,
    render: (compact) => (
      <div className="absolute inset-0 flex items-center justify-center bg-neutral-900">
        <div className={`${compact ? "w-44 p-4" : "w-72 p-6"} rounded-2xl`} style={{ background: "linear-gradient(135deg,#ffd1f0,#c6f0ff,#d6ffd1,#fff5c6,#ffd1f0)" }}>
          <div className={`font-bold text-neutral-800 ${compact ? "text-base" : "text-2xl"}`}>Iridescent</div>
          {!compact && <p className="mt-2 text-sm text-neutral-700">A holographic, foil-like sheen.</p>}
          <button className={`mt-3 rounded-full bg-neutral-900 text-white ${compact ? "px-2 py-1 text-[11px]" : "px-4 py-2 text-sm"}`}>Action</button>
        </div>
      </div>
    ),
  }),
  duotone: S({
    page: "bg-[#10069f] text-[#ff6b6b]",
    card: "bg-transparent",
    title: "font-black uppercase tracking-tight text-[#ff6b6b]",
    sample: "DUOTONE",
    body: "text-[#ff9d9d]",
    button: "rounded-none bg-[#ff6b6b] text-[#10069f] uppercase text-xs",
    decoration: <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle,#ff6b6b 1px,transparent 1px)", backgroundSize: "6px 6px" }} />,
  }),
  "collage-cutout": S({
    page: "bg-[#efe9dd] text-black",
    card: "bg-white border border-black -rotate-2 shadow-[4px_4px_0_rgba(0,0,0,.3)]",
    title: "font-black uppercase text-black",
    sample: "Cut & Paste",
    body: "text-neutral-600",
    button: "rounded-none bg-[#ffd23f] text-black border border-black rotate-2",
    decoration: (
      <>
        <div className="absolute left-4 top-4 h-12 w-16 rotate-6 bg-[#ff4f79]" />
        <div className="absolute bottom-5 right-6 h-10 w-10 -rotate-12 bg-[#00c2cb]" />
        <div className="absolute right-1/3 top-3 h-2 w-14 rotate-45 bg-black/70" />
      </>
    ),
  }),
  "big-type": S({
    page: "bg-white text-black",
    card: "bg-transparent",
    title: "font-black uppercase leading-[0.85] tracking-tighter text-black",
    sample: "TYPE",
    body: "text-neutral-400",
    button: "rounded-none bg-black text-white uppercase text-xs",
    render: (compact) => (
      <div className="absolute inset-0 flex flex-col justify-center overflow-hidden bg-white px-3">
        <span className={`font-black uppercase leading-[0.82] tracking-tighter text-black ${compact ? "text-4xl" : "text-7xl"}`}>BIG<br />TYPE</span>
        {!compact && <span className="mt-3 text-sm text-neutral-400">Type as the whole layout.</span>}
      </div>
    ),
  }),

  /* ---------- Organic & Natural ---------- */
  "organic-earthy": S({
    page: "bg-[#e9e2d0] text-[#4a4032]",
    card: "bg-[#f3ecda] rounded-[30px] border border-[#cdbf9e]",
    title: "font-medium text-[#5c4d33]",
    sample: "Terra",
    body: "text-[#8a7c5e]",
    button: "rounded-full bg-[#7a8450] text-[#f3ecda]",
    decoration: <Blob className="bottom-2 right-2 h-28 w-28 bg-[#a3b18a]/50" />,
  }),
  "blob-fluid": S({
    page: "bg-[#fef6ff] text-purple-950",
    card: "bg-white rounded-[50%_50%_45%_55%/55%_45%_55%_45%] shadow-lg",
    title: "font-bold text-purple-800",
    sample: "Fluid",
    body: "text-purple-400",
    button: "rounded-full bg-purple-500 text-white",
    decoration: (
      <>
        <div className="absolute -left-6 top-6 h-28 w-28 rounded-[60%_40%_50%_50%/50%_50%_60%_40%] bg-pink-300/60" />
        <div className="absolute -right-4 bottom-4 h-24 w-24 rounded-[50%_50%_40%_60%/40%_60%_50%_50%] bg-indigo-300/60" />
      </>
    ),
  }),
  "wabi-sabi": S({
    page: "bg-[#e3ddd0] text-[#4a443a]",
    card: "bg-[#ece6d8] rounded-sm border border-[#bdb39c]",
    title: "font-light tracking-wide text-[#4a443a]",
    sample: "侘寂",
    body: "text-[#8b8270]",
    button: "rounded-none border border-[#8b8270] text-[#4a443a]",
    decoration: <div className="absolute right-8 top-8 h-16 w-16 rounded-full bg-[#cbbfa3]" style={{ clipPath: "circle(46% at 52% 48%)" }} />,
  }),
  "hand-drawn-sketch": S({
    page: "bg-[#fffef7] text-neutral-800",
    card: "bg-white border-2 border-neutral-800 rounded-2xl [border-style:solid] shadow-[3px_3px_0_#222]",
    title: "font-bold text-neutral-800",
    sample: "Sketchy",
    body: "text-neutral-500",
    button: "rounded-xl border-2 border-neutral-800 bg-yellow-200 text-neutral-800 shadow-[2px_2px_0_#222]",
    decoration: <div className="absolute right-4 top-4 text-xl">✎</div>,
  }),

  /* ---------- Geometric & Dimensional ---------- */
  geometric: S({
    page: "bg-[#101820] text-white",
    card: "bg-[#16212b] border border-white/10 rounded-lg",
    title: "font-bold uppercase tracking-wide text-white",
    sample: "Geometry",
    body: "text-white/50",
    button: "rounded-none bg-[#ee5622] text-white uppercase text-xs",
    decoration: (
      <>
        <div className="absolute left-5 top-5 h-10 w-10 rotate-45 border-2 border-[#ee5622]" />
        <div className="absolute bottom-6 right-8 h-0 w-0 border-x-8 border-b-[16px] border-x-transparent border-b-[#34d399]" />
        <div className="absolute right-6 top-8 h-6 w-6 rounded-full border-2 border-[#60a5fa]" />
      </>
    ),
  }),
  isometric: S({
    page: "bg-[#1b1230] text-white",
    card: "bg-transparent",
    title: "",
    sample: "",
    body: "",
    button: "",
    render: (compact) => (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#2a1b4a] to-[#120a26]">
        <div style={{ transform: "rotateX(55deg) rotateZ(45deg)", transformStyle: "preserve-3d" }} className="relative">
          <div className={`${compact ? "h-16 w-16" : "h-28 w-28"} bg-indigo-500`} style={{ boxShadow: "0 0 0 2px #1b1230" }} />
          <div className={`${compact ? "h-16 w-16" : "h-28 w-28"} absolute left-0 top-0 bg-fuchsia-500`} style={{ transform: `translateZ(${compact ? 14 : 26}px)` }} />
        </div>
      </div>
    ),
  }),
  "claymation-3d": S({
    page: "bg-[#ffe9d6] text-[#7a3b1d]",
    card: "bg-[#ff8a5b] rounded-[2rem] shadow-[10px_10px_30px_rgba(0,0,0,.2),inset_4px_4px_10px_rgba(255,255,255,.5)]",
    title: "font-black text-white",
    sample: "Squish",
    body: "text-white/80",
    button: "rounded-full bg-[#ffd23f] text-[#7a3b1d] shadow-[4px_4px_12px_rgba(0,0,0,.25)]",
    decoration: <div className="absolute left-6 top-6 h-12 w-12 rounded-full bg-[#6bc0ff] shadow-[6px_6px_16px_rgba(0,0,0,.2),inset_3px_3px_8px_rgba(255,255,255,.6)]" />,
  }),
};

/* ---- Generic scene + auto-generated maps ---- */

function StyleScene({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const s = STYLE_SPECS[slug];
  if (!s) return <div className="absolute inset-0 bg-slate-200" />;
  if (s.render) return <div className="absolute inset-0 overflow-hidden">{s.render(compact)}</div>;
  return (
    <div className={`absolute inset-0 flex items-center justify-center overflow-hidden p-3 ${s.page}`}>
      {s.decoration}
      <div className={`relative ${s.card} ${compact ? "w-44 p-4" : "w-80 p-6"}`}>
        <div className={`${s.title} ${compact ? "text-base" : "text-2xl"}`}>{s.sample}</div>
        {!compact && <p className={`mt-2 text-sm ${s.body}`}>A sample interface in this aesthetic.</p>}
        <button className={`mt-3 font-medium ${s.button} ${compact ? "px-2.5 py-1 text-[11px]" : "px-4 py-2 text-sm"}`}>Action</button>
      </div>
    </div>
  );
}

const STYLE_SLUGS = Object.keys(STYLE_SPECS);

function makeThumb(slug: string) {
  const C = () => <StyleScene slug={slug} compact />;
  C.displayName = `Thumb_${slug}`;
  return C;
}
function makePreview(slug: string) {
  const C = () => (
    <div className="relative min-h-dvh w-full">
      <StyleScene slug={slug} />
    </div>
  );
  C.displayName = `Preview_${slug}`;
  return C;
}

export const styleThumbs: Record<string, React.ComponentType> = Object.fromEntries(
  STYLE_SLUGS.map((slug) => [slug, makeThumb(slug)])
);
export const stylePreviews: Record<string, React.ComponentType> = Object.fromEntries(
  STYLE_SLUGS.map((slug) => [slug, makePreview(slug)])
);
export { STYLE_SLUGS };
