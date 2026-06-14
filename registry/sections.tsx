import type { ReactNode } from "react";

/**
 * SECTION SCENES — one render per Section / Block (the "organism" tier).
 * Each render is authored in `em` units; `SectionScene` sets a container-query
 * font-size (`cqw`), so the SAME render fills BOTH the compact card thumbnail
 * and the full-width live preview crisply at any size. Pure JSX (no hooks) so
 * dozens render cheaply in listings.
 *
 * Add a block: add a render here keyed by the design slug. The thumbnail +
 * preview maps are generated automatically at the bottom.
 */

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

type T = {
  bg: string;
  ink: string;
  sub: string;
  soft: string;
  card: string;
  ring: string;
  line: string;
  lineHi: string;
};
const LIGHT: T = {
  bg: "bg-white",
  ink: "text-slate-900",
  sub: "text-slate-400",
  soft: "bg-slate-100",
  card: "bg-white ring-1 ring-slate-200",
  ring: "ring-slate-200",
  line: "bg-slate-200",
  lineHi: "bg-slate-300",
};
const DARK: T = {
  bg: "bg-slate-950",
  ink: "text-white",
  sub: "text-slate-400",
  soft: "bg-white/[0.06]",
  card: "bg-white/[0.04] ring-1 ring-white/10",
  ring: "ring-white/10",
  line: "bg-white/10",
  lineHi: "bg-white/20",
};

/* ---------- em-based primitives ---------- */
const Ln = ({ w = "6em", h = "0.5em", c = "bg-slate-200", r = true }: { w?: string; h?: string; c?: string; r?: boolean }) => (
  <div className={cx(c, r && "rounded-full")} style={{ width: w, height: h }} />
);
const Stack = ({ children, gap = "0.4em", className = "" }: { children: ReactNode; gap?: string; className?: string }) => (
  <div className={cx("flex flex-col", className)} style={{ gap }}>{children}</div>
);
const H = ({ children, size = "1.7em", className = "" }: { children: ReactNode; size?: string; className?: string }) => (
  <div className={cx("font-semibold tracking-tight", className)} style={{ fontSize: size, lineHeight: 1.05 }}>{children}</div>
);
const Eyebrow = ({ children }: { children: ReactNode }) => (
  <span className="font-bold uppercase tracking-[0.15em] text-indigo-500" style={{ fontSize: "0.52em" }}>{children}</span>
);
const Btn = ({ children, t, solid = true }: { children: ReactNode; t: T; solid?: boolean }) => (
  <span
    className={cx(
      "inline-flex items-center justify-center font-semibold",
      solid ? "bg-indigo-600 text-white" : cx("ring-1", t.ring, t.ink)
    )}
    style={{ fontSize: "0.62em", padding: "0.55em 1em", borderRadius: "0.55em" }}
  >
    {children}
  </span>
);
const Av = ({ c = "bg-slate-300", s = "2.1em" }: { c?: string; s?: string }) => (
  <div className={cx("shrink-0 rounded-full", c)} style={{ width: s, height: s }} />
);
const Ic = ({ c = "bg-indigo-500" }: { c?: string }) => (
  <div className={cx("grid shrink-0 place-items-center rounded-[0.4em]", c)} style={{ width: "2.1em", height: "2.1em" }}>
    <div className="rounded-[0.18em] bg-white/85" style={{ width: "0.9em", height: "0.9em" }} />
  </div>
);
const Dot = ({ c = "bg-current" }: { c?: string }) => (
  <div className={cx("rounded-full opacity-25", c)} style={{ width: "0.5em", height: "0.5em" }} />
);
const Star = () => (
  <div className="text-amber-400" style={{ fontSize: "0.8em", lineHeight: 1 }}>★</div>
);
const Img = ({ className = "", from = "from-indigo-400", to = "to-violet-500" }: { className?: string; from?: string; to?: string }) => (
  <div className={cx("rounded-[0.6em] bg-gradient-to-br", from, to, className)} />
);

/* ---------- shared builders ---------- */
const Shell = ({ t, children, pad = "1.7em", center = false, className = "" }: { t: T; children: ReactNode; pad?: string; center?: boolean; className?: string }) => (
  <div
    className={cx("absolute inset-0 flex flex-col overflow-hidden", t.bg, t.ink, center && "items-center justify-center text-center", className)}
    style={{ padding: pad }}
  >
    {children}
  </div>
);

const Bullets = ({ t, n = 3 }: { t: T; n?: number }) => (
  <Stack gap="0.45em">
    {Array.from({ length: n }).map((_, i) => (
      <div key={i} className="flex items-center" style={{ gap: "0.45em" }}>
        <div className="grid place-items-center rounded-full bg-indigo-500/15 text-indigo-500" style={{ width: "1.1em", height: "1.1em", fontSize: "0.7em" }}>✓</div>
        <Ln w={`${6 + i}em`} c={t.line} />
      </div>
    ))}
  </Stack>
);

const Win = ({ t, children, dark = false }: { t: T; children?: ReactNode; dark?: boolean }) => (
  <div className={cx("overflow-hidden rounded-[0.7em] ring-1", t.ring, dark ? "bg-slate-900" : "bg-slate-50")} style={{ boxShadow: "0 1.2em 3em -1.4em rgba(0,0,0,.4)" }}>
    <div className={cx("flex items-center px-[0.7em]", dark ? "bg-white/5" : "bg-slate-100")} style={{ height: "1.5em", gap: "0.35em" }}>
      <Dot /><Dot /><Dot />
    </div>
    <div style={{ padding: "0.8em" }}>{children}</div>
  </div>
);

const FeatureCard = ({ t, icon = true }: { t: T; icon?: boolean }) => (
  <div className={cx("rounded-[0.6em]", t.card)} style={{ padding: "0.9em" }}>
    <Stack gap="0.5em">
      {icon && <Ic />}
      <Ln w="5em" h="0.6em" c={t.lineHi} />
      <Ln w="100%" c={t.line} />
      <Ln w="80%" c={t.line} />
    </Stack>
  </div>
);

const PlanCard = ({ t, featured = false }: { t: T; featured?: boolean }) => (
  <div
    className={cx("flex flex-1 flex-col rounded-[0.7em]", featured ? "bg-indigo-600 text-white ring-1 ring-indigo-600" : t.card)}
    style={{ padding: "0.9em", gap: "0.55em", transform: featured ? "scale(1.06)" : undefined, boxShadow: featured ? "0 1.2em 2.5em -1em rgba(79,70,229,.5)" : undefined }}
  >
    <Ln w="3.4em" h="0.55em" c={featured ? "bg-white/40" : t.line} />
    <div className="flex items-end" style={{ gap: "0.2em" }}>
      <H size="1.5em" className={featured ? "text-white" : ""}>$29</H>
      <span className={featured ? "text-white/70" : t.sub} style={{ fontSize: "0.55em", marginBottom: "0.2em" }}>/mo</span>
    </div>
    <Stack gap="0.4em">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center" style={{ gap: "0.4em" }}>
          <div className={cx("grid place-items-center rounded-full", featured ? "bg-white/25" : "bg-indigo-500/15 text-indigo-500")} style={{ width: "1em", height: "1em", fontSize: "0.6em" }}>✓</div>
          <Ln w={`${5 - i}em`} c={featured ? "bg-white/30" : t.line} />
        </div>
      ))}
    </Stack>
    <div className={cx("mt-auto rounded-[0.5em] text-center font-semibold", featured ? "bg-white text-indigo-600" : "bg-indigo-600 text-white")} style={{ fontSize: "0.6em", padding: "0.55em" }}>Choose</div>
  </div>
);

