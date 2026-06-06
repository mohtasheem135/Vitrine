/**
 * THUMBNAILS — compact, non-interactive, representative visuals shown on cards.
 * Pure JSX (no hooks / no window / no fixed positioning) so they're cheap to render
 * many at once and safe inside listings. Each fills an `absolute inset-0` frame.
 * Keyed by design slug. Falls back to a gradient when a slug isn't registered.
 */
import type { ReactNode } from "react";
import { Sun, Moon, Zap, Shield, Rocket, Star } from "lucide-react";
import { thumbsMore } from "./thumbs-more";
import { styleThumbs } from "./styles";
import { effectThumbs } from "./effects";
import { motionThumbs } from "./motion";
import { sectionThumbs } from "./sections";
import { archThumbs } from "./architecture";
import { layoutThumbs } from "./layout";
import { templateThumbs } from "./templates";

function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

const MagneticButton = () => (
  <Frame className="bg-slate-50">
    <div className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-lg">Hover me</div>
  </Frame>
);

const ShimmerButton = () => (
  <Frame className="bg-slate-100">
    <div className="relative overflow-hidden rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white">
      Get started
      <span className="absolute inset-0 -translate-x-full animate-[shimmer_2.5s_infinite] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </div>
  </Frame>
);

const GlassmorphismCard = () => (
  <Frame className="bg-slate-900">
    <div className="absolute -left-6 top-2 h-28 w-28 rounded-full bg-fuchsia-500 blur-2xl" />
    <div className="absolute -right-4 bottom-0 h-28 w-28 rounded-full bg-cyan-400 blur-2xl" />
    <div className="relative w-40 rounded-xl border border-white/25 bg-white/10 p-4 backdrop-blur-md">
      <div className="h-2 w-16 rounded bg-white/70" />
      <div className="mt-2 h-1.5 w-28 rounded bg-white/30" />
      <div className="mt-1 h-1.5 w-20 rounded bg-white/30" />
    </div>
  </Frame>
);

const NeoBrutalismCard = () => (
  <Frame className="bg-[#f4f1e8]">
    <div className="w-44 border-2 border-black bg-yellow-300 p-3 shadow-[5px_5px_0_0_#000]">
      <div className="h-2.5 w-24 rounded-none bg-black" />
      <div className="mt-2 h-1.5 w-32 bg-black/50" />
      <div className="mt-3 inline-block border-2 border-black bg-white px-3 py-1 text-[11px] font-bold shadow-[3px_3px_0_0_#000]">Get started</div>
    </div>
  </Frame>
);

const AuroraBackground = () => (
  <Frame className="bg-slate-950">
    <div className="absolute -left-10 top-0 h-32 w-32 animate-[drift_18s_ease-in-out_infinite] rounded-full bg-fuchsia-500/50 blur-2xl mix-blend-screen" />
    <div className="absolute right-0 top-6 h-32 w-32 animate-[drift_22s_ease-in-out_infinite] rounded-full bg-cyan-400/50 blur-2xl mix-blend-screen" />
    <div className="absolute bottom-0 left-1/3 h-32 w-32 animate-[drift_26s_ease-in-out_infinite] rounded-full bg-indigo-500/50 blur-2xl mix-blend-screen" />
    <span className="relative text-lg font-bold text-white/90">Aurora</span>
  </Frame>
);

const Cell = ({ children = null, className = "" }: { children?: ReactNode; className?: string }) => (
  <div className={`flex items-center justify-center rounded-md ${className}`}>{children}</div>
);
const BentoGrid = () => (
  <Frame className="bg-slate-100 p-4">
    <div className="grid h-full w-full max-w-[230px] grid-cols-3 grid-rows-2 gap-1.5">
      <Cell className="col-span-2 row-span-2 bg-gradient-to-br from-indigo-500 to-purple-600"><Rocket className="h-5 w-5 text-white" /></Cell>
      <Cell className="bg-white"><Zap className="h-3.5 w-3.5 text-slate-500" /></Cell>
      <Cell className="bg-white"><Shield className="h-3.5 w-3.5 text-slate-500" /></Cell>
    </div>
  </Frame>
);

const SpotlightCard = () => (
  <Frame className="bg-slate-950">
    <div className="relative w-44 overflow-hidden rounded-xl border border-white/10 bg-slate-900 p-4">
      <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,255,255,.18), transparent 60%)" }} />
      <div className="relative h-2 w-16 rounded bg-white/70" />
      <div className="relative mt-2 h-1.5 w-28 rounded bg-white/25" />
    </div>
  </Frame>
);

