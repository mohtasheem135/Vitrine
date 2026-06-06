import type { ReactNode } from "react";

/**
 * LAYOUT SCENES — wireframe diagrams for the Layout & Structure pillar. Each
 * shows the actual arrangement (grid cells, flex rows, shells, sticky bars…) as
 * neutral boxes with the key element accented, plus a label. Authored in `em`;
 * `LayoutScene` sets a container-query font-size so one render fills both the
 * card thumbnail and the larger preview. Pure JSX.
 *
 * Add a pattern: add a spec keyed by slug ({ kind, title }).
 */

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");
const BOX = "rounded-[0.3em] bg-slate-300/70 dark:bg-white/15";
const ACC = "rounded-[0.3em] bg-indigo-500";

const Cell = ({ className = "", acc = false, style }: { className?: string; acc?: boolean; style?: React.CSSProperties }) => (
  <div className={cx(acc ? ACC : BOX, className)} style={style} />
);
const Label = ({ children }: { children: ReactNode }) => (
  <div className="font-bold tracking-tight text-slate-600 dark:text-slate-300" style={{ fontSize: "0.9em" }}>{children}</div>
);

type Kind =
  | "grid" | "twelvecol" | "areas" | "bento" | "masonry" | "magazine" | "asymmetric"
  | "flexrow" | "spacebetween" | "wrap" | "equalcols" | "media" | "center" | "stack"
  | "cluster" | "sidebar" | "switcher" | "cover" | "frame" | "reel"
  | "shell" | "split" | "threepane" | "offcanvas" | "stickyhf"
  | "sticky" | "fixed" | "zstack" | "stickyside"
  | "device" | "snap" | "overflow";