const QuoteCard = ({ t, rows = 3 }: { t: T; rows?: number }) => (
  <div className={cx("rounded-[0.6em]", t.card)} style={{ padding: "0.85em" }}>
    <Stack gap="0.4em">
      <div className="flex" style={{ gap: "0.1em" }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</div>
      {Array.from({ length: rows }).map((_, i) => <Ln key={i} w={i === rows - 1 ? "60%" : "100%"} c={t.line} />)}
      <div className="flex items-center" style={{ gap: "0.45em", marginTop: "0.2em" }}>
        <Av s="1.7em" c={t.soft} />
        <Stack gap="0.25em"><Ln w="4em" c={t.lineHi} /><Ln w="2.8em" h="0.4em" c={t.line} /></Stack>
      </div>
    </Stack>
  </div>
);

const NavBar = ({ t, transparent = false }: { t: T; transparent?: boolean }) => (
  <div className={cx("flex items-center justify-between rounded-[0.6em] px-[0.9em] ring-1", transparent ? "bg-white/10 ring-white/20 backdrop-blur" : cx(t.card))} style={{ height: "2.6em" }}>
    <div className="flex items-center" style={{ gap: "0.5em" }}>
      <div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.2em", height: "1.2em" }} />
      <Ln w="3em" c={transparent ? "bg-white/50" : t.lineHi} />
    </div>
    <div className="flex items-center" style={{ gap: "0.7em" }}>
      {[3, 3, 3].map((w, i) => <Ln key={i} w={`${w}em`} h="0.4em" c={transparent ? "bg-white/40" : t.line} />)}
    </div>
    <Btn t={t}>Sign up</Btn>
  </div>
);

const FooterCols = ({ t, n = 4 }: { t: T; n?: number }) => (
  <div className="grid w-full" style={{ gridTemplateColumns: `repeat(${n},1fr)`, gap: "0.9em" }}>
    {Array.from({ length: n }).map((_, i) => (
      <Stack key={i} gap="0.45em">
        <Ln w="3.4em" h="0.5em" c={t.lineHi} />
        {[0, 1, 2].map((j) => <Ln key={j} w={`${4 - j}em`} h="0.4em" c={t.line} />)}
      </Stack>
    ))}
  </div>
);

const FaqRow = ({ t, open = false }: { t: T; open?: boolean }) => (
  <div className={cx("rounded-[0.5em]", t.card)} style={{ padding: "0.7em 0.85em" }}>
    <div className="flex items-center justify-between" style={{ gap: "0.5em" }}>
      <Ln w={open ? "9em" : "7em"} c={t.lineHi} />
      <span className={t.sub} style={{ fontSize: "0.8em" }}>{open ? "−" : "+"}</span>
    </div>
    {open && <div style={{ marginTop: "0.55em" }}><Stack gap="0.35em"><Ln w="100%" c={t.line} /><Ln w="85%" c={t.line} /></Stack></div>}
  </div>
);

/* =========================================================================
   SECTION SPECS
   ========================================================================= */
const SECTION_SPECS: Record<string, () => ReactNode> = {
  /* ---------------- Heroes ---------------- */
  "split-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1.1fr 1fr", gap: "1.6em" }}>
          <Stack gap="0.7em">
            <Eyebrow>New · v2.0</Eyebrow>
            <H size="2.1em">Ship faster, together.</H>
            <Stack gap="0.35em"><Ln w="100%" c={t.line} /><Ln w="80%" c={t.line} /></Stack>
            <div className="flex" style={{ gap: "0.5em", marginTop: "0.3em" }}><Btn t={t}>Get started</Btn><Btn t={t} solid={false}>Live demo</Btn></div>
          </Stack>
          <Img className="h-full w-full" />
        </div>
      </Shell>
    );
  },
  "centered-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.7em" className="items-center">
          <Eyebrow>Backed by founders</Eyebrow>
          <H size="2.2em" className="max-w-[14em]">The all-in-one workspace</H>
          <Ln w="18em" c={t.line} />
          <div className="flex" style={{ gap: "0.5em", marginTop: "0.3em" }}><Btn t={t}>Start free</Btn><Btn t={t} solid={false}>Book a call</Btn></div>
          <div className="flex items-center opacity-60" style={{ gap: "1em", marginTop: "0.7em" }}>{[0, 1, 2, 3].map((i) => <Ln key={i} w="3.4em" h="0.9em" c={t.line} />)}</div>
        </Stack>
      </Shell>
    );
  },
  "screenshot-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center pad="1.4em">
        <Stack gap="0.55em" className="items-center" >
          <H size="1.9em" className="max-w-[13em]">Analytics that feel instant</H>
          <Ln w="16em" c={t.line} />
          <div className="flex" style={{ gap: "0.5em", margin: "0.2em 0 0.6em" }}><Btn t={t}>Try it free</Btn></div>
        </Stack>
        <div className="w-full" style={{ maxWidth: "26em" }}>
          <Win t={t}><div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5em" }}>{[0, 1, 2].map((i) => <div key={i} className={cx("rounded-[0.4em]", t.soft)} style={{ height: "3em" }} />)}</div></Win>
        </div>
      </Shell>
    );
  },
  "video-bg-hero": () => {
    const t = DARK;
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden text-center text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 30% 30%,rgba(99,102,241,.6),transparent 40%),radial-gradient(circle at 70% 70%,rgba(168,85,247,.5),transparent 45%)" }} />
        <div className="relative grid place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur" style={{ width: "3em", height: "3em", marginBottom: "0.8em" }}>
          <div style={{ marginLeft: "0.2em", borderLeft: "0.7em solid white", borderTop: "0.42em solid transparent", borderBottom: "0.42em solid transparent" }} />
        </div>
        <H size="2em" className="relative max-w-[12em] text-white">See it in motion</H>
        <div className="relative" style={{ marginTop: "0.5em" }}><Ln w="14em" c="bg-white/25" /></div>
      </div>
    );
  },
  "gradient-mesh-hero": () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden text-center">
      <div className="absolute inset-0" style={{ background: "linear-gradient(120deg,#6366f1,#a855f7 40%,#ec4899 75%,#f59e0b)" }} />
      <div className="absolute inset-0 opacity-40 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 20% 20%,#fff,transparent 30%),radial-gradient(circle at 80% 60%,#fff,transparent 25%)" }} />
      <H size="2.2em" className="relative max-w-[12em] text-white drop-shadow">Build something brilliant</H>
      <div className="relative" style={{ marginTop: "0.5em" }}><Ln w="14em" c="bg-white/40" /></div>
      <div className="relative flex" style={{ gap: "0.5em", marginTop: "0.7em" }}>
        <span className="rounded-[0.55em] bg-white font-semibold text-slate-900" style={{ fontSize: "0.62em", padding: "0.55em 1em" }}>Get started</span>
        <span className="rounded-[0.55em] font-semibold text-white ring-1 ring-white/60" style={{ fontSize: "0.62em", padding: "0.55em 1em" }}>Docs</span>
      </div>
    </div>
  ),
  "search-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.7em" className="items-center">
          <H size="2em" className="max-w-[13em]">Find anything in seconds</H>
          <div className={cx("flex w-full items-center rounded-full ring-1", t.ring)} style={{ maxWidth: "20em", padding: "0.55em 0.7em", gap: "0.55em" }}>
            <div className="rounded-full bg-slate-300" style={{ width: "0.9em", height: "0.9em" }} />
            <Ln w="9em" c={t.line} />
            <div className="ml-auto rounded-full bg-indigo-600 text-white" style={{ fontSize: "0.55em", padding: "0.45em 0.9em" }}>Search</div>
          </div>
          <div className="flex flex-wrap items-center justify-center" style={{ gap: "0.4em", marginTop: "0.2em" }}>
            {[3, 4, 3.5, 2.8].map((w, i) => <div key={i} className={cx("rounded-full ring-1", t.ring)} style={{ height: "1.2em", width: `${w}em` }} />)}
          </div>
        </Stack>
      </Shell>
    );
  },

  /* ---------------- Feature Sections ---------------- */
  "feature-grid": () => {
    const t = LIGHT;
    return (
      <Shell t={t}>
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>Features</Eyebrow><H>Everything you need</H></Stack>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.7em", marginTop: "1em" }}>{Array.from({ length: 6 }).map((_, i) => <FeatureCard key={i} t={t} />)}</div>
      </Shell>
    );
  },
  "alternating-feature-rows": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="1em">
          {[false, true].map((rev, r) => (
            <div key={r} className="grid items-center" style={{ gridTemplateColumns: rev ? "1fr 1.1fr" : "1.1fr 1fr", gap: "1.2em" }}>
              {rev && <Img className="h-[5em] w-full" from="from-fuchsia-400" to="to-indigo-500" />}
              <Stack gap="0.45em"><Eyebrow>{r === 0 ? "Automate" : "Analyze"}</Eyebrow><H size="1.3em">{r === 0 ? "Workflows that run" : "Insights in real time"}</H><Ln w="100%" c={t.line} /><Ln w="75%" c={t.line} /></Stack>
              {!rev && <Img className="h-[5em] w-full" />}
            </div>
          ))}
        </Stack>
      </Shell>
    );
  },
  "bento-features": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid w-full" style={{ gridTemplateColumns: "1.4fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "0.7em", height: "11em" }}>
          <div className={cx("row-span-2 rounded-[0.6em] bg-gradient-to-br from-indigo-500 to-violet-600 p-[0.9em] text-white")}><Stack gap="0.5em"><div className="rounded-[0.4em] bg-white/25" style={{ width: "2em", height: "2em" }} /><Ln w="5em" h="0.6em" c="bg-white/60" /><Ln w="90%" c="bg-white/30" /></Stack></div>
          <FeatureCard t={t} /><FeatureCard t={t} /><FeatureCard t={t} /><FeatureCard t={t} />
        </div>
      </Shell>
    );
  },
  "icon-feature-list": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "0.9em 1.4em" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex" style={{ gap: "0.6em" }}><Ic /><Stack gap="0.35em"><Ln w="5em" h="0.55em" c={t.lineHi} /><Ln w="9em" c={t.line} /></Stack></div>
          ))}
        </div>
      </Shell>
    );
  },
  "feature-with-screenshot": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1.1fr", gap: "1.4em" }}>
          <Stack gap="0.6em"><Eyebrow>Dashboard</Eyebrow><H size="1.5em">One view for it all</H><Bullets t={t} n={3} /></Stack>
          <Win t={t}><div className="grid" style={{ gridTemplateColumns: "1fr 2fr", gap: "0.5em" }}><Stack gap="0.4em">{[0, 1, 2].map((i) => <Ln key={i} w="100%" h="0.6em" c={t.soft} />)}</Stack><div className={cx("rounded-[0.4em]", t.soft)} style={{ height: "3.4em" }} /></div></Win>
        </div>
      </Shell>
    );
  },
  "tabbed-features": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.8em" className="items-center">
          <div className={cx("inline-flex rounded-full ring-1", t.ring)} style={{ padding: "0.25em" }}>
            {["Plan", "Build", "Ship"].map((s, i) => <span key={i} className={cx("rounded-full font-semibold", i === 0 ? "bg-indigo-600 text-white" : t.sub)} style={{ fontSize: "0.6em", padding: "0.45em 0.9em" }}>{s}</span>)}
          </div>
          <div className="grid w-full items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.2em" }}>
            <Stack gap="0.45em"><H size="1.3em">Plan with clarity</H><Ln w="100%" c={t.line} /><Ln w="80%" c={t.line} /><div style={{ marginTop: "0.2em" }}><Btn t={t}>Learn more</Btn></div></Stack>
            <Img className="h-[5.5em] w-full" />
          </div>
        </Stack>
      </Shell>
    );
  },

  /* ---------------- Pricing Sections ---------------- */
  "three-tier-pricing": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.2em" className="items-center text-center"><Eyebrow>Pricing</Eyebrow><H>Simple, fair pricing</H></Stack>
        <div className="flex items-center" style={{ gap: "0.8em", marginTop: "1.1em" }}><PlanCard t={t} /><PlanCard t={t} featured /><PlanCard t={t} /></div>
      </Shell>
    );
  },
  "pricing-toggle": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.6em" className="items-center">
          <H>Pricing that scales</H>
          <div className={cx("inline-flex items-center rounded-full ring-1", t.ring)} style={{ padding: "0.25em", gap: "0.3em" }}>
            <span className="rounded-full bg-indigo-600 font-semibold text-white" style={{ fontSize: "0.58em", padding: "0.4em 0.85em" }}>Monthly</span>
            <span className={t.sub} style={{ fontSize: "0.58em", padding: "0.4em 0.5em" }}>Annual</span>
          </div>
          <div className="flex items-center" style={{ gap: "0.8em", marginTop: "0.3em" }}><PlanCard t={t} /><PlanCard t={t} featured /><PlanCard t={t} /></div>
        </Stack>
      </Shell>
    );
  },
  "single-plan-pricing": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("w-full rounded-[0.8em]", t.card)} style={{ maxWidth: "16em", padding: "1.2em" }}>
          <div className="grid items-center" style={{ gridTemplateColumns: "1.2fr 1fr", gap: "1em" }}>
            <Stack gap="0.5em" className="text-left"><Ln w="5em" h="0.6em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Bullets t={t} n={4} /></Stack>
            <div className="rounded-[0.6em] bg-slate-50 text-center ring-1 ring-slate-200" style={{ padding: "1em 0.6em" }}>
              <H size="2em">$49</H><span className={t.sub} style={{ fontSize: "0.5em" }}>one-time</span>
              <div className="rounded-[0.5em] bg-indigo-600 text-white" style={{ fontSize: "0.6em", padding: "0.55em", marginTop: "0.6em" }}>Buy now</div>
            </div>
          </div>
        </div>
      </Shell>
    );
  },
  "comparison-pricing": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className={cx("overflow-hidden rounded-[0.6em] ring-1", t.ring)}>
          <div className="grid bg-slate-50" style={{ gridTemplateColumns: "1.6fr 1fr 1fr 1fr" }}>
            {["Features", "Free", "Pro", "Team"].map((s, i) => <div key={i} className="font-semibold" style={{ fontSize: "0.6em", padding: "0.7em" }}>{s}</div>)}
          </div>
          {Array.from({ length: 4 }).map((_, r) => (
            <div key={r} className="grid items-center border-t border-slate-200" style={{ gridTemplateColumns: "1.6fr 1fr 1fr 1fr" }}>
              <div style={{ padding: "0.6em 0.7em" }}><Ln w="6em" c={t.line} /></div>
              {[0, 1, 2].map((c) => <div key={c} className="text-center text-indigo-500" style={{ padding: "0.6em", fontSize: "0.7em" }}>{c >= 2 || r < 2 ? "✓" : "–"}</div>)}
            </div>
          ))}
        </div>
      </Shell>
    );
  },
  "pricing-with-faq": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.2em" }}>
          <div className="flex" style={{ gap: "0.7em" }}><PlanCard t={t} /><PlanCard t={t} featured /></div>
          <Stack gap="0.5em"><H size="1.2em">Questions?</H><FaqRow t={t} open /><FaqRow t={t} /><FaqRow t={t} /></Stack>
        </div>
      </Shell>
    );
  },

  /* ---------------- Social Proof ---------------- */
  "logo-cloud": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="1em" className="items-center w-full">
          <Ln w="13em" h="0.5em" c={t.line} />
          <div className="flex flex-wrap items-center justify-center" style={{ gap: "1.4em 2em" }}>
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="rounded-[0.3em] bg-slate-300 opacity-70" style={{ width: "4.6em", height: "1.4em" }} />)}
          </div>
        </Stack>
      </Shell>
    );
  },
  "stats-band": () => {
    const t = DARK;
    return (
      <Shell t={t} center pad="1.6em">
        <div className="grid w-full text-center" style={{ gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "1em" }}>
          {[["10M+", "Users"], ["99.9%", "Uptime"], ["4.9★", "Rating"], ["180", "Countries"]].map(([a, b], i) => (
            <Stack key={i} gap="0.3em" className="items-center"><H size="1.8em" className="bg-gradient-to-r from-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">{a}</H><span className={t.sub} style={{ fontSize: "0.55em" }}>{b}</span></Stack>
          ))}
        </div>
      </Shell>
    );
  },
  "testimonial-wall": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.7em" }}>{Array.from({ length: 6 }).map((_, i) => <QuoteCard key={i} t={t} rows={i % 2 ? 2 : 3} />)}</div>
      </Shell>
    );
  },
  "single-testimonial": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <Stack gap="0.7em" className="items-center max-w-[20em]">
          <div className="flex" style={{ gap: "0.1em" }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</div>
          <H size="1.3em" className="text-white">“This completely changed how our team ships software.”</H>
          <div className="flex items-center" style={{ gap: "0.5em", marginTop: "0.3em" }}><Av s="1.9em" c="bg-white/15" /><Stack gap="0.25em" className="text-left"><Ln w="5em" c="bg-white/30" /><Ln w="3.4em" h="0.4em" c="bg-white/15" /></Stack></div>
        </Stack>
      </Shell>
    );
  },
  "rating-block": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "0.8fr 1.2fr", gap: "1.4em" }}>
          <Stack gap="0.4em" className="items-center text-center"><H size="2.4em">4.9</H><div className="flex" style={{ gap: "0.15em" }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</div><Ln w="6em" h="0.4em" c={t.line} /></Stack>
          <Stack gap="0.6em">{[0, 1].map((i) => <QuoteCard key={i} t={t} rows={2} />)}</Stack>
        </div>
      </Shell>
    );
  },
  "case-study-cards": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8em" }}>
          {[["+248%", "from-indigo-400", "to-violet-500"], ["3.2x", "from-emerald-400", "to-teal-500"], ["-60%", "from-fuchsia-400", "to-pink-500"]].map(([m, f, to], i) => (
            <div key={i} className={cx("overflow-hidden rounded-[0.6em]", t.card)}>
              <Img className="h-[3em] w-full rounded-none" from={f as string} to={to as string} />
              <Stack gap="0.4em" className="p-[0.8em]"><H size="1.3em">{m}</H><Ln w="100%" c={t.line} /><Ln w="70%" c={t.line} /></Stack>
            </div>
          ))}
        </div>
      </Shell>
    );
  },

  /* ---------------- CTA Sections ---------------- */
  "cta-band": () => (
    <div className="absolute inset-0 flex items-center justify-between overflow-hidden bg-gradient-to-r from-indigo-600 to-violet-600 text-white" style={{ padding: "1.7em" }}>
      <Stack gap="0.45em"><H size="1.7em" className="text-white">Ready to dive in?</H><Ln w="13em" c="bg-white/30" /></Stack>
      <span className="shrink-0 rounded-[0.6em] bg-white font-bold text-indigo-600" style={{ fontSize: "0.7em", padding: "0.7em 1.2em" }}>Get started</span>
    </div>
  ),
  "newsletter-signup": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.6em" className="items-center">
          <H>Join the newsletter</H><Ln w="15em" c={t.line} />
          <div className="flex w-full items-center" style={{ maxWidth: "18em", gap: "0.4em", marginTop: "0.3em" }}>
            <div className={cx("flex flex-1 items-center rounded-[0.55em] ring-1", t.ring)} style={{ padding: "0.6em 0.7em" }}><Ln w="8em" c={t.line} /></div>
            <span className="rounded-[0.55em] bg-indigo-600 font-semibold text-white" style={{ fontSize: "0.62em", padding: "0.65em 1em" }}>Subscribe</span>
          </div>
        </Stack>
      </Shell>
    );
  },
  "waitlist-cta": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <Stack gap="0.6em" className="items-center">
          <span className="rounded-full bg-white/10 font-semibold uppercase tracking-wider text-indigo-300 ring-1 ring-white/15" style={{ fontSize: "0.5em", padding: "0.4em 0.8em" }}>Coming soon</span>
          <H size="1.8em" className="text-white">Join the waitlist</H>
          <div className="flex w-full items-center" style={{ maxWidth: "17em", gap: "0.4em" }}>
            <div className="flex flex-1 items-center rounded-[0.55em] ring-1 ring-white/15" style={{ padding: "0.6em 0.7em" }}><Ln w="8em" c="bg-white/15" /></div>
            <span className="rounded-[0.55em] bg-white font-semibold text-slate-900" style={{ fontSize: "0.62em", padding: "0.65em 1em" }}>Join</span>
          </div>
          <div className="flex items-center" style={{ gap: "0.3em", marginTop: "0.3em" }}>
            <div className="flex" style={{ marginLeft: "0.4em" }}>{[0, 1, 2, 3].map((i) => <div key={i} className="rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400 ring-2 ring-slate-950" style={{ width: "1.4em", height: "1.4em", marginLeft: "-0.4em" }} />)}</div>
            <Ln w="6em" h="0.4em" c="bg-white/20" />
          </div>
        </Stack>
      </Shell>
    );
  },
  "gradient-cta": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <div className="relative w-full overflow-hidden rounded-[0.9em] text-center" style={{ maxWidth: "22em", padding: "1.6em", background: "linear-gradient(120deg,#4f46e5,#7c3aed 50%,#db2777)" }}>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 25% 20%,#fff,transparent 35%)" }} />
          <H size="1.7em" className="relative text-white">Start building today</H>
          <div className="relative" style={{ marginTop: "0.4em" }}><Ln w="14em" c="bg-white/40" /></div>
          <div className="relative flex justify-center" style={{ gap: "0.5em", marginTop: "0.8em" }}>
            <span className="rounded-[0.55em] bg-white font-semibold text-indigo-700" style={{ fontSize: "0.62em", padding: "0.6em 1.1em" }}>Get started</span>
            <span className="rounded-[0.55em] font-semibold text-white ring-1 ring-white/50" style={{ fontSize: "0.62em", padding: "0.6em 1.1em" }}>Contact</span>
          </div>
        </div>
      </Shell>
    );
  },
  "contact-cta": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.4em" }}>
          <Stack gap="0.6em"><Eyebrow>Contact</Eyebrow><H size="1.5em">Let’s talk</H><Ln w="100%" c={t.line} /><Stack gap="0.45em" className="mt-[0.3em]">{[0, 1, 2].map((i) => <div key={i} className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-full bg-indigo-500/15" style={{ width: "1.3em", height: "1.3em" }} /><Ln w={`${7 - i}em`} c={t.line} /></div>)}</Stack></Stack>
          <div className={cx("rounded-[0.7em]", t.card)} style={{ padding: "0.9em" }}><Stack gap="0.55em">{[0, 1].map((i) => <div key={i} className={cx("rounded-[0.5em] ring-1", t.ring)} style={{ padding: "0.6em" }}><Ln w={`${8 - i * 2}em`} c={t.line} /></div>)}<div className={cx("rounded-[0.5em] ring-1", t.ring)} style={{ padding: "0.6em", height: "2.4em" }} /><div className="rounded-[0.5em] bg-indigo-600 text-center font-semibold text-white" style={{ fontSize: "0.6em", padding: "0.6em" }}>Send message</div></Stack></div>
        </div>
      </Shell>
    );
  },

  /* ---------------- Content Cards ---------------- */
  "product-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("w-[12em] overflow-hidden rounded-[0.7em]", t.card)}>
          <Img className="h-[6em] w-full rounded-none" from="from-rose-300" to="to-orange-300" />
          <Stack gap="0.4em" className="p-[0.8em]">
            <div className="flex items-center justify-between"><Ln w="6em" h="0.55em" c={t.lineHi} /><H size="0.9em">$89</H></div>
            <Ln w="100%" c={t.line} />
            <div className="rounded-[0.5em] bg-slate-900 text-center font-semibold text-white" style={{ fontSize: "0.6em", padding: "0.55em", marginTop: "0.2em" }}>Add to cart</div>
          </Stack>
        </div>
      </Shell>
    );
  },
  "profile-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("w-[11em] overflow-hidden rounded-[0.7em] text-center", t.card)}>
          <div className="h-[3em] bg-gradient-to-r from-indigo-400 to-fuchsia-400" />
          <div className="flex flex-col items-center" style={{ padding: "0 0.8em 0.9em", marginTop: "-1.4em" }}>
            <Av s="2.8em" c="bg-white ring-4 ring-white" />
            <div style={{ marginTop: "0.4em" }}><Ln w="5em" h="0.6em" c={t.lineHi} /></div>
            <div style={{ marginTop: "0.35em" }}><Ln w="6.5em" c={t.line} /></div>
            <div className="flex" style={{ gap: "0.4em", marginTop: "0.6em" }}><div className="rounded-[0.5em] bg-indigo-600 text-white" style={{ fontSize: "0.55em", padding: "0.45em 0.9em" }}>Follow</div><div className={cx("rounded-[0.5em] ring-1", t.ring)} style={{ fontSize: "0.55em", padding: "0.45em 0.9em" }}>Message</div></div>
          </div>
        </div>
      </Shell>
    );
  },
  "blog-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("w-[13em] overflow-hidden rounded-[0.7em]", t.card)}>
          <Img className="h-[5em] w-full rounded-none" from="from-sky-300" to="to-indigo-400" />
          <Stack gap="0.4em" className="p-[0.85em]">
            <span className="font-semibold uppercase tracking-wider text-indigo-500" style={{ fontSize: "0.5em" }}>Engineering</span>
            <Ln w="100%" h="0.6em" c={t.lineHi} /><Ln w="70%" h="0.6em" c={t.lineHi} />
            <div className="flex items-center" style={{ gap: "0.4em", marginTop: "0.3em" }}><Av s="1.4em" c={t.soft} /><Ln w="4em" h="0.4em" c={t.line} /><span className={t.sub} style={{ fontSize: "0.45em", marginLeft: "auto" }}>5 min</span></div>
          </Stack>
        </div>
      </Shell>
    );
  },
  "stat-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "0.7em" }}>
          {[["Revenue", "$48.2k", "+12%", "text-emerald-500"], ["Users", "8,420", "+4.8%", "text-emerald-500"]].map(([a, b, c, col], i) => (
            <div key={i} className={cx("w-[8em] rounded-[0.6em]", t.card)} style={{ padding: "0.8em" }}>
              <div className="flex items-center justify-between"><Ln w="3.4em" h="0.4em" c={t.line} /><div className="rounded-[0.3em] bg-indigo-500/15" style={{ width: "1.3em", height: "1.3em" }} /></div>
              <H size="1.5em" className="mt-[0.4em]">{b}</H>
              <span className={cx("font-semibold", col as string)} style={{ fontSize: "0.5em" }}>{c} ↑</span>
            </div>
          ))}
        </div>
      </Shell>
    );
  },
  "media-card": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <div className="relative w-[13em] overflow-hidden rounded-[0.7em]" style={{ height: "8em" }}>
          <Img className="absolute inset-0 rounded-none" from="from-violet-500" to="to-fuchsia-600" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute left-0 top-0 m-[0.6em] grid place-items-center rounded-full bg-white/20 ring-1 ring-white/40 backdrop-blur" style={{ width: "2em", height: "2em" }}><div style={{ marginLeft: "0.15em", borderLeft: "0.5em solid white", borderTop: "0.3em solid transparent", borderBottom: "0.3em solid transparent" }} /></div>
          <Stack gap="0.3em" className="absolute bottom-0 p-[0.8em]"><Ln w="7em" h="0.55em" c="bg-white/80" /><Ln w="4em" h="0.4em" c="bg-white/40" /></Stack>
        </div>
      </Shell>
    );
  },
  "hover-reveal-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="relative w-[12em] overflow-hidden rounded-[0.7em]" style={{ height: "8em" }}>
          <Img className="absolute inset-0 rounded-none" from="from-indigo-400" to="to-cyan-400" />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-indigo-900/80 via-indigo-900/20 to-transparent" style={{ padding: "0.8em" }}>
            <Ln w="7em" h="0.6em" c="bg-white/90" />
            <div style={{ marginTop: "0.4em" }}><Ln w="9em" c="bg-white/40" /></div>
            <div className="flex items-center text-white" style={{ gap: "0.3em", marginTop: "0.5em", fontSize: "0.55em" }}>Read more →</div>
          </div>
        </div>
      </Shell>
    );
  },
  "glass-card": () => (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#6366f1,#a855f7 50%,#ec4899)" }} />
      <div className="absolute rounded-full bg-amber-300/60 blur-2xl" style={{ width: "6em", height: "6em", left: "18%", top: "20%" }} />
      <div className="relative w-[12em] rounded-[0.8em] bg-white/15 ring-1 ring-white/30 backdrop-blur-md" style={{ padding: "1em", boxShadow: "0 1.4em 3em -1em rgba(0,0,0,.4)" }}>
        <div className="rounded-[0.4em] bg-white/30" style={{ width: "2em", height: "2em" }} />
        <div style={{ marginTop: "0.6em" }}><Ln w="7em" h="0.6em" c="bg-white/80" /></div>
        <Stack gap="0.35em" className="mt-[0.45em]"><Ln w="100%" c="bg-white/40" /><Ln w="75%" c="bg-white/40" /></Stack>
        <div className="rounded-[0.5em] bg-white text-center font-semibold text-indigo-700" style={{ fontSize: "0.6em", padding: "0.55em", marginTop: "0.7em" }}>Explore</div>
      </div>
    </div>
  ),
  "pricing-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="w-[10em]"><PlanCard t={t} featured /></div>
      </Shell>
    );
  },

  /* ---------------- Navbars & Headers ---------------- */
  navbar: () => {
    const t = LIGHT;
    return <Shell t={t} className="justify-start" pad="1.2em"><NavBar t={t} /><div className="mt-[1em] flex-1 rounded-[0.6em]" style={{ background: "repeating-linear-gradient(45deg,#f1f5f9,#f1f5f9 0.7em,#f8fafc 0.7em,#f8fafc 1.4em)" }} /></Shell>;
  },
  "sticky-header": () => {
    const t = LIGHT;
    return (
      <Shell t={t} pad="0">
        <div className="flex items-center justify-between border-b border-slate-200 bg-white/90 px-[1.2em] backdrop-blur" style={{ height: "2.6em" }}>
          <div className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.2em", height: "1.2em" }} /><Ln w="3em" c={t.lineHi} /></div>
          <div className="flex" style={{ gap: "0.7em" }}>{[0, 1, 2].map((i) => <Ln key={i} w="3em" h="0.4em" c={t.line} />)}</div>
          <Btn t={t}>Sign up</Btn>
        </div>
        <div className="flex-1" style={{ padding: "1.2em" }}><Stack gap="0.5em"><Ln w="9em" h="0.8em" c={t.lineHi} /><Ln w="14em" c={t.line} /><Ln w="11em" c={t.line} /></Stack></div>
      </Shell>
    );
  },
  "mega-menu": () => {
    const t = LIGHT;
    return (
      <Shell t={t} pad="1.2em">
        <NavBar t={t} />
        <div className={cx("mt-[0.5em] w-[18em] self-center rounded-[0.6em]", t.card)} style={{ padding: "0.9em", boxShadow: "0 1.2em 3em -1.2em rgba(0,0,0,.35)" }}>
          <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8em" }}>
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="flex items-center" style={{ gap: "0.45em" }}><div className="rounded-[0.35em] bg-indigo-500/15" style={{ width: "1.5em", height: "1.5em" }} /><Stack gap="0.25em"><Ln w="3.4em" h="0.4em" c={t.lineHi} /><Ln w="2.6em" h="0.35em" c={t.line} /></Stack></div>)}
          </div>
        </div>
      </Shell>
    );
  },
  "transparent-header": () => (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#1e1b4b,#4f46e5 60%,#7c3aed)" }} />
      <div className="relative" style={{ padding: "1.2em" }}>
        <NavBar t={DARK} transparent />
        <Stack gap="0.5em" className="items-center text-center text-white">
          <div style={{ marginTop: "1.4em" }}><H size="1.9em" className="text-white">Float above the fold</H></div>
          <Ln w="14em" c="bg-white/30" />
        </Stack>
      </div>
    </div>
  ),
  "mobile-drawer-nav": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center pad="0">
        <div className="relative w-[8.5em] overflow-hidden rounded-[1em] ring-1 ring-slate-300" style={{ height: "13em" }}>
          <div className="flex items-center justify-between border-b border-slate-200 px-[0.8em]" style={{ height: "2.2em" }}><div className="rounded-[0.25em] bg-indigo-500" style={{ width: "1em", height: "1em" }} /><Stack gap="0.2em">{[0, 1, 2].map((i) => <div key={i} className="rounded-full bg-slate-700" style={{ width: "1.1em", height: "0.16em" }} />)}</Stack></div>
          <div className="absolute bottom-0 right-0 top-[2.2em] w-[5.5em] border-l border-slate-200 bg-slate-50" style={{ padding: "0.8em", boxShadow: "-1em 0 2em -0.5em rgba(0,0,0,.2)" }}><Stack gap="0.6em">{[0, 1, 2, 3].map((i) => <Ln key={i} w={`${4 - i * 0.3}em`} h="0.45em" c={i === 0 ? "bg-indigo-500" : t.line} />)}</Stack></div>
        </div>
      </Shell>
    );
  },

  /* ---------------- Footers ---------------- */
  "multi-column-footer": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center" pad="1.6em">
        <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "1.2em" }}>
          <Stack gap="0.5em"><div className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.4em", height: "1.4em" }} /><Ln w="3.4em" c="bg-white/30" /></div><Ln w="9em" c={t.line} /><div className="flex" style={{ gap: "0.4em" }}>{[0, 1, 2].map((i) => <div key={i} className="rounded-full bg-white/10" style={{ width: "1.4em", height: "1.4em" }} />)}</div></Stack>
          <FooterCols t={t} n={3} />
        </div>
        <div className="mt-[1.2em] flex items-center justify-between border-t border-white/10 pt-[0.8em]"><Ln w="8em" h="0.4em" c={t.line} /><Ln w="5em" h="0.4em" c={t.line} /></div>
      </Shell>
    );
  },
  "minimal-footer": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.7em" className="items-center w-full">
          <div className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.3em", height: "1.3em" }} /><Ln w="3.4em" c={t.lineHi} /></div>
          <div className="flex" style={{ gap: "1em" }}>{[0, 1, 2, 3].map((i) => <Ln key={i} w="3em" h="0.4em" c={t.line} />)}</div>
          <Ln w="9em" h="0.35em" c={t.line} />
        </Stack>
      </Shell>
    );
  },
  "newsletter-footer": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center" pad="1.6em">
        <div className="flex items-center justify-between border-b border-white/10 pb-[1em]">
          <Stack gap="0.4em"><H size="1.2em" className="text-white">Stay in the loop</H><Ln w="10em" c={t.line} /></Stack>
          <div className="flex items-center" style={{ gap: "0.4em" }}><div className="rounded-[0.5em] ring-1 ring-white/15" style={{ padding: "0.6em 1.4em" }}><Ln w="6em" c="bg-white/15" /></div><span className="rounded-[0.5em] bg-indigo-500 font-semibold text-white" style={{ fontSize: "0.6em", padding: "0.6em 1em" }}>Join</span></div>
        </div>
        <div className="mt-[1em]"><FooterCols t={t} n={4} /></div>
      </Shell>
    );
  },
  "mega-footer": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center" pad="1.5em">
        <div className="grid" style={{ gridTemplateColumns: "repeat(5,1fr)", gap: "1em" }}>{Array.from({ length: 5 }).map((_, i) => <Stack key={i} gap="0.4em"><Ln w="3em" h="0.45em" c="bg-white/30" />{[0, 1, 2, 3].map((j) => <Ln key={j} w={`${3.4 - j * 0.3}em`} h="0.35em" c={t.line} />)}</Stack>)}</div>
        <div className="mt-[1.2em] flex items-center justify-between border-t border-white/10 pt-[0.8em]"><div className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.2em", height: "1.2em" }} /><Ln w="6em" h="0.4em" c={t.line} /></div><div className="flex" style={{ gap: "0.4em" }}>{[0, 1, 2].map((i) => <div key={i} className="rounded-full bg-white/10" style={{ width: "1.3em", height: "1.3em" }} />)}</div></div>
      </Shell>
    );
  },
  "app-footer": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <Stack gap="0.8em" className="items-center">
          <H size="1.3em" className="text-white">Get the app</H>
          <div className="flex" style={{ gap: "0.5em" }}>{[0, 1].map((i) => <div key={i} className="flex items-center rounded-[0.5em] bg-white/10 ring-1 ring-white/15" style={{ gap: "0.4em", padding: "0.5em 0.8em" }}><div className="rounded-[0.25em] bg-white/70" style={{ width: "1.3em", height: "1.3em" }} /><Stack gap="0.2em"><Ln w="2em" h="0.3em" c="bg-white/30" /><Ln w="3em" h="0.4em" c="bg-white/50" /></Stack></div>)}</div>
          <Ln w="9em" h="0.35em" c={t.line} />
        </Stack>
      </Shell>
    );
  },

  /* ---------------- FAQ Sections ---------------- */
  "accordion-faq": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.5em" className="items-center"><H>Frequently asked</H><div className="w-full" style={{ maxWidth: "20em" }}><Stack gap="0.5em"><FaqRow t={t} open /><FaqRow t={t} /><FaqRow t={t} /><FaqRow t={t} /></Stack></div></Stack>
      </Shell>
    );
  },
  "two-column-faq": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "0.8fr 1.2fr", gap: "1.4em" }}>
          <Stack gap="0.5em"><H size="1.4em">Questions &amp; answers</H><Ln w="8em" c={t.line} /><div style={{ marginTop: "0.3em" }}><Btn t={t} solid={false}>Contact us</Btn></div></Stack>
          <Stack gap="0.5em">{[0, 1, 2].map((i) => <div key={i} className="border-b border-slate-200" style={{ paddingBottom: "0.6em" }}><Stack gap="0.4em"><Ln w="8em" h="0.5em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Ln w="80%" c={t.line} /></Stack></div>)}</Stack>
        </div>
      </Shell>
    );
  },
  "searchable-faq": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.7em" className="items-center">
          <H>How can we help?</H>
          <div className={cx("flex w-full items-center rounded-full ring-1", t.ring)} style={{ maxWidth: "18em", padding: "0.55em 0.8em", gap: "0.5em" }}><div className="rounded-full bg-slate-300" style={{ width: "0.9em", height: "0.9em" }} /><Ln w="9em" c={t.line} /></div>
          <div className="w-full" style={{ maxWidth: "20em" }}><Stack gap="0.45em"><FaqRow t={t} /><FaqRow t={t} open /><FaqRow t={t} /></Stack></div>
        </Stack>
      </Shell>
    );
  },
  "categorized-faq": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.7em" className="items-center">
          <div className="flex" style={{ gap: "0.4em" }}>{["General", "Billing", "API"].map((s, i) => <span key={i} className={cx("rounded-full font-semibold", i === 0 ? "bg-indigo-600 text-white" : cx("ring-1", t.ring, t.sub))} style={{ fontSize: "0.55em", padding: "0.4em 0.85em" }}>{s}</span>)}</div>
          <div className="w-full" style={{ maxWidth: "20em" }}><Stack gap="0.45em"><FaqRow t={t} open /><FaqRow t={t} /><FaqRow t={t} /></Stack></div>
        </Stack>
      </Shell>
    );
  },

  /* ---------------- Content Sections ---------------- */
  "team-grid": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>Our team</Eyebrow><H>Meet the people</H></Stack>
        <div className="grid" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "0.9em", marginTop: "1em" }}>{Array.from({ length: 4 }).map((_, i) => <Stack key={i} gap="0.4em" className="items-center text-center"><Av s="3.2em" c="bg-gradient-to-br from-indigo-300 to-fuchsia-300" /><Ln w="4em" h="0.45em" c={t.lineHi} /><Ln w="3em" h="0.35em" c={t.line} /></Stack>)}</div>
      </Shell>
    );
  },
  "timeline-steps": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "repeat(4,1fr)", gap: "0.8em" }}>
          {[1, 2, 3, 4].map((n, i) => (
            <Stack key={i} gap="0.5em">
              <div className="flex items-center" style={{ gap: "0.4em" }}><div className="grid place-items-center rounded-full bg-indigo-600 font-bold text-white" style={{ width: "1.6em", height: "1.6em", fontSize: "0.6em" }}>{n}</div>{i < 3 && <div className="h-[0.12em] flex-1 bg-slate-200" />}</div>
              <Ln w="4em" h="0.5em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Ln w="70%" c={t.line} />
            </Stack>
          ))}
        </div>
      </Shell>
    );
  },
  "blog-listing": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8em" }}>
          {[["from-sky-300", "to-indigo-400"], ["from-rose-300", "to-orange-300"], ["from-emerald-300", "to-teal-400"]].map(([f, to], i) => (
            <Stack key={i} gap="0.4em"><Img className="h-[4em] w-full" from={f} to={to} /><span className="font-semibold uppercase tracking-wider text-indigo-500" style={{ fontSize: "0.45em" }}>Article</span><Ln w="100%" h="0.5em" c={t.lineHi} /><Ln w="60%" h="0.5em" c={t.lineHi} /></Stack>
          ))}
        </div>
      </Shell>
    );
  },
  "gallery-grid": () => {
    const t = LIGHT;
    const colors = [["from-indigo-400", "to-violet-500"], ["from-rose-400", "to-pink-500"], ["from-emerald-400", "to-teal-500"], ["from-amber-400", "to-orange-500"], ["from-sky-400", "to-blue-500"], ["from-fuchsia-400", "to-purple-500"]];
    return (
      <Shell t={t} className="justify-center" pad="1.2em">
        <div className="grid" style={{ gridTemplateColumns: "repeat(4,1fr)", gridAutoRows: "3.2em", gap: "0.5em" }}>
          {colors.map(([f, to], i) => <Img key={i} className={cx("h-full w-full", i === 0 && "row-span-2", i === 3 && "col-span-2")} from={f} to={to} />)}
        </div>
      </Shell>
    );
  },
  "contact-section": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-stretch overflow-hidden rounded-[0.7em] ring-1 ring-slate-200" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ padding: "1em" }}><Stack gap="0.55em"><H size="1.3em">Get in touch</H>{[0, 1].map((i) => <div key={i} className={cx("rounded-[0.5em] ring-1", t.ring)} style={{ padding: "0.6em" }}><Ln w={`${7 - i}em`} c={t.line} /></div>)}<div className={cx("rounded-[0.5em] ring-1", t.ring)} style={{ padding: "0.6em", height: "2.2em" }} /><div className="rounded-[0.5em] bg-indigo-600 text-center font-semibold text-white" style={{ fontSize: "0.6em", padding: "0.55em" }}>Send</div></Stack></div>
          <div className="relative bg-gradient-to-br from-slate-200 to-slate-300"><div className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center"><div className="rounded-full bg-indigo-600/20" style={{ width: "3em", height: "3em" }} /><div className="absolute rounded-full bg-indigo-600 ring-4 ring-white" style={{ width: "1em", height: "1em" }} /></div></div>
        </div>
      </Shell>
    );
  },
  "announcement-banner": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-start" pad="0">
        <div className="flex items-center justify-center gap-[0.6em] bg-gradient-to-r from-indigo-600 to-violet-600 text-white" style={{ height: "2.4em" }}>
          <span className="rounded-full bg-white/20 font-bold uppercase" style={{ fontSize: "0.45em", padding: "0.3em 0.6em" }}>New</span>
          <Ln w="11em" h="0.4em" c="bg-white/50" />
          <span style={{ fontSize: "0.55em" }}>→</span>
        </div>
        <div className="flex-1" style={{ padding: "1.2em" }}><NavBar t={t} /></div>
      </Shell>
    );
  },

  /* ---------------- Scroll Sections ---------------- */
  "sticky-scroll-narrative": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.4em" }}>
          <Stack gap="0.8em">
            <div className="opacity-40"><Stack gap="0.3em"><Ln w="5em" h="0.5em" c={t.line} /><Ln w="8em" c={t.line} /></Stack></div>
            <div><Stack gap="0.3em"><Ln w="6em" h="0.6em" c="bg-indigo-400" /><Ln w="9em" c={t.line} /><Ln w="7em" c={t.line} /></Stack></div>
            <div className="opacity-40"><Stack gap="0.3em"><Ln w="5em" h="0.5em" c={t.line} /><Ln w="8em" c={t.line} /></Stack></div>
          </Stack>
          <div className="relative"><Win t={t} dark><div className={cx("rounded-[0.4em] bg-white/5")} style={{ height: "4.4em" }} /></Win><span className="absolute -left-[1.2em] top-1/2 -translate-y-1/2 rounded-full bg-indigo-500 text-white" style={{ fontSize: "0.5em", padding: "0.3em 0.5em" }}>sticky</span></div>
        </div>
      </Shell>
    );
  },
  "horizontal-scroll-gallery": () => {
    const t = LIGHT;
    const colors = [["from-indigo-400", "to-violet-500"], ["from-rose-400", "to-pink-500"], ["from-emerald-400", "to-teal-500"], ["from-amber-400", "to-orange-500"]];
    return (
      <Shell t={t} className="justify-center" pad="1.2em">
        <div className="flex items-center justify-between"><H size="1.2em">Featured work</H><div className="flex" style={{ gap: "0.3em" }}>{["‹", "›"].map((s, i) => <div key={i} className={cx("grid place-items-center rounded-full ring-1", t.ring)} style={{ width: "1.8em", height: "1.8em", fontSize: "0.7em" }}>{s}</div>)}</div></div>
        <div className="mt-[0.8em] flex" style={{ gap: "0.7em" }}>{colors.map(([f, to], i) => <div key={i} className="shrink-0" style={{ width: "9em" }}><Img className="h-[6em] w-full" from={f} to={to} /></div>)}<div className="shrink-0 opacity-40" style={{ width: "4em" }}><Img className="h-[6em] w-full" from="from-slate-300" to="to-slate-400" /></div></div>
      </Shell>
    );
  },
  "scroll-snap-sections": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center pad="1.2em">
        <div className="flex w-full items-stretch" style={{ gap: "0.6em" }}>
          {[["from-indigo-500", "to-violet-600", true], ["from-slate-200", "to-slate-300", false], ["from-slate-200", "to-slate-300", false]].map(([f, to, active], i) => (
            <div key={i} className={cx("flex-1 rounded-[0.6em] bg-gradient-to-br", f as string, to as string)} style={{ height: "8em", opacity: active ? 1 : 0.5, transform: active ? "scale(1)" : "scale(0.92)" }} />
          ))}
        </div>
        <div className="mt-[0.7em] flex" style={{ gap: "0.35em" }}>{[true, false, false].map((a, i) => <div key={i} className={cx("rounded-full", a ? "bg-indigo-600" : "bg-slate-300")} style={{ width: a ? "1.2em" : "0.5em", height: "0.5em" }} />)}</div>
      </Shell>
    );
  },
  "parallax-section": () => (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(160deg,#312e81,#1e1b4b)" }} />
      <div className="absolute rounded-full bg-fuchsia-500/40 blur-2xl" style={{ width: "7em", height: "7em", left: "8%", top: "10%" }} />
      <div className="absolute rounded-full bg-indigo-400/40 blur-2xl" style={{ width: "5em", height: "5em", right: "12%", bottom: "12%" }} />
      <div className="absolute left-1/2 top-[20%] h-[4em] w-[10em] -translate-x-1/2 rounded-[0.6em] bg-white/10 ring-1 ring-white/20 backdrop-blur" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <H size="1.9em" className="text-white">Depth in motion</H>
        <div style={{ marginTop: "0.4em" }}><Ln w="12em" c="bg-white/30" /></div>
      </div>
    </div>
  ),
  "sticky-image-text": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.4em" }}>
          <div className="relative"><Img className="h-[8em] w-full" from="from-indigo-400" to="to-cyan-400" /><span className="absolute right-[0.5em] top-[0.5em] rounded-full bg-white/80 font-semibold text-indigo-600 backdrop-blur" style={{ fontSize: "0.45em", padding: "0.3em 0.6em" }}>sticky</span></div>
          <Stack gap="0.9em">{[0, 1, 2].map((i) => <Stack key={i} gap="0.35em"><Ln w="6em" h="0.55em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Ln w="75%" c={t.line} /></Stack>)}</Stack>
        </div>
      </Shell>
    );
  },
  "reveal-on-scroll": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8em" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} className={cx("rounded-[0.6em]", t.card)} style={{ padding: "0.9em", opacity: 1 - i * 0.35, transform: `translateY(${i * 0.9}em)` }}>
              <Stack gap="0.5em"><Ic /><Ln w="4em" h="0.5em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Ln w="80%" c={t.line} /></Stack>
            </div>
          ))}
        </div>
        <div className="mt-[0.8em] flex items-center justify-center text-indigo-500" style={{ gap: "0.3em", fontSize: "0.55em" }}>↓ reveals as you scroll</div>
      </Shell>
    );
  },

  /* ---------------- Animated Cards (self-looping reveal demos) ---------------- */
  "scroll-fade-cards": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>On scroll</Eyebrow><H>Fade up into view</H></Stack>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8em", marginTop: "1em" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ animation: "sec-reveal 3.6s ease-in-out infinite", animationDelay: `${i * 0.45}s` }}><FeatureCard t={t} /></div>
          ))}
        </div>
      </Shell>
    );
  },
  "stagger-reveal-cards": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "1fr 1fr", gap: "0.7em" }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{ animation: "sec-reveal 4s ease-in-out infinite", animationDelay: `${i * 0.28}s` }}><FeatureCard t={t} /></div>
          ))}
        </div>
      </Shell>
    );
  },
  "zoom-reveal-cards": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>Pop in</Eyebrow><H>Scale up on reveal</H></Stack>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8em", marginTop: "1em" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ animation: "sec-zoom 3.4s ease-in-out infinite", animationDelay: `${i * 0.4}s` }}><FeatureCard t={t} /></div>
          ))}
        </div>
      </Shell>
    );
  },
  "slide-reveal-cards": () => {
    const t = LIGHT;
    const kf = ["sec-slide-l", "sec-slide-r", "sec-slide-l"];
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.5em">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center" style={{ gap: "0.7em", animation: `${kf[i]} 3.6s ease-in-out infinite`, animationDelay: `${i * 0.4}s` }}>
              <div className={cx("grid shrink-0 place-items-center rounded-[0.5em] bg-indigo-500")} style={{ width: "2.6em", height: "2.6em" }}><div className="rounded-[0.2em] bg-white/85" style={{ width: "1em", height: "1em" }} /></div>
              <Stack gap="0.35em" className="flex-1"><Ln w="6em" h="0.55em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Ln w="80%" c={t.line} /></Stack>
            </div>
          ))}
        </Stack>
      </Shell>
    );
  },
  "tilt-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="relative w-[11em] overflow-hidden rounded-[0.8em] bg-gradient-to-br from-indigo-500 to-violet-600 text-white" style={{ animation: "sec-tilt 4.5s ease-in-out infinite", transformStyle: "preserve-3d", boxShadow: "0 1.4em 3em -1em rgba(76,29,149,.6)" }}>
          <div style={{ padding: "1em" }}>
            <div className="rounded-[0.4em] bg-white/25" style={{ width: "2.2em", height: "2.2em" }} />
            <div style={{ marginTop: "0.6em" }}><Ln w="6em" h="0.6em" c="bg-white/70" /></div>
            <Stack gap="0.35em" className="mt-[0.4em]"><Ln w="100%" c="bg-white/30" /><Ln w="80%" c="bg-white/30" /></Stack>
          </div>
          <div className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(105deg,transparent 42%,rgba(255,255,255,.4) 50%,transparent 58%)" }} />
        </div>
      </Shell>
    );
  },
  "flip-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div style={{ perspective: "40em" }}>
          <div className="relative" style={{ width: "11em", height: "7em", transformStyle: "preserve-3d", animation: "sec-flip 4.5s ease-in-out infinite" }}>
            <div className="absolute inset-0 flex flex-col rounded-[0.7em] bg-white ring-1 ring-slate-200" style={{ backfaceVisibility: "hidden", padding: "0.9em" }}>
              <Img className="h-[3em] w-full" />
              <div style={{ marginTop: "0.5em" }}><Ln w="6em" h="0.55em" c={t.lineHi} /></div>
              <div style={{ marginTop: "0.4em" }}><Ln w="100%" c={t.line} /></div>
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[0.5em] rounded-[0.7em] bg-indigo-600 text-white" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)", padding: "0.9em" }}>
              <Ln w="6em" h="0.5em" c="bg-white/50" /><Ln w="8em" c="bg-white/30" />
              <div className="rounded-[0.5em] bg-white font-semibold text-indigo-600" style={{ fontSize: "0.6em", padding: "0.5em 1em" }}>View</div>
            </div>
          </div>
        </div>
      </Shell>
    );
  },
  "glow-border-card": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <div className="rounded-[0.85em]" style={{ padding: "0.16em", background: "conic-gradient(from var(--angle), #6366f1, #ec4899, #22d3ee, #6366f1)", animation: "spin-angle 3.5s linear infinite", boxShadow: "0 0 2.6em -0.5em rgba(99,102,241,.7)" }}>
          <div className="w-[11em] rounded-[0.7em] bg-slate-950" style={{ padding: "1em" }}>
            <div className="rounded-[0.4em] bg-indigo-500/20" style={{ width: "2.2em", height: "2.2em" }} />
            <div style={{ marginTop: "0.6em" }}><Ln w="6em" h="0.6em" c="bg-white/40" /></div>
            <Stack gap="0.35em" className="mt-[0.4em]"><Ln w="100%" c={t.line} /><Ln w="75%" c={t.line} /></Stack>
          </div>
        </div>
      </Shell>
    );
  },
  "expanding-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="w-[12em] overflow-hidden rounded-[0.7em] bg-white ring-1 ring-slate-200">
          <div className="flex items-center justify-between" style={{ padding: "0.8em" }}>
            <div className="flex items-center" style={{ gap: "0.5em" }}><Ic /><Ln w="5em" h="0.55em" c={t.lineHi} /></div>
            <span className={t.sub} style={{ fontSize: "0.8em" }}>⌄</span>
          </div>
          <div style={{ animation: "sec-grow 3.6s ease-in-out infinite", transformOrigin: "top" }}>
            <div className="border-t border-slate-100" style={{ padding: "0.8em" }}>
              <Stack gap="0.4em"><Ln w="100%" c={t.line} /><Ln w="90%" c={t.line} /><Ln w="70%" c={t.line} /></Stack>
            </div>
          </div>
        </div>
      </Shell>
    );
  },

  /* ---------------- Added blocks (depth) ---------------- */
  "app-store-hero": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1.1fr 0.9fr", gap: "1.4em" }}>
          <Stack gap="0.7em">
            <Eyebrow>Now on mobile</Eyebrow>
            <H size="1.9em" className="text-white">Your day, in your pocket</H>
            <Ln w="13em" c={t.line} />
            <div className="flex" style={{ gap: "0.5em", marginTop: "0.3em" }}>{[0, 1].map((i) => <div key={i} className="flex items-center rounded-[0.5em] bg-white/10 ring-1 ring-white/15" style={{ gap: "0.4em", padding: "0.5em 0.8em" }}><div className="rounded-[0.25em] bg-white/70" style={{ width: "1.3em", height: "1.3em" }} /><Stack gap="0.2em"><Ln w="2em" h="0.3em" c="bg-white/30" /><Ln w="3em" h="0.4em" c="bg-white/50" /></Stack></div>)}</div>
          </Stack>
          <div className="flex justify-center"><div className="rounded-[1.1em] bg-slate-800 ring-1 ring-white/15" style={{ width: "6em", height: "10em", padding: "0.5em" }}><div className="h-full w-full rounded-[0.8em] bg-gradient-to-b from-indigo-500 to-fuchsia-600" /></div></div>
        </div>
      </Shell>
    );
  },
  "signup-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1.1fr 0.9fr", gap: "1.4em" }}>
          <Stack gap="0.6em"><Eyebrow>Get started free</Eyebrow><H size="1.8em">Create your account</H><Ln w="13em" c={t.line} /><Bullets t={t} n={3} /></Stack>
          <div className={cx("rounded-[0.8em]", t.card)} style={{ padding: "1em" }}><Stack gap="0.55em">{[0, 1].map((i) => <div key={i} className={cx("rounded-[0.5em] ring-1", t.ring)} style={{ padding: "0.6em" }}><Ln w={`${7 - i}em`} c={t.line} /></div>)}<div className="rounded-[0.5em] bg-indigo-600 text-center font-semibold text-white" style={{ fontSize: "0.62em", padding: "0.6em" }}>Sign up</div><Ln w="8em" h="0.35em" c={t.line} /></Stack></div>
        </div>
      </Shell>
    );
  },
  "feature-comparison-table": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.6em" className="items-center w-full">
          <H>Why teams switch</H>
          <div className={cx("w-full overflow-hidden rounded-[0.6em] ring-1", t.ring)} style={{ maxWidth: "22em" }}>
            <div className="grid" style={{ gridTemplateColumns: "1.6fr 1fr 1fr" }}><div style={{ padding: "0.6em" }} /><div className="bg-indigo-50 text-center font-semibold text-indigo-600" style={{ fontSize: "0.55em", padding: "0.6em" }}>Us</div><div className="text-center font-semibold text-slate-400" style={{ fontSize: "0.55em", padding: "0.6em" }}>Others</div></div>
            {[0, 1, 2, 3].map((r) => (<div key={r} className="grid items-center border-t border-slate-200" style={{ gridTemplateColumns: "1.6fr 1fr 1fr" }}><div style={{ padding: "0.55em 0.6em" }}><Ln w="6em" c={t.line} /></div><div className="bg-indigo-50/50 text-center text-indigo-500" style={{ padding: "0.55em", fontSize: "0.7em" }}>✓</div><div className="text-center text-slate-300" style={{ padding: "0.55em", fontSize: "0.7em" }}>{r < 2 ? "✓" : "✕"}</div></div>))}
          </div>
        </Stack>
      </Shell>
    );
  },
  "feature-carousel": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center" pad="1.2em">
        <div className="flex items-center justify-between"><H size="1.2em">Explore features</H><div className="flex" style={{ gap: "0.3em" }}>{["‹", "›"].map((s, i) => <div key={i} className={cx("grid place-items-center rounded-full ring-1", t.ring)} style={{ width: "1.8em", height: "1.8em", fontSize: "0.7em" }}>{s}</div>)}</div></div>
        <div className="mt-[0.8em] flex" style={{ gap: "0.7em" }}>{[1, 0.55, 0.55].map((o, i) => <div key={i} style={{ opacity: o, flex: "0 0 auto", width: "10em" }}><FeatureCard t={t} /></div>)}</div>
        <div className="mt-[0.7em] flex justify-center" style={{ gap: "0.35em" }}>{[true, false, false].map((a, i) => <div key={i} className={cx("rounded-full", a ? "bg-indigo-600" : "bg-slate-300")} style={{ width: a ? "1.2em" : "0.5em", height: "0.5em" }} />)}</div>
      </Shell>
    );
  },
  "usage-based-pricing": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("w-[15em] rounded-[0.8em]", t.card)} style={{ padding: "1.1em" }}>
          <Stack gap="0.7em">
            <div className="flex items-center justify-between"><Ln w="5em" h="0.5em" c={t.lineHi} /><div className="flex items-end" style={{ gap: "0.15em" }}><H size="1.5em">$120</H><span className={t.sub} style={{ fontSize: "0.5em", marginBottom: "0.2em" }}>/mo</span></div></div>
            <Stack gap="0.35em"><Ln w="7em" h="0.4em" c={t.line} /><div className="relative rounded-full bg-slate-200" style={{ height: "0.5em" }}><div className="absolute left-0 top-0 h-full rounded-full bg-indigo-600" style={{ width: "60%" }} /><div className="absolute top-1/2 -translate-y-1/2 rounded-full bg-white ring-2 ring-indigo-600" style={{ left: "56%", width: "1.1em", height: "1.1em" }} /></div><div className="flex justify-between"><Ln w="2em" h="0.3em" c={t.line} /><Ln w="2em" h="0.3em" c={t.line} /></div></Stack>
            <div className="rounded-[0.5em] bg-indigo-600 text-center font-semibold text-white" style={{ fontSize: "0.6em", padding: "0.6em" }}>Start now</div>
          </Stack>
        </div>
      </Shell>
    );
  },
  "press-bar": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.9em" className="items-center">
          <span className="font-semibold uppercase tracking-[0.15em] text-slate-400" style={{ fontSize: "0.5em" }}>As seen in</span>
          <div className="flex flex-wrap items-center justify-center" style={{ gap: "1.2em 1.8em" }}>{["Forbes", "WIRED", "TechCrunch", "The Verge", "Vogue"].map((s, i) => <span key={i} className="font-serif font-bold text-slate-400" style={{ fontSize: "0.85em" }}>{s}</span>)}</div>
        </Stack>
      </Shell>
    );
  },
  "video-testimonial": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.2em" }}>
          <div className="relative overflow-hidden rounded-[0.7em]" style={{ height: "7em" }}><Img className="absolute inset-0 rounded-none" from="from-indigo-500" to="to-fuchsia-600" /><div className="absolute inset-0 bg-black/30" /><div className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/20 ring-1 ring-white/40 backdrop-blur" style={{ width: "2.4em", height: "2.4em" }}><div style={{ marginLeft: "0.2em", borderLeft: "0.7em solid white", borderTop: "0.42em solid transparent", borderBottom: "0.42em solid transparent" }} /></div></div>
          <Stack gap="0.5em"><div className="flex" style={{ gap: "0.1em" }}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</div><H size="1.1em" className="text-white">“Best decision we made all year.”</H><div className="flex items-center" style={{ gap: "0.45em", marginTop: "0.2em" }}><Av s="1.7em" c="bg-white/15" /><Stack gap="0.25em"><Ln w="4em" c="bg-white/30" /><Ln w="3em" h="0.4em" c="bg-white/15" /></Stack></div></Stack>
        </div>
      </Shell>
    );
  },
  "app-download-cta": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr auto", gap: "1.4em" }}>
          <Stack gap="0.6em"><H size="1.5em">Take it everywhere</H><Ln w="12em" c={t.line} /><div className="flex" style={{ gap: "0.5em", marginTop: "0.2em" }}>{[0, 1].map((i) => <div key={i} className="flex items-center rounded-[0.5em] bg-slate-900 text-white" style={{ gap: "0.4em", padding: "0.5em 0.8em" }}><div className="rounded-[0.25em] bg-white/80" style={{ width: "1.3em", height: "1.3em" }} /><Stack gap="0.2em"><Ln w="2em" h="0.3em" c="bg-white/40" /><Ln w="3em" h="0.4em" c="bg-white/70" /></Stack></div>)}</div></Stack>
          <div className="rounded-[1em] bg-slate-100 ring-1 ring-slate-200" style={{ width: "5em", height: "8.5em", padding: "0.4em" }}><div className="h-full w-full rounded-[0.7em] bg-gradient-to-b from-indigo-400 to-violet-500" /></div>
        </div>
      </Shell>
    );
  },
  "demo-request-cta": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.4em" }}>
          <Stack gap="0.6em"><Eyebrow>Talk to sales</Eyebrow><H size="1.5em" className="text-white">See it in action</H><Ln w="12em" c={t.line} /><Bullets t={t} n={2} /></Stack>
          <div className="rounded-[0.7em] bg-white/[0.04] ring-1 ring-white/10" style={{ padding: "0.9em" }}><Stack gap="0.55em"><div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: "0.4em" }}>{[0, 1].map((i) => <div key={i} className="rounded-[0.5em] ring-1 ring-white/10" style={{ padding: "0.55em" }}><Ln w="3em" c="bg-white/15" /></div>)}</div><div className="rounded-[0.5em] ring-1 ring-white/10" style={{ padding: "0.55em" }}><Ln w="6em" c="bg-white/15" /></div><div className="rounded-[0.5em] bg-indigo-500 text-center font-semibold text-white" style={{ fontSize: "0.6em", padding: "0.6em" }}>Book a demo</div></Stack></div>
        </div>
      </Shell>
    );
  },
  "metrics-section": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>By the numbers</Eyebrow><H>Results that compound</H></Stack>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.8em", marginTop: "1em" }}>{[["$2.4M", "Saved"], ["38%", "Faster"], ["12k", "Teams"]].map(([a, b], i) => (<div key={i} className={cx("rounded-[0.6em]", t.card)} style={{ padding: "0.9em" }}><div className="flex items-end" style={{ gap: "0.2em", height: "2em" }}>{[0.5, 0.75, 0.4, 0.9, 0.65].map((h, j) => <div key={j} className="flex-1 rounded-[0.15em] bg-indigo-500/30" style={{ height: `${h * 100}%` }} />)}</div><H size="1.4em" className="mt-[0.5em]">{a}</H><Ln w="3.4em" h="0.4em" c={t.line} /></div>))}</div>
      </Shell>
    );
  },
  "integrations-grid": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>Integrations</Eyebrow><H>Works with your stack</H></Stack>
        <div className="grid" style={{ gridTemplateColumns: "repeat(5,1fr)", gap: "0.7em", marginTop: "1em" }}>{Array.from({ length: 10 }).map((_, i) => (<div key={i} className={cx("flex items-center justify-center rounded-[0.6em]", t.card)} style={{ height: "3em" }}><div className="rounded-[0.4em] bg-gradient-to-br from-indigo-300 to-violet-400" style={{ width: "1.8em", height: "1.8em" }} /></div>))}</div>
      </Shell>
    );
  },
  "search-header": () => {
    const t = LIGHT;
    return (
      <Shell t={t} pad="0">
        <div className="flex items-center gap-[0.8em] border-b border-slate-200 px-[1.2em]" style={{ height: "2.8em" }}>
          <div className="flex items-center" style={{ gap: "0.45em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.2em", height: "1.2em" }} /><Ln w="3em" c={t.lineHi} /></div>
          <div className={cx("flex flex-1 items-center rounded-full ring-1", t.ring)} style={{ padding: "0.45em 0.8em", gap: "0.5em", maxWidth: "16em" }}><div className="rounded-full bg-slate-300" style={{ width: "0.85em", height: "0.85em" }} /><Ln w="8em" c={t.line} /></div>
          <div className="ml-auto flex items-center" style={{ gap: "0.6em" }}><div className="rounded-full bg-slate-200" style={{ width: "1.6em", height: "1.6em" }} /><Av s="1.8em" c="bg-gradient-to-br from-indigo-300 to-fuchsia-300" /></div>
        </div>
        <div className="flex-1" style={{ padding: "1.2em" }}><div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "0.7em" }}>{[0, 1, 2].map((i) => <div key={i} className={cx("rounded-[0.5em]", t.soft)} style={{ height: "3.4em" }} />)}</div></div>
      </Shell>
    );
  },
  "social-footer": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <Stack gap="0.9em" className="items-center">
          <div className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.4em", height: "1.4em" }} /><Ln w="3.4em" c="bg-white/30" /></div>
          <div className="flex" style={{ gap: "0.7em" }}>{Array.from({ length: 5 }).map((_, i) => <div key={i} className="grid place-items-center rounded-full bg-white/10 ring-1 ring-white/15" style={{ width: "2.2em", height: "2.2em" }}><div className="rounded-[0.2em] bg-white/60" style={{ width: "0.9em", height: "0.9em" }} /></div>)}</div>
          <div className="flex" style={{ gap: "0.9em" }}>{[0, 1, 2, 3].map((i) => <Ln key={i} w="3em" h="0.35em" c={t.line} />)}</div>
          <Ln w="9em" h="0.3em" c={t.line} />
        </Stack>
      </Shell>
    );
  },

  /* ---------------- Added blocks (batch 2) ---------------- */
  "minimal-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.8em" className="items-center">
          <H size="2.4em" className="max-w-[11em]">Design, distilled.</H>
          <Ln w="15em" c={t.line} />
          <div style={{ marginTop: "0.3em" }}><Btn t={t}>Get started</Btn></div>
        </Stack>
      </Shell>
    );
  },
  "product-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.6em" className="items-center">
          <Eyebrow>Introducing v3</Eyebrow>
          <H size="2em" className="max-w-[12em]">The canvas for your ideas</H>
          <Ln w="15em" c={t.line} />
          <div style={{ marginTop: "0.3em" }}><Btn t={t}>Try free</Btn></div>
        </Stack>
        <div className="relative mt-[1em] w-full" style={{ maxWidth: "24em" }}>
          <Win t={t}><div className="grid" style={{ gridTemplateColumns: "1fr 2fr", gap: "0.5em" }}><Stack gap="0.4em">{[0, 1, 2].map((i) => <Ln key={i} w="100%" h="0.6em" c={t.soft} />)}</Stack><div className={cx("rounded-[0.4em]", t.soft)} style={{ height: "3.4em" }} /></div></Win>
          <div className="absolute -left-[1.2em] -top-[1em] rotate-[-6deg] rounded-[0.5em] bg-indigo-600 text-white shadow-lg" style={{ padding: "0.5em 0.7em", fontSize: "0.55em" }}>+12% MRR</div>
          <div className="absolute -bottom-[0.8em] -right-[1em] rotate-[5deg] rounded-[0.5em] bg-white shadow-lg ring-1 ring-slate-200" style={{ padding: "0.45em 0.6em" }}><div className="flex items-center" style={{ gap: "0.3em" }}><Av s="1.2em" c="bg-emerald-400" /><Ln w="2.4em" h="0.35em" c={t.line} /></div></div>
        </div>
      </Shell>
    );
  },
  "how-it-works": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>How it works</Eyebrow><H>Three steps to launch</H></Stack>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "1em", marginTop: "1.1em" }}>
          {["Connect", "Configure", "Launch"].map((s, i) => (
            <Stack key={i} gap="0.5em" className="items-center text-center">
              <div className="grid place-items-center rounded-full bg-indigo-600 font-bold text-white" style={{ width: "2.4em", height: "2.4em", fontSize: "0.8em" }}>{i + 1}</div>
              <Ln w="4em" h="0.5em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Ln w="70%" c={t.line} />
            </Stack>
          ))}
        </div>
      </Shell>
    );
  },
  "feature-split-list": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1.1fr", gap: "1.4em" }}>
          <Stack gap="0.5em">
            {[0, 1, 2].map((i) => (
              <div key={i} className={cx("rounded-[0.5em]", i === 0 ? "bg-indigo-50 ring-1 ring-indigo-200" : "")} style={{ padding: "0.6em" }}>
                <div className="flex items-center" style={{ gap: "0.5em" }}><Ic c={i === 0 ? "bg-indigo-600" : "bg-slate-300"} /><Stack gap="0.3em" className="flex-1"><Ln w="5em" h="0.45em" c={t.lineHi} />{i === 0 && <Ln w="9em" c={t.line} />}</Stack></div>
              </div>
            ))}
          </Stack>
          <Win t={t}><div className={cx("rounded-[0.4em]", t.soft)} style={{ height: "5em" }} /></Win>
        </div>
      </Shell>
    );
  },
  "donation-tiers": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.7em" className="items-center w-full">
          <H>Support the project</H>
          <div className="flex w-full items-stretch justify-center" style={{ gap: "0.7em", maxWidth: "22em" }}>
            {[["$5", "☕"], ["$25", "❤️"], ["$100", "★"]].map(([a, e], i) => (
              <div key={i} className={cx("flex flex-1 flex-col items-center rounded-[0.6em]", i === 1 ? "bg-indigo-600 text-white" : t.card)} style={{ padding: "0.9em", gap: "0.4em" }}>
                <span style={{ fontSize: "1.2em" }}>{e}</span><H size="1.2em" className={i === 1 ? "text-white" : ""}>{a}</H><Ln w="3em" h="0.35em" c={i === 1 ? "bg-white/30" : t.line} />
              </div>
            ))}
          </div>
        </Stack>
      </Shell>
    );
  },
  "trust-badges": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.9em" className="items-center">
          <Ln w="11em" h="0.45em" c={t.line} />
          <div className="flex flex-wrap items-center justify-center" style={{ gap: "0.8em" }}>
            {["SOC 2", "GDPR", "ISO 27001", "HIPAA"].map((s, i) => (
              <div key={i} className={cx("flex items-center rounded-full ring-1", t.ring)} style={{ gap: "0.4em", padding: "0.5em 0.9em" }}>
                <div className="grid place-items-center rounded-full bg-emerald-500/15 text-emerald-600" style={{ width: "1.3em", height: "1.3em", fontSize: "0.7em" }}>✓</div>
                <span className="font-semibold text-slate-500" style={{ fontSize: "0.6em" }}>{s}</span>
              </div>
            ))}
          </div>
        </Stack>
      </Shell>
    );
  },
  "customer-logos-grid": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.3em" className="items-center text-center"><Eyebrow>Trusted by teams</Eyebrow><H>Powering 4,000+ companies</H></Stack>
        <div className="mt-[1em] grid overflow-hidden rounded-[0.6em] ring-1 ring-slate-200" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="grid place-items-center border-b border-r border-slate-200" style={{ height: "3.2em" }}><div className="rounded-[0.3em] bg-slate-300 opacity-70" style={{ width: "3.6em", height: "1.1em" }} /></div>
          ))}
        </div>
      </Shell>
    );
  },
  "sticky-cta-bar": () => {
    const t = LIGHT;
    return (
      <Shell t={t} pad="0">
        <div className="flex-1" style={{ padding: "1.2em" }}><Stack gap="0.5em"><Ln w="9em" h="0.7em" c={t.lineHi} /><Ln w="14em" c={t.line} /><Ln w="11em" c={t.line} /></Stack></div>
        <div className="flex items-center justify-between border-t border-slate-200 bg-white/95 px-[1.2em] backdrop-blur" style={{ height: "3em", boxShadow: "0 -0.6em 1.5em -0.8em rgba(0,0,0,.2)" }}>
          <Stack gap="0.3em"><Ln w="6em" h="0.45em" c={t.lineHi} /><Ln w="4em" h="0.35em" c={t.line} /></Stack>
          <Btn t={t}>Start free trial</Btn>
        </div>
      </Shell>
    );
  },
  "testimonial-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="w-[15em]"><QuoteCard t={t} rows={3} /></div>
      </Shell>
    );
  },
  "event-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("flex w-[14em] items-stretch overflow-hidden rounded-[0.7em]", t.card)}>
          <div className="flex flex-col items-center justify-center bg-indigo-600 text-white" style={{ padding: "0.8em 0.9em" }}>
            <span className="font-bold uppercase" style={{ fontSize: "0.55em" }}>Jun</span><H size="1.6em" className="text-white">14</H>
          </div>
          <div className="flex flex-1 flex-col justify-center">
            <div style={{ padding: "0.8em" }}>
              <Ln w="7em" h="0.55em" c={t.lineHi} />
              <div style={{ marginTop: "0.4em" }}><div className="flex items-center" style={{ gap: "0.35em" }}><div className="rounded-full bg-slate-300" style={{ width: "0.8em", height: "0.8em" }} /><Ln w="5em" h="0.4em" c={t.line} /></div></div>
              <div className="rounded-[0.45em] bg-indigo-600 text-center font-semibold text-white" style={{ fontSize: "0.55em", padding: "0.45em", marginTop: "0.5em" }}>RSVP</div>
            </div>
          </div>
        </div>
      </Shell>
    );
  },
  "notification-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("flex w-[14em] items-start rounded-[0.6em]", t.card)} style={{ gap: "0.6em", padding: "0.8em", boxShadow: "0 1em 2.5em -1em rgba(0,0,0,.25)" }}>
          <div className="grid shrink-0 place-items-center rounded-full bg-emerald-500/15 text-emerald-600" style={{ width: "2em", height: "2em", fontSize: "0.85em" }}>✓</div>
          <Stack gap="0.35em" className="flex-1"><Ln w="6em" h="0.5em" c={t.lineHi} /><Ln w="100%" c={t.line} /><Ln w="70%" c={t.line} /></Stack>
          <span className={t.sub} style={{ fontSize: "0.7em" }}>✕</span>
        </div>
      </Shell>
    );
  },
  "team-spotlight": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "0.8fr 1.2fr", gap: "1.4em" }}>
          <Av s="8em" c="bg-gradient-to-br from-indigo-300 to-fuchsia-300" />
          <Stack gap="0.5em">
            <Eyebrow>Founder &amp; CEO</Eyebrow>
            <H size="1.5em">Building for makers</H>
            <Stack gap="0.3em"><Ln w="100%" c={t.line} /><Ln w="95%" c={t.line} /><Ln w="70%" c={t.line} /></Stack>
            <div className="flex" style={{ gap: "0.4em", marginTop: "0.3em" }}>{[0, 1, 2].map((i) => <div key={i} className="rounded-full bg-slate-200" style={{ width: "1.6em", height: "1.6em" }} />)}</div>
          </Stack>
        </div>
      </Shell>
    );
  },
  "logos-marquee": () => {
    const t = LIGHT;
    const row = Array.from({ length: 6 });
    return (
      <Shell t={t} center pad="0">
        <span className="font-semibold uppercase tracking-[0.15em] text-slate-400" style={{ fontSize: "0.5em", marginBottom: "1em" }}>Trusted across the industry</span>
        <div className="relative w-full overflow-hidden" style={{ maskImage: "linear-gradient(to right,transparent,#000 12%,#000 88%,transparent)" }}>
          <div className="flex w-max" style={{ gap: "2.5em", animation: "marquee 12s linear infinite" }}>
            {[...row, ...row].map((_, i) => <div key={i} className="rounded-[0.3em] bg-slate-300 opacity-70" style={{ width: "4.4em", height: "1.4em", flex: "0 0 auto" }} />)}
          </div>
        </div>
      </Shell>
    );
  },
  "bottom-tab-bar": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center pad="0">
        <div className="relative w-[8.5em] overflow-hidden rounded-[1em] ring-1 ring-slate-300" style={{ height: "13em" }}>
          <div className="absolute inset-0 bg-slate-50" style={{ padding: "0.8em" }}><Stack gap="0.5em">{[0, 1, 2].map((i) => <div key={i} className={cx("rounded-[0.5em]", t.card)} style={{ height: "2.4em" }} />)}</Stack></div>
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-around border-t border-slate-200 bg-white" style={{ height: "2.6em" }}>
            {[true, false, false, false].map((a, i) => (
              <Stack key={i} gap="0.2em" className="items-center">
                <div className={cx("rounded-[0.3em]", a ? "bg-indigo-600" : "bg-slate-300")} style={{ width: "1.1em", height: "1.1em" }} />
                <div className={cx("rounded-full", a ? "bg-indigo-600" : "bg-slate-200")} style={{ width: "1.4em", height: "0.25em" }} />
              </Stack>
            ))}
          </div>
        </div>
      </Shell>
    );
  },

  /* ---------------- Added blocks (depth · round 2) ---------------- */
  "stats-hero": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <Stack gap="0.6em" className="items-center">
          <Eyebrow>Trusted by teams</Eyebrow>
          <H size="2em" className="max-w-[13em]">Numbers that speak for themselves</H>
          <Ln w="16em" c={t.line} />
          <div className="flex" style={{ gap: "0.5em", margin: "0.2em 0 0.4em" }}><Btn t={t}>Start free</Btn><Btn t={t} solid={false}>Talk to sales</Btn></div>
        </Stack>
        <div className="grid w-full text-center" style={{ gridTemplateColumns: "1fr 1fr 1fr", gap: "1em", marginTop: "1em" }}>
          {[["20k+", "Teams"], ["120M", "Requests / day"], ["4.9★", "G2 rating"]].map(([a, b], i) => (
            <Stack key={i} gap="0.25em" className="items-center"><H size="1.5em" className="text-indigo-600">{a}</H><span className={t.sub} style={{ fontSize: "0.52em" }}>{b}</span></Stack>
          ))}
        </div>
      </Shell>
    );
  },
  "feature-accordion": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-center" style={{ gridTemplateColumns: "1fr 1fr", gap: "1.4em" }}>
          <Stack gap="0.5em">
            <Eyebrow>How it works</Eyebrow>
            <Stack gap="0.5em" className="mt-[0.2em]"><FaqRow t={t} open /><FaqRow t={t} /><FaqRow t={t} /></Stack>
          </Stack>
          <Img className="h-[9em] w-full" />
        </div>
      </Shell>
    );
  },
  "free-vs-pro": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <Stack gap="0.2em" className="items-center text-center"><Eyebrow>Pricing</Eyebrow><H>Start free, upgrade when ready</H></Stack>
        <div className="flex items-stretch" style={{ gap: "1em", marginTop: "1.1em" }}>
          <div className={cx("flex flex-1 flex-col rounded-[0.7em]", t.card)} style={{ padding: "1em", gap: "0.55em" }}>
            <Ln w="2.6em" h="0.55em" c={t.line} /><div className="flex items-end" style={{ gap: "0.2em" }}><H size="1.5em">$0</H><span className={t.sub} style={{ fontSize: "0.55em", marginBottom: "0.2em" }}>/mo</span></div><Bullets t={t} n={3} /><div className="mt-auto"><Btn t={t} solid={false}>Get started</Btn></div>
          </div>
          <div className="flex flex-1 flex-col rounded-[0.7em] bg-indigo-600 text-white" style={{ padding: "1em", gap: "0.55em", boxShadow: "0 1.2em 2.5em -1em rgba(79,70,229,.5)" }}>
            <Ln w="2.6em" h="0.55em" c="bg-white/40" /><div className="flex items-end" style={{ gap: "0.2em" }}><H size="1.5em" className="text-white">$24</H><span className="text-white/70" style={{ fontSize: "0.55em", marginBottom: "0.2em" }}>/mo</span></div>
            <Stack gap="0.4em">{[5, 6, 7].map((w, i) => <div key={i} className="flex items-center" style={{ gap: "0.45em" }}><div className="grid place-items-center rounded-full bg-white/20" style={{ width: "1.1em", height: "1.1em", fontSize: "0.7em" }}>✓</div><Ln w={`${w}em`} c="bg-white/30" /></div>)}</Stack>
            <div className="mt-auto"><span className="inline-flex rounded-[0.55em] bg-white font-bold text-indigo-600" style={{ fontSize: "0.62em", padding: "0.55em 1em" }}>Upgrade to Pro</span></div>
          </div>
        </div>
      </Shell>
    );
  },
  "review-carousel": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="flex items-center" style={{ gap: "0.8em" }}>
          <div className={cx("grid place-items-center rounded-full ring-1", t.ring)} style={{ width: "2em", height: "2em" }}><span className={t.sub} style={{ fontSize: "0.9em" }}>‹</span></div>
          <div className="w-[18em]"><QuoteCard t={t} rows={3} /></div>
          <div className="grid place-items-center rounded-full bg-indigo-600 text-white" style={{ width: "2em", height: "2em" }}><span style={{ fontSize: "0.9em" }}>›</span></div>
        </div>
        <div className="flex items-center" style={{ gap: "0.4em", marginTop: "0.9em" }}>{[true, false, false, false].map((a, i) => <div key={i} className={cx("rounded-full", a ? "bg-indigo-600" : t.line)} style={{ width: a ? "1.1em" : "0.5em", height: "0.5em" }} />)}</div>
      </Shell>
    );
  },
  "split-cta": () => (
    <div className="absolute inset-0 flex items-center overflow-hidden bg-gradient-to-br from-slate-900 to-indigo-950 text-white" style={{ padding: "1.7em" }}>
      <div className="grid w-full items-center" style={{ gridTemplateColumns: "1.3fr 1fr", gap: "1.4em" }}>
        <Stack gap="0.55em">
          <H size="1.7em" className="max-w-[11em] text-white">Bring your team on board today</H>
          <Ln w="13em" c="bg-white/25" />
        </Stack>
        <Stack gap="0.5em" className="items-stretch">
          <div className="flex items-center rounded-[0.55em] bg-white/10 ring-1 ring-white/20" style={{ padding: "0.6em 0.8em" }}><Ln w="7em" c="bg-white/30" /></div>
          <span className="rounded-[0.55em] bg-indigo-500 text-center font-bold text-white" style={{ fontSize: "0.65em", padding: "0.7em 1em" }}>Request access</span>
        </Stack>
      </div>
    </div>
  ),
  "horizontal-card": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className={cx("flex w-[18em] overflow-hidden rounded-[0.7em]", t.card)}>
          <Img className="h-auto w-[6em] shrink-0 rounded-none" from="from-sky-300" to="to-indigo-400" />
          <Stack gap="0.4em" className="flex-1 p-[0.9em]">
            <span className="font-semibold uppercase tracking-wider text-indigo-500" style={{ fontSize: "0.5em" }}>Guide</span>
            <Ln w="100%" h="0.6em" c={t.lineHi} /><Ln w="65%" h="0.6em" c={t.lineHi} />
            <Stack gap="0.3em" className="mt-[0.2em]"><Ln w="100%" c={t.line} /><Ln w="80%" c={t.line} /></Stack>
            <div className="mt-auto flex items-center" style={{ gap: "0.4em" }}><Av s="1.3em" c={t.soft} /><Ln w="3.6em" h="0.4em" c={t.line} /></div>
          </Stack>
        </div>
      </Shell>
    );
  },
  "spotlight-hover-card": () => {
    const t = DARK;
    return (
      <Shell t={t} center>
        <div className="relative w-[12em] overflow-hidden rounded-[0.8em] bg-white/[0.04] ring-1 ring-white/10" style={{ padding: "1.1em" }}>
          <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(8em 8em at var(--x,30%) var(--y,30%), rgba(99,102,241,.45), transparent 60%)", animation: "sec-spot 5s ease-in-out infinite" }} />
          <div className="relative">
            <div className="rounded-[0.4em] bg-indigo-500/30" style={{ width: "2.2em", height: "2.2em" }} />
            <div style={{ marginTop: "0.6em" }}><Ln w="6em" h="0.6em" c="bg-white/45" /></div>
            <Stack gap="0.35em" className="mt-[0.4em]"><Ln w="100%" c={t.line} /><Ln w="85%" c={t.line} /><Ln w="60%" c={t.line} /></Stack>
          </div>
        </div>
      </Shell>
    );
  },
  "centered-logo-header": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-start">
        <div className={cx("flex items-center justify-between rounded-[0.6em] px-[1em] ring-1", t.card)} style={{ height: "2.6em" }}>
          <div className="flex items-center" style={{ gap: "0.7em" }}>{[3, 3].map((w, i) => <Ln key={i} w={`${w}em`} h="0.4em" c={t.line} />)}</div>
          <div className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.3em", height: "1.3em" }} /><Ln w="3em" c={t.lineHi} /></div>
          <div className="flex items-center" style={{ gap: "0.7em" }}><Ln w="3em" h="0.4em" c={t.line} /><Btn t={t}>Sign up</Btn></div>
        </div>
        <div className="mt-[1.2em] grid flex-1 place-items-center"><Stack gap="0.5em" className="items-center"><H size="1.6em" className="max-w-[12em] text-center">A header that centers the brand</H><Ln w="14em" c={t.line} /></Stack></div>
      </Shell>
    );
  },
  "cta-footer": () => {
    const t = DARK;
    return (
      <Shell t={t} className="justify-center" pad="0">
        <div className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white" style={{ padding: "1.6em 1.7em" }}>
          <div className="flex items-center justify-between">
            <Stack gap="0.4em"><H size="1.5em" className="text-white">Start building today</H><Ln w="11em" c="bg-white/30" /></Stack>
            <span className="shrink-0 rounded-[0.6em] bg-white font-bold text-indigo-600" style={{ fontSize: "0.65em", padding: "0.65em 1.1em" }}>Get started</span>
          </div>
        </div>
        <div style={{ padding: "1.3em 1.7em" }}>
          <div className="grid" style={{ gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "1em" }}>
            <Stack gap="0.5em"><div className="flex items-center" style={{ gap: "0.5em" }}><div className="rounded-[0.3em] bg-indigo-500" style={{ width: "1.3em", height: "1.3em" }} /><Ln w="3.2em" c="bg-white/30" /></div><Ln w="8em" c={t.line} /></Stack>
            <FooterCols t={t} n={3} />
          </div>
        </div>
      </Shell>
    );
  },
  "quote-section": () => {
    const t = LIGHT;
    return (
      <Shell t={t} center>
        <div className="text-indigo-500" style={{ fontSize: "3em", lineHeight: 0.6, marginBottom: "0.1em" }}>&ldquo;</div>
        <H size="1.5em" className="max-w-[18em]">Great design is invisible — it just makes the right thing feel effortless.</H>
        <div className="flex items-center" style={{ gap: "0.5em", marginTop: "0.9em" }}><Av s="1.9em" c={t.soft} /><Stack gap="0.25em" className="text-left"><Ln w="5em" c={t.lineHi} /><Ln w="3.6em" h="0.4em" c={t.line} /></Stack></div>
      </Shell>
    );
  },
  "faq-with-cta": () => {
    const t = LIGHT;
    return (
      <Shell t={t} className="justify-center">
        <div className="grid items-start" style={{ gridTemplateColumns: "1.5fr 1fr", gap: "1.2em" }}>
          <Stack gap="0.5em"><H size="1.4em">Frequently asked</H><Stack gap="0.5em" className="mt-[0.2em]"><FaqRow t={t} open /><FaqRow t={t} /><FaqRow t={t} /></Stack></Stack>
          <div className={cx("flex flex-col rounded-[0.7em]", t.card)} style={{ padding: "1em", gap: "0.5em" }}>
            <Ic />
            <Ln w="6em" h="0.6em" c={t.lineHi} />
            <Stack gap="0.3em"><Ln w="100%" c={t.line} /><Ln w="80%" c={t.line} /></Stack>
            <div style={{ marginTop: "0.3em" }}><Btn t={t}>Contact us</Btn></div>
          </div>
        </div>
      </Shell>
    );
  },
  "stacking-cards-scroll": () => {
    const t = LIGHT;
    const tones = ["from-indigo-500 to-violet-600", "from-sky-500 to-indigo-600", "from-fuchsia-500 to-purple-600"];
    return (
      <Shell t={t} center>
        <div className="relative" style={{ width: "13em", height: "9em" }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cx("absolute left-1/2 w-[12em] rounded-[0.8em] bg-gradient-to-br text-white", tones[i])}
              style={{ top: `${i * 1.4}em`, height: "5.4em", padding: "0.9em", transform: `translateX(-50%) scale(${1 - i * 0.05})`, zIndex: i, boxShadow: "0 1.2em 2.4em -1em rgba(0,0,0,.45)", animation: "sec-grow 4s ease-in-out infinite", animationDelay: `${i * 0.3}s`, transformOrigin: "top" }}
            >
              <Ln w="3em" h="0.45em" c="bg-white/40" />
              <div style={{ marginTop: "0.45em" }}><Ln w="7em" h="0.6em" c="bg-white/60" /></div>
              <Stack gap="0.3em" className="mt-[0.4em]"><Ln w="100%" c="bg-white/25" /><Ln w="70%" c="bg-white/25" /></Stack>
            </div>
          ))}
        </div>
      </Shell>
    );
  },
};

