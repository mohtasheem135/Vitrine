import type { ReactNode } from "react";

/**
 * ARCHITECTURE SCENES — schematic "blueprint" diagrams for the Frontend
 * Architecture pillar. These patterns are concepts, not visuals, so each card
 * shows a clean diagram archetype (pyramid, tree, flow, layers, hub, …) plus a
 * label. Authored in `em` units; `ArchScene` sets a container-query font-size so
 * one render fills both the card thumbnail and the larger preview. Pure JSX.
 *
 * Add a pattern: add a spec keyed by the design slug ({ kind, title, accent? }).
 */

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

type Accent = "indigo" | "emerald" | "amber" | "rose" | "sky" | "violet";
const ACCENT: Record<Accent, { bg: string; ring: string; text: string; soft: string }> = {
  indigo: { bg: "bg-indigo-500", ring: "ring-indigo-400", text: "text-indigo-600 dark:text-indigo-300", soft: "bg-indigo-500/10" },
  emerald: { bg: "bg-emerald-500", ring: "ring-emerald-400", text: "text-emerald-600 dark:text-emerald-300", soft: "bg-emerald-500/10" },
  amber: { bg: "bg-amber-500", ring: "ring-amber-400", text: "text-amber-600 dark:text-amber-300", soft: "bg-amber-500/10" },
  rose: { bg: "bg-rose-500", ring: "ring-rose-400", text: "text-rose-600 dark:text-rose-300", soft: "bg-rose-500/10" },
  sky: { bg: "bg-sky-500", ring: "ring-sky-400", text: "text-sky-600 dark:text-sky-300", soft: "bg-sky-500/10" },
  violet: { bg: "bg-violet-500", ring: "ring-violet-400", text: "text-violet-600 dark:text-violet-300", soft: "bg-violet-500/10" },
};

/* ---- primitives (em-based) ---- */
const Node = ({ children, a, solid = false }: { children?: ReactNode; a: Accent; solid?: boolean }) => (
  <div
    className={cx(
      "flex items-center justify-center rounded-[0.4em] text-[0.6em] font-semibold ring-1",
      solid ? `${ACCENT[a].bg} text-white ring-transparent` : `bg-white/70 ${ACCENT[a].ring} text-slate-600 dark:bg-white/10 dark:text-slate-300`
    )}
    style={{ padding: "0.5em 0.7em", minHeight: "2em" }}
  >
    {children}
  </div>
);
const Bar = ({ w = "5em", a = "indigo" as Accent }: { w?: string; a?: Accent }) => (
  <div className={cx("rounded-full", ACCENT[a].bg)} style={{ width: w, height: "0.45em", opacity: 0.5 }} />
);
const Arrow = ({ down = false }: { down?: boolean }) => (
  <span className="text-slate-400" style={{ fontSize: "0.9em", lineHeight: 1 }}>{down ? "↓" : "→"}</span>
);
const Title = ({ children, a }: { children: ReactNode; a: Accent }) => (
  <div className={cx("font-bold tracking-tight", ACCENT[a].text)} style={{ fontSize: "0.95em" }}>{children}</div>
);

/* ---- archetype diagrams ---- */
type Kind = "pyramid" | "tree" | "flow" | "layers" | "hub" | "nested" | "timeline" | "matrix" | "toggle" | "shield" | "code" | "gauge";