function Diagram({ kind, title }: { kind: Kind; title: string }) {
  let body: ReactNode = null;
  const W = "13em";

  switch (kind) {
    case "grid":
      body = <div className="grid" style={{ width: W, gridTemplateColumns: "repeat(3,1fr)", gridAutoRows: "2.2em", gap: "0.5em" }}>{Array.from({ length: 6 }).map((_, i) => <Cell key={i} acc={i === 0} />)}</div>;
      break;
    case "twelvecol":
      body = <div className="grid" style={{ width: W, gridTemplateColumns: "repeat(12,1fr)", gridAutoRows: "1.6em", gap: "0.25em" }}>{Array.from({ length: 12 }).map((_, i) => <Cell key={i} acc={i < 4} className={i === 0 ? "col-span-4" : ""} style={i === 0 ? { gridColumn: "span 4" } : i === 1 ? { gridColumn: "span 8" } : { gridColumn: "span 4" }} />)}</div>;
      break;
    case "areas":
      body = (
        <div className="grid" style={{ width: W, height: "8em", gridTemplateColumns: "1fr 2fr", gridTemplateRows: "auto 1fr auto", gap: "0.4em" }}>
          <Cell acc style={{ gridColumn: "1 / -1" }} />
          <Cell /><Cell />
          <Cell style={{ gridColumn: "1 / -1" }} />
        </div>
      );
      break;
    case "bento":
      body = (
        <div className="grid" style={{ width: W, height: "8em", gridTemplateColumns: "1.4fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "0.4em" }}>
          <Cell acc style={{ gridRow: "span 2" }} /><Cell /><Cell /><Cell /><Cell style={{ gridColumn: "span 2" }} />
        </div>
      );
      break;
    case "masonry":
      body = (
        <div className="flex" style={{ width: W, gap: "0.4em" }}>
          {[[3, 2, 2.6], [2, 3.2, 2], [2.6, 2, 3]].map((col, c) => (
            <div key={c} className="flex flex-1 flex-col" style={{ gap: "0.4em" }}>{col.map((h, i) => <Cell key={i} acc={c === 0 && i === 0} style={{ height: `${h}em` }} />)}</div>
          ))}
        </div>
      );
      break;
    case "magazine":
      body = (
        <div style={{ width: W }}>
          <Cell acc style={{ height: "3.2em" }} />
          <div className="mt-[0.4em] grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.4em" }}>{Array.from({ length: 3 }).map((_, i) => <div key={i} className="flex flex-col" style={{ gap: "0.25em" }}>{[0, 1, 2].map((j) => <Cell key={j} style={{ height: "0.5em" }} />)}</div>)}</div>
        </div>
      );
      break;
    case "asymmetric":
      body = (
        <div className="grid" style={{ width: W, height: "7.5em", gridTemplateColumns: "2fr 1fr 1.4fr", gridTemplateRows: "1fr 1.5fr", gap: "0.4em" }}>
          <Cell acc style={{ gridRow: "span 2" }} /><Cell /><Cell style={{ gridRow: "span 2" }} /><Cell />
        </div>
      );
      break;
    case "flexrow":
      body = <div className="flex" style={{ width: W, gap: "0.5em" }}>{[0, 1, 2, 3].map((i) => <Cell key={i} acc={i === 0} style={{ flex: 1, height: "2.4em" }} />)}</div>;
      break;
    case "spacebetween":
      body = <div className="flex items-center justify-between" style={{ width: W }}><Cell acc style={{ width: "2.4em", height: "2.4em" }} /><Cell style={{ width: "2.4em", height: "2.4em" }} /><Cell style={{ width: "2.4em", height: "2.4em" }} /></div>;
      break;
    case "wrap":
      body = <div className="flex flex-wrap" style={{ width: "9em", gap: "0.4em" }}>{Array.from({ length: 7 }).map((_, i) => <Cell key={i} acc={i === 0} style={{ width: "2.6em", height: "1.8em" }} />)}</div>;
      break;
    case "equalcols":
      body = <div className="flex items-stretch" style={{ width: W, gap: "0.5em", height: "5em" }}>{[0, 1, 2].map((i) => <Cell key={i} acc={i === 1} style={{ flex: 1 }} />)}</div>;
      break;
    case "media":
      body = <div className="flex items-start" style={{ width: W, gap: "0.6em" }}><Cell acc style={{ width: "3em", height: "3em" }} /><div className="flex flex-1 flex-col" style={{ gap: "0.35em" }}>{[100, 80, 60].map((w, i) => <Cell key={i} style={{ width: `${w}%`, height: "0.6em" }} />)}</div></div>;
      break;
    case "center":
      body = <div className="grid place-items-center" style={{ width: W, height: "7em" }}><Cell acc style={{ width: "5em", height: "3em" }} /></div>;
      break;
    case "stack":
      body = <div className="flex flex-col" style={{ width: "9em", gap: "0.6em" }}>{[0, 1, 2, 3].map((i) => <Cell key={i} acc={i === 0} style={{ height: "1.3em" }} />)}</div>;
      break;
    case "cluster":
      body = <div className="flex flex-wrap items-center justify-center" style={{ width: "11em", gap: "0.5em" }}>{[2.4, 3.2, 2, 2.8, 2.2].map((w, i) => <Cell key={i} acc={i === 0} style={{ width: `${w}em`, height: "1.5em", borderRadius: "0.75em" }} />)}</div>;
      break;
    case "sidebar":
      body = <div className="flex" style={{ width: W, height: "6.5em", gap: "0.5em" }}><Cell acc style={{ width: "3.5em" }} /><Cell style={{ flex: 1 }} /></div>;
      break;
    case "switcher":
      body = <div className="flex flex-wrap" style={{ width: W, gap: "0.5em" }}><Cell acc style={{ flex: "1 1 5em", height: "3em" }} /><Cell style={{ flex: "1 1 5em", height: "3em" }} /></div>;
      break;
    case "cover":
      body = <div className="flex flex-col" style={{ width: "10em", height: "8em", gap: "0.4em" }}><Cell style={{ height: "1.2em" }} /><div className="grid flex-1 place-items-center"><Cell acc style={{ width: "5em", height: "2.4em" }} /></div><Cell style={{ height: "1.2em" }} /></div>;
      break;
    case "frame":
      body = <div className="grid place-items-center" style={{ width: W }}><Cell acc style={{ width: "9em", aspectRatio: "16/9" }} /></div>;
      break;
    case "reel":
      body = <div className="flex overflow-hidden" style={{ width: W, gap: "0.5em", maskImage: "linear-gradient(to right,#000 80%,transparent)" }}>{[0, 1, 2, 3, 4].map((i) => <Cell key={i} acc={i === 0} style={{ flex: "0 0 3.4em", height: "4em" }} />)}</div>;
      break;
    case "shell":
      body = (
        <div className="flex flex-col" style={{ width: W, height: "8em", gap: "0.4em" }}>
          <Cell acc style={{ height: "1.2em" }} />
          <div className="flex flex-1" style={{ gap: "0.4em" }}><Cell style={{ width: "3em" }} /><Cell style={{ flex: 1 }} /></div>
          <Cell style={{ height: "1em" }} />
        </div>
      );
      break;
    case "threepane":
      body = <div className="flex" style={{ width: W, height: "7em", gap: "0.4em" }}><Cell style={{ width: "2.6em" }} /><Cell acc style={{ width: "3em" }} /><Cell style={{ flex: 1 }} /></div>;
      break;
    case "split":
      body = <div className="flex" style={{ width: W, height: "7em", gap: "0.5em" }}><Cell acc style={{ flex: 1 }} /><Cell style={{ flex: 1 }} /></div>;
      break;
    case "offcanvas":
      body = (
        <div className="relative overflow-hidden rounded-[0.4em]" style={{ width: W, height: "7em" }}>
          <Cell style={{ width: "100%", height: "100%" }} />
          <div className="absolute inset-y-0 left-0 flex flex-col bg-indigo-500 p-[0.5em]" style={{ width: "4em", gap: "0.4em", boxShadow: "0.4em 0 1em rgba(0,0,0,.25)" }}>{[0, 1, 2].map((i) => <div key={i} className="rounded-[0.2em] bg-white/70" style={{ height: "0.7em" }} />)}</div>
        </div>
      );
      break;
    case "stickyhf":
      body = <div className="flex flex-col" style={{ width: W, height: "8em", gap: "0.3em" }}><Cell acc style={{ height: "1.1em" }} /><div className="flex-1 overflow-hidden"><div className="flex flex-col" style={{ gap: "0.3em" }}>{Array.from({ length: 6 }).map((_, i) => <Cell key={i} style={{ height: "0.7em" }} />)}</div></div><Cell acc style={{ height: "1.1em" }} /></div>;
      break;
    case "sticky":
      body = <div className="relative overflow-hidden rounded-[0.4em]" style={{ width: W, height: "7.5em" }}><div className="flex flex-col p-[0.4em]" style={{ gap: "0.3em" }}>{Array.from({ length: 8 }).map((_, i) => <Cell key={i} style={{ height: "0.55em" }} />)}</div><div className="absolute left-0 right-0 top-0"><div className="bg-indigo-500" style={{ height: "1.3em", borderRadius: "0 0 0.3em 0.3em" }} /></div></div>;
      break;
    case "stickyside":
      body = <div className="flex" style={{ width: W, height: "8em", gap: "0.5em" }}><div className="relative" style={{ width: "3.5em" }}><Cell acc style={{ height: "3em", position: "sticky" as const, top: 0 }} /></div><div className="flex flex-1 flex-col" style={{ gap: "0.3em" }}>{Array.from({ length: 9 }).map((_, i) => <Cell key={i} style={{ height: "0.55em" }} />)}</div></div>;
      break;
    case "fixed":
      body = <div className="relative overflow-hidden rounded-[0.4em]" style={{ width: W, height: "7.5em" }}><div className="flex flex-col p-[0.4em]" style={{ gap: "0.3em" }}>{Array.from({ length: 8 }).map((_, i) => <Cell key={i} style={{ height: "0.55em" }} />)}</div><div className="absolute grid place-items-center rounded-full bg-indigo-500 text-white" style={{ right: "0.6em", bottom: "0.6em", width: "2.2em", height: "2.2em", fontSize: "1em" }}>+</div></div>;
      break;
    case "zstack":
      body = <div className="relative" style={{ width: W, height: "6.5em" }}><Cell style={{ position: "absolute", left: "1em", top: "1em", width: "7em", height: "4em" }} /><Cell style={{ position: "absolute", left: "2.6em", top: "2em", width: "7em", height: "4em", opacity: 0.85 }} /><Cell acc style={{ position: "absolute", left: "4.2em", top: "3em", width: "7em", height: "4em" }} /></div>;
      break;
    case "device":
      body = (
        <div className="flex items-end" style={{ gap: "0.7em" }}>
          <div className="rounded-[0.6em] ring-2 ring-slate-300 dark:ring-white/20" style={{ width: "3em", height: "5.4em", padding: "0.3em" }}><div className="flex h-full flex-col" style={{ gap: "0.25em" }}>{[0, 1, 2].map((i) => <Cell key={i} acc={i === 0} style={{ flex: 1 }} />)}</div></div>
          <div className="rounded-[0.5em] ring-2 ring-slate-300 dark:ring-white/20" style={{ width: "8.5em", height: "5.4em", padding: "0.3em" }}><div className="grid h-full" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "0.3em" }}>{[0, 1, 2].map((i) => <Cell key={i} acc={i === 0} />)}</div></div>
        </div>
      );
      break;
    case "snap":
      body = (
        <div style={{ width: W }}>
          <div className="flex overflow-hidden" style={{ gap: "0.5em" }}>{[0, 1, 2, 3].map((i) => <Cell key={i} acc={i === 0} style={{ flex: "0 0 6em", height: "4.2em" }} />)}</div>
          <div className="mt-[0.6em] flex justify-center" style={{ gap: "0.3em" }}>{[true, false, false].map((a, i) => <div key={i} className={cx("rounded-full", a ? "bg-indigo-500" : "bg-slate-300 dark:bg-white/20")} style={{ width: a ? "1em" : "0.4em", height: "0.4em" }} />)}</div>
        </div>
      );
      break;
    case "overflow":
      body = <div className="overflow-hidden rounded-[0.4em] ring-1 ring-slate-300 dark:ring-white/15" style={{ width: "10em", height: "6em", padding: "0.4em" }}><div className="flex flex-col" style={{ gap: "0.35em" }}>{Array.from({ length: 9 }).map((_, i) => <Cell key={i} acc={i === 0} style={{ height: "0.7em" }} />)}</div></div>;
      break;
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950" style={{ gap: "1em", backgroundImage: "linear-gradient(rgba(127,127,127,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(127,127,127,.08) 1px,transparent 1px)", backgroundSize: "1.4em 1.4em" }}>
      {body}
      <Label>{title}</Label>
    </div>
  );
}