const SECTION_SLUGS = Object.keys(SECTION_SPECS);

/** Renders a section spec, scaled to the container via a cqw font-size. The
 *  18px cap only bites in wide containers (the live preview); small thumbnails
 *  stay below it, so one render serves both. */
function SectionScene({ slug }: { slug: string }) {
  const render = SECTION_SPECS[slug];
  if (!render) return null;
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ containerType: "inline-size" }}>
      <div className="absolute inset-0" style={{ fontSize: "clamp(6px, 2.6cqw, 18px)" }}>{render()}</div>
    </div>
  );
}

export const sectionThumbs: Record<string, React.ComponentType> = Object.fromEntries(
  SECTION_SLUGS.map((slug) => [slug, () => <SectionScene slug={slug} />])
);

/** Live preview: the section framed in a realistic browser window on a dot-grid
 *  backdrop, so it reads as a real page rather than a cramped thumbnail. */
function PreviewFrame({ slug }: { slug: string }) {
  return (
    <div
      className="flex min-h-dvh w-full items-center justify-center bg-slate-100 p-4 sm:p-10 dark:bg-slate-950"
      style={{ backgroundImage: "radial-gradient(circle, rgba(127,127,127,0.18) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
    >
      <div className="w-full max-w-6xl overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/10 dark:ring-white/10">
        <div className="flex items-center gap-2 border-b border-black/10 bg-slate-50 px-4 py-2.5 dark:border-white/10 dark:bg-slate-900">
          <span className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </span>
          <span className="mx-auto inline-flex max-w-[60%] items-center gap-1.5 truncate rounded-md bg-white px-3 py-1 text-[11px] text-slate-400 ring-1 ring-black/5 dark:bg-slate-800 dark:text-slate-500 dark:ring-white/10">
            vitrine.app/{slug}
          </span>
          <span className="h-3 w-3" />
        </div>
        <div className="relative aspect-[16/10] w-full bg-white">
          <SectionScene slug={slug} />
        </div>
      </div>
    </div>
  );
}

export const sectionPreviews: Record<string, React.ComponentType> = Object.fromEntries(
  SECTION_SLUGS.map((slug) => [slug, () => <PreviewFrame slug={slug} />])
);

export { SECTION_SLUGS };
