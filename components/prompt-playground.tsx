"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Plus, X, Sparkles, RotateCcw, Search } from "lucide-react";
import type { VocabTerm, Recipe } from "@/lib/schema";

/** Trimmed design shape the playground needs (passed from the server page). */
export type Ingredient = {
  slug: string;
  title: string;
  pillar: string;
  summary: string;
  tags: string[];
};

const PILLAR_LABEL: Record<string, string> = {
  "design-styles": "Style",
  "layout-structure": "Layout",
  components: "Component",
  "sections-blocks": "Section",
  "motion-animation": "Motion",
  "visual-effects": "Effect",
  "3d-webgl": "3D",
  typography: "Type",
  "color-theming": "Color",
  "cursor-interaction": "Cursor",
  "page-templates": "Template",
  "frontend-architecture": "Architecture",
};

// pillar -> prompt slot
const SLOT_OF: Record<string, string> = {
  "sections-blocks": "structure",
  components: "structure",
  "layout-structure": "structure",
  "page-templates": "structure",
  "design-styles": "style",
  typography: "style",
  "color-theming": "style",
  "motion-animation": "motion",
  "cursor-interaction": "motion",
  "visual-effects": "effects",
  "3d-webgl": "effects",
  "frontend-architecture": "constraints",
};
const SLOTS: { id: string; label: string }[] = [
  { id: "structure", label: "Component & layout" },
  { id: "style", label: "Visual style" },
  { id: "motion", label: "Motion & interaction" },
  { id: "effects", label: "Background & effects" },
  { id: "constraints", label: "Architecture" },
];

const SURFACES = [
  "Hero section",
  "Feature section",
  "Pricing section",
  "Card / card grid",
  "Navbar / header",
  "Footer",
  "CTA section",
  "Background",
  "Button",
  "Form",
  "Full landing page",
  "Dashboard",
];

type Modifier = { id: string; label: string; line: string; slot: "tech" | "constraints" };
const MODIFIERS: Modifier[] = [
  { id: "react-tailwind", label: "React + Tailwind", line: "Stack: React and Tailwind CSS (utility classes, no separate CSS file).", slot: "tech" },
  { id: "framer-motion", label: "framer-motion", line: "Use framer-motion for animation (variants, AnimatePresence, and useScroll where relevant).", slot: "tech" },
  { id: "typescript", label: "TypeScript", line: "TypeScript with a typed Props interface and sensible defaults.", slot: "tech" },
  { id: "single-file", label: "Single self-contained file", line: "Deliver one self-contained component file with realistic placeholder content and no external assets.", slot: "tech" },
  { id: "responsive", label: "Responsive", line: "Fully responsive; lay out for mobile first and stack gracefully from 320px up.", slot: "constraints" },
  { id: "accessible", label: "Accessible", line: "Accessible: semantic landmarks, one h1, keyboard operable, ARIA where needed, visible focus rings, and 4.5:1 text contrast.", slot: "constraints" },
  { id: "reduced-motion", label: "Reduced-motion", line: "Wrap all animation behind a prefers-reduced-motion guard with a static fallback.", slot: "constraints" },
  { id: "dark-mode", label: "Dark mode", line: "Support class-based dark mode with proper token overrides.", slot: "constraints" },
  { id: "production", label: "Production-ready", line: "Production-ready: handle loading, empty, error and long-content states.", slot: "constraints" },
];

type Tool = { id: string; label: string; role: string; format: string };
const TOOLS: Tool[] = [
  { id: "claude-code", label: "Claude Code", role: "You are an expert front-end engineer working in my existing repository.", format: "Create or edit the files directly, matching the project's conventions; keep the diff minimal and idiomatic." },
  { id: "claude", label: "Claude", role: "You are an expert front-end engineer and UI designer.", format: "Return the complete component plus a one-line note on the key decisions." },
  { id: "chatgpt", label: "ChatGPT", role: "Act as a senior front-end engineer and UI designer.", format: "Return the full component in a single code block." },
  { id: "v0", label: "v0", role: "", format: "Generate a polished, production-quality React + Tailwind component." },
  { id: "cursor", label: "Cursor", role: "You are pair-programming with me in Cursor on a React + Tailwind project.", format: "Propose the component as a new file; keep it self-contained." },
  { id: "gemini", label: "Gemini", role: "You are an expert front-end engineer.", format: "Return the complete, runnable component." },
  { id: "generic", label: "Generic", role: "", format: "Return one complete, copy-paste-ready component." },
];