type Spec = { kind: Kind; title: string };
const D = (kind: Kind, title: string): Spec => ({ kind, title });

const LAYOUT_SPECS: Record<string, Spec> = {
  // grid systems
  "css-grid": D("grid", "CSS Grid"),
  "bento-grid": D("bento", "Bento Grid"),
  "masonry": D("masonry", "Masonry"),
  "magazine-editorial": D("magazine", "Magazine / Editorial"),
  "asymmetric": D("asymmetric", "Asymmetric"),
  "twelve-column": D("twelvecol", "12-Column Grid"),
  "subgrid": D("areas", "Subgrid"),
  "auto-fit-fill": D("grid", "Auto-Fit vs Auto-Fill"),
  "grid-template-areas": D("areas", "Grid Template Areas"),
  "ragged-grid": D("asymmetric", "Ragged / Broken Grid"),
  // flexbox
  "flexbox-basics": D("flexrow", "Flexbox Basics"),
  "flex-centering": D("center", "Centering"),
  "space-distribution": D("spacebetween", "Space Distribution"),
  "flex-wrap": D("wrap", "Wrapping"),
  "equal-height-columns": D("equalcols", "Equal-Height Columns"),
  "sticky-footer": D("cover", "Sticky Footer"),
  "media-object": D("media", "Media Object"),
  // primitives
  "the-stack": D("stack", "The Stack"),
  "the-cluster": D("cluster", "The Cluster"),
  "the-sidebar": D("sidebar", "The Sidebar"),
  "the-switcher": D("switcher", "The Switcher"),
  "the-cover": D("cover", "The Cover"),
  "the-reel": D("reel", "The Reel"),
  "the-frame": D("frame", "The Frame"),
  "the-imposter": D("center", "The Imposter"),
  "the-center": D("center", "The Center"),
  // scaffolds
  "holy-grail": D("shell", "Holy Grail"),
  "sidebar-layout": D("sidebar", "Sidebar Layout"),
  "split-screen-layout": D("split", "Split-Screen Layout"),
  "dashboard-shell": D("shell", "Dashboard Shell"),
  "app-shell": D("shell", "App Shell"),
  "three-pane": D("threepane", "Three-Pane"),
  "off-canvas": D("offcanvas", "Off-Canvas"),
  "sticky-header-footer": D("stickyhf", "Sticky Header & Footer"),
  // positioning
  "sticky-positioning": D("sticky", "Sticky Positioning"),
  "fixed-overlay": D("fixed", "Fixed Overlay"),
  "z-index-layering": D("zstack", "Z-Index Layering"),
  "sticky-sidebar": D("stickyside", "Sticky Sidebar"),
  "sticky-section-header": D("sticky", "Sticky Section Header"),
  "overlap-layout": D("zstack", "Overlapping Layout"),
  // responsive
  "mobile-first": D("device", "Mobile-First"),
  "container-queries": D("device", "Container Queries"),
  "adaptive-nav": D("device", "Adaptive Nav"),
  "fluid-sizing": D("device", "Fluid Sizing"),
  "intrinsic-grid": D("grid", "Intrinsic Grid (RAM)"),
  "breakpoint-strategy": D("device", "Breakpoint Strategy"),
  "aspect-ratio-box": D("frame", "Aspect-Ratio Box"),
  "responsive-table": D("device", "Responsive Table"),
  // overflow & scroll
  "scroll-snap": D("snap", "Scroll Snap"),
  "horizontal-scroll-row": D("reel", "Horizontal Scroll Row"),
  "overflow-container": D("overflow", "Overflow Container"),
  "scroll-anchoring": D("overflow", "Scroll Anchoring"),
};

const LAYOUT_SLUGS = Object.keys(LAYOUT_SPECS);

function LayoutScene({ slug }: { slug: string }) {
  const s = LAYOUT_SPECS[slug];
  if (!s) return null;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "inline-size" }}>
      <div className="absolute inset-0" style={{ fontSize: "clamp(6px, 2.7cqw, 17px)" }}>
        <Diagram kind={s.kind} title={s.title} />
      </div>
    </div>
  );
}

export const layoutThumbs: Record<string, React.ComponentType> = Object.fromEntries(
  LAYOUT_SLUGS.map((slug) => [slug, () => <LayoutScene slug={slug} />])
);

export const layoutPreviews: Record<string, React.ComponentType> = Object.fromEntries(
  LAYOUT_SLUGS.map((slug) => [
    slug,
    () => (
      <div className="flex min-h-dvh w-full items-center justify-center bg-slate-100 p-6 dark:bg-slate-900">
        <div className="relative aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/10 dark:ring-white/10">
          <LayoutScene slug={slug} />
        </div>
      </div>
    ),
  ])
);

export { LAYOUT_SLUGS };