function Diagram({ kind, title, a }: { kind: Kind; title: string; a: Accent }) {
  const C = ACCENT[a];
  let body: ReactNode = null;

  if (kind === "pyramid") {
    const tiers = ["100%", "72%", "46%", "22%"];
    body = (
      <div className="flex flex-col items-center" style={{ gap: "0.3em" }}>
        {tiers.reverse().map((w, i) => (
          <div key={i} className={cx("rounded-[0.3em]", C.bg)} style={{ width: w, height: "1.3em", opacity: 0.35 + i * 0.2 }} />
        ))}
      </div>
    );
  } else if (kind === "tree") {
    body = (
      <div className="flex flex-col font-mono text-slate-500 dark:text-slate-400" style={{ gap: "0.35em", fontSize: "0.62em" }}>
        {["📁 src", "  📁 features", "    📁 auth", "    📁 billing", "  📁 shared"].map((r, i) => (
          <div key={i} className="flex items-center" style={{ gap: "0.3em" }}>
            <span className={i === 2 ? C.text : ""}>{r}</span>
          </div>
        ))}
      </div>
    );
  } else if (kind === "flow") {
    body = (
      <div className="flex items-center" style={{ gap: "0.5em" }}>
        <Node a={a}>State</Node><Arrow /><Node a={a} solid>View</Node><Arrow /><Node a={a}>Action</Node>
      </div>
    );
  } else if (kind === "layers") {
    body = (
      <div className="flex flex-col" style={{ gap: "0.4em", width: "9em" }}>
        {["UI", "Logic", "Data"].map((l, i) => (
          <div key={i} className={cx("flex items-center justify-center rounded-[0.35em] text-[0.6em] font-semibold ring-1", i === 1 ? `${C.bg} text-white ring-transparent` : "bg-white/70 text-slate-600 ring-slate-300 dark:bg-white/10 dark:text-slate-300 dark:ring-white/15")} style={{ height: "1.9em" }}>{l}</div>
        ))}
      </div>
    );
  } else if (kind === "hub") {
    body = (
      <div className="relative grid place-items-center" style={{ width: "9em", height: "6em" }}>
        <div className={cx("absolute grid place-items-center rounded-full text-white", C.bg)} style={{ width: "3em", height: "3em", fontSize: "0.55em", fontWeight: 700 }}>store</div>
        {[[0, -2.4], [2.3, 0.7], [-2.3, 0.7], [1.4, -1.8], [-1.4, -1.8]].map(([x, y], i) => (
          <div key={i} className="absolute rounded-[0.3em] bg-white/70 ring-1 ring-slate-300 dark:bg-white/10 dark:ring-white/15" style={{ width: "1.6em", height: "1.1em", transform: `translate(${x}em, ${y}em)` }} />
        ))}
      </div>
    );
  } else if (kind === "nested") {
    body = (
      <div className={cx("rounded-[0.5em] ring-1", C.ring)} style={{ padding: "0.7em" }}>
        <div className="rounded-[0.4em] ring-1 ring-slate-300 dark:ring-white/15" style={{ padding: "0.6em" }}>
          <div className="flex" style={{ gap: "0.4em" }}><Node a={a} solid>Item</Node><Node a={a} solid>Item</Node></div>
        </div>
      </div>
    );
  } else if (kind === "timeline") {
    body = (
      <div className="flex items-center" style={{ gap: "0.3em" }}>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center" style={{ gap: "0.3em" }}>
            <div className={cx("rounded-full", i === 0 ? C.bg : "bg-slate-300 dark:bg-white/20")} style={{ width: "0.8em", height: "0.8em" }} />
            {i < 3 && <div className="bg-slate-300 dark:bg-white/15" style={{ width: "1.4em", height: "0.18em" }} />}
          </div>
        ))}
      </div>
    );
  } else if (kind === "matrix") {
    body = (
      <div className="grid" style={{ gridTemplateColumns: "repeat(3,1fr)", gap: "0.35em" }}>
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className={cx("rounded-[0.25em]", [0, 4, 8].includes(i) ? C.bg : "bg-slate-200 dark:bg-white/10")} style={{ width: "1.4em", height: "1.4em", opacity: [0, 4, 8].includes(i) ? 0.8 : 1 }} />
        ))}
      </div>
    );
  } else if (kind === "toggle") {
    body = (
      <div className="flex items-center" style={{ gap: "0.6em" }}>
        <div className={cx("flex items-center rounded-full", C.bg)} style={{ width: "3em", height: "1.5em", padding: "0.2em", justifyContent: "flex-end" }}>
          <div className="rounded-full bg-white" style={{ width: "1.1em", height: "1.1em" }} />
        </div>
      </div>
    );
  } else if (kind === "shield") {
    body = (
      <div className={cx("grid place-items-center rounded-[0.6em] text-white", C.bg)} style={{ width: "3.4em", height: "3.8em", clipPath: "polygon(50% 0, 100% 18%, 100% 62%, 50% 100%, 0 62%, 0 18%)" }}>
        <span style={{ fontSize: "1.3em" }}>✓</span>
      </div>
    );
  } else if (kind === "code") {
    body = (
      <div className="overflow-hidden rounded-[0.4em] bg-slate-900 ring-1 ring-white/10" style={{ width: "10em" }}>
        <div className="flex items-center bg-white/5 px-[0.5em]" style={{ height: "1.1em", gap: "0.25em" }}>
          {["bg-rose-400", "bg-amber-400", "bg-emerald-400"].map((c) => <div key={c} className={cx("rounded-full", c)} style={{ width: "0.35em", height: "0.35em" }} />)}
        </div>
        <div className="flex flex-col" style={{ gap: "0.3em", padding: "0.6em" }}>
          <Bar w="4em" a={a} /><Bar w="6em" a="indigo" /><Bar w="3em" a={a} /><Bar w="5em" a="indigo" />
        </div>
      </div>
    );
  } else if (kind === "gauge") {
    body = (
      <div className="relative grid place-items-center" style={{ width: "5em", height: "3em", overflow: "hidden" }}>
        <div className="absolute rounded-full" style={{ width: "5em", height: "5em", border: "0.5em solid", borderColor: "#e2e8f0", clipPath: "inset(0 0 50% 0)" }} />
        <div className={cx("absolute rounded-full", C.text)} style={{ width: "5em", height: "5em", border: "0.5em solid currentColor", clipPath: "inset(0 50% 50% 0)" }} />
        <span className={cx("absolute font-bold", C.text)} style={{ fontSize: "0.8em", bottom: 0 }}>92</span>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950" style={{ gap: "1em", backgroundImage: "linear-gradient(rgba(127,127,127,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(127,127,127,.08) 1px,transparent 1px)", backgroundSize: "1.4em 1.4em" }}>
      {body}
      <Title a={a}>{title}</Title>
    </div>
  );
}

/* ---- specs: slug -> diagram ---- */
type Spec = { kind: Kind; title: string; a: Accent };
const S = (kind: Kind, title: string, a: Accent = "indigo"): Spec => ({ kind, title, a });

const ARCH_SPECS: Record<string, Spec> = {
  // component-architecture
  "atomic-design": S("pyramid", "Atomic Design", "violet"),
  "compound-components": S("nested", "Compound Components", "indigo"),
  "headless-components": S("layers", "Headless Components", "indigo"),
  "presentational-container": S("layers", "Presentational / Container", "sky"),
  "render-props": S("code", "Render Props", "indigo"),
  "controlled-uncontrolled": S("toggle", "Controlled / Uncontrolled", "emerald"),
  "component-api-design": S("code", "Component API Design", "violet"),
  // state-management
  "local-vs-global-state": S("hub", "Local vs Global State", "emerald"),
  "lifting-state-up": S("flow", "Lifting State Up", "emerald"),
  "context-pattern": S("hub", "Context Pattern", "indigo"),
  "reducer-pattern": S("flow", "Reducer Pattern", "amber"),
  "external-store": S("hub", "External Store", "rose"),
  "server-state": S("hub", "Server State", "sky"),
  "state-machines": S("timeline", "State Machines", "amber"),
  // project-structure
  "feature-based-structure": S("tree", "Feature-Based Structure", "indigo"),
  "colocation": S("tree", "Colocation", "emerald"),
  "barrel-files": S("tree", "Barrel Files", "amber"),
  "module-boundaries": S("layers", "Module Boundaries", "rose"),
  // rendering-data
  "rendering-strategies": S("timeline", "Rendering Strategies", "sky"),
  "react-server-components": S("layers", "Server Components", "indigo"),
  "streaming-suspense": S("timeline", "Streaming & Suspense", "violet"),
  "islands-architecture": S("matrix", "Islands Architecture", "emerald"),
  "data-fetching-patterns": S("flow", "Data-Fetching Patterns", "sky"),
  "caching-strategies": S("layers", "Caching Strategies", "amber"),
  // design-systems-tokens
  "design-tokens": S("matrix", "Design Tokens", "violet"),
  "token-tiers": S("pyramid", "Token Tiers", "indigo"),
  "theming-architecture": S("toggle", "Theming Architecture", "violet"),
  "multi-brand-theming": S("toggle", "Multi-Brand Theming", "rose"),
  // performance
  "code-splitting": S("flow", "Code Splitting", "amber"),
  "memoization": S("code", "Memoization", "emerald"),
  "list-virtualization": S("matrix", "List Virtualization", "sky"),
  "debounce-throttle": S("timeline", "Debounce & Throttle", "amber"),
  "avoiding-rerenders": S("code", "Avoiding Re-renders", "rose"),
  "web-vitals": S("gauge", "Web Vitals", "emerald"),
  // robustness-quality
  "error-boundaries": S("shield", "Error Boundaries", "rose"),
  "accessibility-architecture": S("shield", "Accessibility Architecture", "indigo"),
  "form-architecture": S("code", "Form Architecture", "sky"),
  "type-safety-patterns": S("shield", "Type-Safety Patterns", "violet"),
  "testing-strategy": S("pyramid", "Testing Strategy", "emerald"),
  "feature-flags": S("matrix", "Feature Flags", "amber"),
  // data-flow
  "unidirectional-data-flow": S("flow", "Unidirectional Data Flow", "indigo"),
  "prop-drilling-vs-composition": S("flow", "Prop Drilling vs Composition", "rose"),
  "api-adapter-facade": S("layers", "API Adapter / Facade", "sky"),
};

const ARCH_SLUGS = Object.keys(ARCH_SPECS);

function ArchScene({ slug }: { slug: string }) {
  const s = ARCH_SPECS[slug];
  if (!s) return null;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "inline-size" }}>
      <div className="absolute inset-0" style={{ fontSize: "clamp(7px, 3cqw, 19px)" }}>
        <Diagram kind={s.kind} title={s.title} a={s.a} />
      </div>
    </div>
  );
}

export const archThumbs: Record<string, React.ComponentType> = Object.fromEntries(
  ARCH_SLUGS.map((slug) => [slug, () => <ArchScene slug={slug} />])
);

export const archPreviews: Record<string, React.ComponentType> = Object.fromEntries(
  ARCH_SLUGS.map((slug) => [
    slug,
    () => (
      <div className="flex min-h-dvh w-full items-center justify-center bg-slate-100 p-6 dark:bg-slate-900">
        <div className="relative aspect-[16/10] w-full max-w-3xl overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/10 dark:ring-white/10">
          <ArchScene slug={slug} />
        </div>
      </div>
    ),
  ])
);

export { ARCH_SLUGS };