const PILLARS_ORDER = Object.keys(PILLAR_LABEL);

function cx(...a: (string | false | undefined)[]) {
  return a.filter(Boolean).join(" ");
}

export function PromptPlayground({
  designs,
  vocab,
  recipes,
}: {
  designs: Ingredient[];
  vocab: VocabTerm[];
  recipes: Recipe[];
}) {
  const [surface, setSurface] = useState<string>("Hero section");
  const [picked, setPicked] = useState<string[]>([]);
  const [terms, setTerms] = useState<string[]>([]);
  const [mods, setMods] = useState<string[]>(["react-tailwind", "responsive", "accessible", "reduced-motion"]);
  const [tool, setTool] = useState<string>("claude-code");
  const [free, setFree] = useState("");
  const [edited, setEdited] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [query, setQuery] = useState("");
  const [pillarFilter, setPillarFilter] = useState<string>("all");

  const bySlug = useMemo(() => new Map(designs.map((d) => [d.slug, d])), [designs]);
  const termBySlug = useMemo(() => new Map(vocab.map((v) => [v.slug, v])), [vocab]);

  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return designs
      .filter((d) => (pillarFilter === "all" ? true : d.pillar === pillarFilter))
      .filter((d) =>
        !q
          ? true
          : d.title.toLowerCase().includes(q) ||
            d.summary.toLowerCase().includes(q) ||
            d.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 40);
  }, [designs, query, pillarFilter]);

  function applyRecipe(r: Recipe) {
    setSurface(r.surface);
    setPicked(r.ingredients.filter((s) => bySlug.has(s)));
    setTerms(r.terms.filter((s) => termBySlug.has(s)));
    if (r.modifiers.length) setMods(r.modifiers);
    setEdited(null);
  }

  // ---- compose the prompt ----
  const sections = useMemo(() => {
    const t = TOOLS.find((x) => x.id === tool)!;
    const out: { label: string; body: string }[] = [];

    if (t.role) out.push({ label: "Role", body: t.role });

    out.push({ label: "Task", body: `Build ${/^[aeiou]/i.test(surface) ? "an" : "a"} ${surface.toLowerCase()}.` });

    // ingredient slots
    const grouped: Record<string, Ingredient[]> = {};
    for (const slug of picked) {
      const d = bySlug.get(slug);
      if (!d) continue;
      const slot = SLOT_OF[d.pillar] ?? "structure";
      (grouped[slot] ??= []).push(d);
    }
    for (const s of SLOTS) {
      const items = grouped[s.id];
      if (!items?.length) continue;
      const body = items
        .map((d) => `- ${d.title}: ${d.summary.replace(/\.$/, "")}.`)
        .join("\n");
      out.push({ label: s.label, body });
    }

    // precise techniques (vocabulary)
    if (terms.length) {
      const body = terms
        .map((slug) => termBySlug.get(slug))
        .filter(Boolean)
        .map((v) => `- ${v!.term}: ${v!.example}.`)
        .join("\n");
      out.push({ label: "Be specific about these techniques", body });
    }

    // constraints + tech from modifiers
    const con = MODIFIERS.filter((m) => mods.includes(m.id) && m.slot === "constraints").map((m) => `- ${m.line}`);
    if (con.length) out.push({ label: "Constraints", body: con.join("\n") });

    const tech = MODIFIERS.filter((m) => mods.includes(m.id) && m.slot === "tech").map((m) => `- ${m.line}`);
    if (tech.length || t.format) {
      out.push({ label: "Tech & output", body: [...tech, t.format ? `- ${t.format}` : ""].filter(Boolean).join("\n") });
    }

    if (free.trim()) out.push({ label: "Additional requirements", body: free.trim() });

    return out;
  }, [tool, surface, picked, terms, mods, free, bySlug, termBySlug]);

  const composed = useMemo(
    () => sections.map((s) => (s.label === "Role" || s.label === "Task" ? s.body : `${s.label}:\n${s.body}`)).join("\n\n"),
    [sections]
  );

  const promptText = edited ?? composed;

  // ---- strength feedback ----
  const checks = useMemo(() => {
    const pickedDesigns = picked.map((s) => bySlug.get(s)).filter(Boolean) as Ingredient[];
    const hasMotion = pickedDesigns.some((d) => SLOT_OF[d.pillar] === "motion") || terms.some((s) => termBySlug.get(s)?.domain === "motion");
    return [
      { ok: !!surface, label: "Names a concrete surface to build" },
      { ok: pickedDesigns.some((d) => SLOT_OF[d.pillar] === "structure") || mods.includes("responsive"), label: "Specifies layout / structure" },
      { ok: terms.length >= 2, label: "Uses precise terminology (2+ terms)" },
      { ok: hasMotion ? terms.some((s) => ["easing", "stagger", "spring", "duration-delay", "transform-only"].includes(s)) : true, label: hasMotion ? "Motion has concrete params (easing/stagger/…)" : "Motion specified where needed" },
      { ok: mods.includes("accessible") || mods.includes("reduced-motion") || terms.some((s) => termBySlug.get(s)?.domain === "accessibility"), label: "Covers accessibility" },
      { ok: mods.includes("react-tailwind") || mods.includes("typescript"), label: "States the tech stack" },
      { ok: mods.includes("single-file") || mods.includes("production"), label: "Defines the output / quality bar" },
    ];
  }, [surface, picked, terms, mods, bySlug, termBySlug]);
  const score = checks.filter((c) => c.ok).length;

  async function copy() {
    try {
      await navigator.clipboard.writeText(promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  const pickedDesigns = picked.map((s) => bySlug.get(s)).filter(Boolean) as Ingredient[];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      {/* ---------------- Builder ---------------- */}
      <div className="space-y-6">
        {/* recipes */}
        <Panel title="Start from a recipe" hint="Presets that show a great prompt assembled. Tweak from there.">
          <div className="flex flex-wrap gap-2">
            {recipes.map((r) => (
              <button
                key={r.slug}
                onClick={() => applyRecipe(r)}
                className="rounded-full border border-black/10 bg-background px-3 py-1.5 text-xs font-medium transition-colors hover:border-indigo-400 hover:text-indigo-500 dark:border-white/15"
                title={r.goal}
              >
                {r.title}
              </button>
            ))}
          </div>
        </Panel>

        {/* surface */}
        <Panel title="1 · What are you building?">
          <div className="flex flex-wrap gap-2">
            {SURFACES.map((s) => (
              <Chip key={s} active={surface === s} onClick={() => { setSurface(s); setEdited(null); }}>
                {s}
              </Chip>
            ))}
          </div>
        </Panel>

        {/* ingredients */}
        <Panel title="2 · Mix in patterns" hint="Pull real entries from the library — a section, a motion, an effect, a style. Each adds a precise line to the prompt.">
          {pickedDesigns.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-1.5">
              {pickedDesigns.map((d) => (
                <span key={d.slug} className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 py-1 pl-2.5 pr-1 text-xs text-indigo-600 dark:text-indigo-300">
                  <span className="opacity-60">{PILLAR_LABEL[d.pillar]}</span> {d.title}
                  <button onClick={() => { toggle(picked, setPicked, d.slug); setEdited(null); }} className="rounded-full p-0.5 hover:bg-indigo-500/20">
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
          <div className="mb-2 flex items-center gap-2 rounded-lg border border-black/10 px-2.5 dark:border-white/15">
            <Search className="h-3.5 w-3.5 text-foreground/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 287 patterns…"
              className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-foreground/40"
            />
          </div>
          <div className="mb-2 flex flex-wrap gap-1">
            <FilterPill active={pillarFilter === "all"} onClick={() => setPillarFilter("all")}>All</FilterPill>
            {PILLARS_ORDER.map((p) => (
              <FilterPill key={p} active={pillarFilter === p} onClick={() => setPillarFilter(p)}>
                {PILLAR_LABEL[p]}
              </FilterPill>
            ))}
          </div>
          <div className="max-h-56 overflow-y-auto rounded-lg border border-black/5 dark:border-white/10">
            {results.map((d) => {
              const on = picked.includes(d.slug);
              return (
                <button
                  key={d.slug}
                  onClick={() => { toggle(picked, setPicked, d.slug); setEdited(null); }}
                  className={cx(
                    "flex w-full items-start gap-2 border-b border-black/5 px-3 py-2 text-left last:border-0 dark:border-white/5",
                    on ? "bg-indigo-500/10" : "hover:bg-foreground/[0.03]"
                  )}
                >
                  <span className={cx("mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border", on ? "border-indigo-500 bg-indigo-500 text-white" : "border-foreground/25")}>
                    {on ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3 opacity-50" />}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-sm font-medium">
                      {d.title}
                      <span className="rounded bg-foreground/8 px-1.5 py-0.5 text-[10px] text-foreground/55">{PILLAR_LABEL[d.pillar]}</span>
                    </span>
                    <span className="line-clamp-1 text-xs text-foreground/50">{d.summary}</span>
                  </span>
                </button>
              );
            })}
            {results.length === 0 && <p className="px-3 py-6 text-center text-sm text-foreground/40">No patterns match.</p>}
          </div>
        </Panel>

        {/* terminology */}
        <Panel title="3 · Name the techniques" hint="The vocabulary that turns vibes into instructions. Each adds an example phrase to the prompt.">
          <TermPicker vocab={vocab} selected={terms} onToggle={(s) => { toggle(terms, setTerms, s); setEdited(null); }} />
        </Panel>

        {/* modifiers + tool */}
        <Panel title="4 · Constraints & target">
          <div className="flex flex-wrap gap-2">
            {MODIFIERS.map((m) => (
              <Chip key={m.id} active={mods.includes(m.id)} onClick={() => { toggle(mods, setMods, m.id); setEdited(null); }} title={m.line}>
                {m.label}
              </Chip>
            ))}
          </div>
          <div className="mt-4">
            <p className="mb-1.5 text-xs font-medium text-foreground/55">Target tool (tunes the framing)</p>
            <div className="flex flex-wrap gap-2">
              {TOOLS.map((tl) => (
                <Chip key={tl.id} active={tool === tl.id} onClick={() => { setTool(tl.id); setEdited(null); }}>
                  {tl.label}
                </Chip>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <p className="mb-1.5 text-xs font-medium text-foreground/55">Anything else?</p>
            <textarea
              value={free}
              onChange={(e) => { setFree(e.target.value); setEdited(null); }}
              placeholder="e.g. use our brand color #4f46e5, keep it under 120 lines…"
              className="h-16 w-full resize-none rounded-lg border border-black/10 bg-transparent p-2.5 text-sm outline-none placeholder:text-foreground/40 focus:border-indigo-400 dark:border-white/15"
            />
          </div>
        </Panel>
      </div>

      {/* ---------------- Output ---------------- */}
      <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">
        {/* strength */}
        <div className="rounded-2xl border border-black/10 bg-background p-4 dark:border-white/10">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-semibold">Prompt strength</span>
            <span className={cx("text-sm font-bold", score >= 6 ? "text-emerald-500" : score >= 4 ? "text-amber-500" : "text-rose-500")}>{score}/{checks.length}</span>
          </div>
          <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <div className={cx("h-full rounded-full transition-all", score >= 6 ? "bg-emerald-500" : score >= 4 ? "bg-amber-500" : "bg-rose-500")} style={{ width: `${(score / checks.length) * 100}%` }} />
          </div>
          <ul className="space-y-1">
            {checks.map((c) => (
              <li key={c.label} className={cx("flex items-center gap-1.5 text-xs", c.ok ? "text-foreground/70" : "text-foreground/40")}>
                {c.ok ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <span className="grid h-3.5 w-3.5 place-items-center text-amber-500">!</span>}
                {c.label}
              </li>
            ))}
          </ul>
        </div>

        {/* prompt */}
        <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
          <div className="flex items-center justify-between border-b border-black/10 bg-foreground/[0.02] px-4 py-2.5 dark:border-white/10">
            <span className="flex items-center gap-1.5 text-sm font-semibold"><Sparkles className="h-4 w-4 text-indigo-500" /> Your prompt</span>
            <div className="flex items-center gap-1">
              {edited !== null && (
                <button onClick={() => setEdited(null)} className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-foreground/50 hover:bg-foreground/5 hover:text-foreground" title="Reset to generated">
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              )}
              <button onClick={copy} className="flex items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
          <textarea
            value={promptText}
            onChange={(e) => setEdited(e.target.value)}
            spellCheck={false}
            className="h-[420px] w-full resize-none bg-background p-4 font-mono text-[13px] leading-relaxed outline-none"
          />
        </div>
        <p className="px-1 text-xs text-foreground/45">
          Edit freely above — your changes stick until you press Reset. Paste it into {TOOLS.find((t) => t.id === tool)?.label}.
        </p>
      </div>
    </div>
  );
}

/* ---------------- small UI helpers ---------------- */
function Panel({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-black/10 bg-background p-4 dark:border-white/10">
      <h3 className="text-sm font-semibold">{title}</h3>
      {hint && <p className="mb-3 mt-0.5 text-xs text-foreground/50">{hint}</p>}
      {!hint && <div className="mb-3" />}
      {children}
    </section>
  );
}

function Chip({ active, onClick, children, title }: { active: boolean; onClick: () => void; children: React.ReactNode; title?: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={cx(
        "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
        active ? "bg-indigo-600 text-white" : "bg-foreground/5 text-foreground/65 hover:bg-foreground/10"
      )}
    >
      {children}
    </button>
  );
}

function FilterPill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "rounded-md px-2 py-1 text-[11px] font-medium transition-colors",
        active ? "bg-foreground text-background" : "text-foreground/50 hover:bg-foreground/5"
      )}
    >
      {children}
    </button>
  );
}

function TermPicker({ vocab, selected, onToggle }: { vocab: VocabTerm[]; selected: string[]; onToggle: (slug: string) => void }) {
  const domains = useMemo(() => {
    const m: Record<string, VocabTerm[]> = {};
    for (const v of vocab) (m[v.domain] ??= []).push(v);
    return m;
  }, [vocab]);
  const [open, setOpen] = useState<string>(Object.keys(domains)[0] ?? "");
  const DOMAIN_LABEL: Record<string, string> = {
    motion: "Motion", layout: "Layout", style: "Style", "color-effects": "Color & effects",
    typography: "Typography", interaction: "Interaction", content: "Content & UX",
    accessibility: "Accessibility", tech: "Tech", quality: "Quality",
  };
  return (
    <div>
      <div className="mb-2 flex flex-wrap gap-1">
        {Object.keys(domains).map((d) => (
          <FilterPill key={d} active={open === d} onClick={() => setOpen(d)}>
            {DOMAIN_LABEL[d] ?? d}
          </FilterPill>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {(domains[open] ?? []).map((v) => (
          <button
            key={v.slug}
            onClick={() => onToggle(v.slug)}
            title={v.definition}
            className={cx(
              "rounded-full px-2.5 py-1 text-xs transition-colors",
              selected.includes(v.slug) ? "bg-indigo-600 text-white" : "bg-foreground/5 text-foreground/65 hover:bg-foreground/10"
            )}
          >
            {v.term}
          </button>
        ))}
      </div>
    </div>
  );
}