const AnimatedGradientBorder = () => (
  <Frame className="bg-slate-950">
    <div className="rounded-xl p-[2px]" style={{ background: "conic-gradient(from var(--angle), #6366f1, #ec4899, #22d3ee, #6366f1)", animation: "spin-angle 4s linear infinite" }}>
      <div className="rounded-[10px] bg-slate-950 px-6 py-4 text-center">
        <div className="text-[10px] uppercase tracking-widest text-white/50">Pro</div>
        <div className="text-sm font-bold text-white">Gradient ring</div>
      </div>
    </div>
  </Frame>
);

const TextSplitReveal = () => (
  <Frame className="bg-slate-50">
    <div className="text-center text-2xl font-extrabold leading-tight text-slate-900">
      Build <span className="text-indigo-500">beautiful</span> UI
    </div>
  </Frame>
);

const TiltCard = () => (
  <Frame className="bg-slate-200">
    <div style={{ perspective: 500 }}>
      <div className="grid h-24 w-36 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-600 shadow-xl" style={{ transform: "rotateX(12deg) rotateY(-16deg)" }}>
        <Star className="h-7 w-7 text-white" />
      </div>
    </div>
  </Frame>
);

const GradientText = () => (
  <Frame className="bg-slate-50">
    <div className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-3xl font-extrabold text-transparent">Gradient</div>
  </Frame>
);

const DarkModeToggle = () => (
  <Frame>
    <div className="flex h-full w-full">
      <div className="flex flex-1 items-center justify-center bg-white"><Sun className="h-6 w-6 text-amber-500" /></div>
      <div className="flex flex-1 items-center justify-center bg-slate-900"><Moon className="h-6 w-6 text-slate-200" /></div>
    </div>
    <div className="absolute flex h-8 w-16 items-center rounded-full bg-slate-400/40 p-1 backdrop-blur">
      <span className="ml-auto grid h-6 w-6 place-items-center rounded-full bg-white shadow"><Moon className="h-3.5 w-3.5" /></span>
    </div>
  </Frame>
);

const CustomCursor = () => (
  <Frame className="bg-slate-950">
    <span className="text-xs text-white/50">move your cursor</span>
    <span className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full bg-white" />
    <span className="absolute left-[calc(50%-6px)] top-[calc(50%-6px)] h-7 w-7 rounded-full border border-white/60" />
  </Frame>
);

const Sk = ({ className = "" }: { className?: string }) => (
  <div className={`relative overflow-hidden rounded bg-slate-200 ${className}`}>
    <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />
  </div>
);
const SkeletonLoader = () => (
  <Frame className="bg-slate-50">
    <div className="w-44 rounded-xl border border-black/5 bg-white p-3">
      <div className="flex items-center gap-2">
        <Sk className="h-8 w-8 rounded-full" />
        <div className="flex-1 space-y-1.5"><Sk className="h-2 w-2/3" /><Sk className="h-2 w-1/3" /></div>
      </div>
      <div className="mt-3 space-y-1.5"><Sk className="h-2 w-full" /><Sk className="h-2 w-5/6" /></div>
    </div>
  </Frame>
);

const SaasLandingHero = () => (
  <Frame className="bg-white">
    <div className="text-center">
      <div className="mx-auto h-3 w-10 rounded-full bg-slate-200" />
      <div className="mt-2 text-base font-extrabold text-slate-900">Ship UI <span className="text-indigo-500">faster</span></div>
      <div className="mx-auto mt-1 h-1.5 w-28 rounded bg-slate-200" />
      <div className="mt-2 flex justify-center gap-1.5">
        <span className="rounded-full bg-indigo-600 px-3 py-1 text-[10px] text-white">Start</span>
        <span className="rounded-full border px-3 py-1 text-[10px] text-slate-600">Demo</span>
      </div>
    </div>
  </Frame>
);

const AtomicDesign = () => (
  <Frame className="bg-slate-900">
    <div className="flex items-center gap-2.5">
      <span className="h-3 w-3 rounded-full bg-indigo-400" />
      <span className="text-white/30">→</span>
      <span className="flex gap-1"><span className="h-3 w-3 rounded bg-fuchsia-400" /><span className="h-3 w-3 rounded bg-fuchsia-400" /></span>
      <span className="text-white/30">→</span>
      <span className="h-6 w-10 rounded bg-cyan-400/80" />
      <span className="text-white/30">→</span>
      <span className="h-7 w-12 rounded border-2 border-white/40" />
    </div>
  </Frame>
);

export const thumbs: Record<string, React.ComponentType> = {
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
  "saas-landing-hero": SaasLandingHero,
  "atomic-design": AtomicDesign,
  ...thumbsMore,
  ...styleThumbs,
  ...effectThumbs,
  ...motionThumbs,
  ...sectionThumbs,
  ...archThumbs,
  ...layoutThumbs,
  ...templateThumbs,
};

export function hasThumb(slug: string): boolean {
  return slug in thumbs;
}
