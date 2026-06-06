import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Layers,
  Palette,
  Wand2,
  Boxes,
  Compass,
  Rocket,
  FileCode2,
  ShoppingCart,
  Stethoscope,
  Building2,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Sparkles,
  UtensilsCrossed,
  Home,
  GraduationCap,
  BriefcaseBusiness,
  Newspaper,
} from "lucide-react";
import { getPillars, getDesignCountsByPillar } from "@/lib/content";
import { pillarAccent } from "@/lib/theme";
import { CopyButton } from "@/components/copy-button";
import { GuideToc } from "@/components/guide-toc";
import { BUILDS } from "./examples";

export const metadata: Metadata = {
  title: "Guide — Build a whole website with Vitrine + AI",
  description:
    "A complete, end-to-end playbook for using Vitrine: what the library offers, the mental model, the build workflow, the anatomy of a precise prompt, a keyword cheat-sheet, ten full page-by-page website builds (e-commerce, clinic, hospital, dashboard, SaaS, restaurant, real estate, course platform, portfolio, blog), how to iterate, and how to set up CLAUDE.md / AGENTS.md / docs for your own project.",
};

/** Curated vocabulary auto-highlighted inside every build prompt. Longest match
 *  wins (sorted in Highlighted), so multi-word phrases beat their substrings. */
const GLOBAL_KW = [
  "stack to one column under 768px", "transparent-on-hero",
  "design system", "foundation prompt", "app shell", "shared shell", "collapsible left sidebar", "sidebar",
  "sticky header", "sticky", "navbar", "footer", "two-column responsive", "two-column", "responsive",
  "mobile-first", "stack to one column", "one column", "4→2→1", "3→2→1", "2→1 columns",
  "loading skeleton", "skeleton", "skeletons", "empty state", "error state", "out-of-stock", "toast",
  "aria-live", "aria-describedby", "associated labels", "autoComplete", "focus rings", "WCAG AA", "AA+ contrast",
  "AA contrast", "keyboard-navigable", "keyboard-operable", "prefers-reduced-motion", "reduced-motion", "skip links",
  "semantic landmarks", "landmarks", "segmented control", "swatches", "quantity stepper", "variant selector",
  "sticky add-to-cart", "breadcrumb", "reviews section", "reviews", "filter sidebar", "bottom-sheet drawer",
  "bottom-sheet", "off-canvas drawer", "off-canvas", "drawer", "debounced", "pagination", "infinite scroll",
  "sort control", "sort select", "result count", "mega-menu", "utility bar", "Emergency", "announcement banner",
  "time-slot chips", "date picker", "dual slider", "steppers", "stepper", "confirmation card", "KPI stat cards",
  "tabular-nums", "sparkline", "status badges", "status badge", "sortable columns", "progress bar",
  "three-pane", "split view", "synced pins", "sticky map", "reading-progress bar", "table of contents", "~68ch measure",
  "~68ch", "rounded-2xl", "rounded-xl", "8pt spacing scale", "soft layered shadows", "soft shadows", "hairline borders",
  "light + dark mode", "dark mode", "dark-mode-first", "gradient mesh", "gradient word", "gradient", "backdrop-blur",
  "logo cloud", "testimonial wall", "testimonials", "accordion FAQ", "accordion", "monthly/annual toggle", "pricing",
  "feature-with-screenshot", "feature grid", "bento grid", "bento", "hero", "CTA", "carousel", "lightbox", "masonry",
  "scroll-spies", "scroll-spy", "tab bar", "newsletter", "optimistically", "optimistic", "fade-and-rise on scroll",
  "fade-and-rise", "parallax", "save-heart", "completion checkmarks", "captions toggle", "show/hide", "one h1",
  "lazy-load", "Map/List toggle", "Map / List toggle", "44px tap targets", "comprehensive sitemap",
];

const ICONS: Record<string, ReactNode> = {
  cart: <ShoppingCart className="h-5 w-5" />,
  stethoscope: <Stethoscope className="h-5 w-5" />,
  building: <Building2 className="h-5 w-5" />,
  chart: <BarChart3 className="h-5 w-5" />,
  sparkles: <Sparkles className="h-5 w-5" />,
  utensils: <UtensilsCrossed className="h-5 w-5" />,
  home: <Home className="h-5 w-5" />,
  graduation: <GraduationCap className="h-5 w-5" />,
  briefcase: <BriefcaseBusiness className="h-5 w-5" />,
  news: <Newspaper className="h-5 w-5" />,
};

/* ------------------------------------------------------------------ */
/* Presentational helpers                                             */
/* ------------------------------------------------------------------ */

function Kw({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-indigo-500/15 px-1 font-medium not-italic text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300">
      {children}
    </mark>
  );
}

function Highlighted({ text, keywords }: { text: string; keywords: string[] }) {
  if (!keywords.length) return <>{text}</>;
  const sorted = [...keywords].sort((a, b) => b.length - a.length);
  const esc = sorted.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${esc.join("|")})`, "gi");
  const parts = text.split(re);
  return <>{parts.map((p, i) => (i % 2 === 1 ? <Kw key={i}>{p}</Kw> : <span key={i}>{p}</span>))}</>;
}

function Prompt({ label = "Prompt", text, keywords = GLOBAL_KW }: { label?: string; text: string; keywords?: string[] }) {
  return (
    <div className="my-3 overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
      <div className="flex items-center justify-between border-b border-black/10 bg-foreground/[0.03] px-3 py-2 dark:border-white/10">
        <span className="text-xs font-medium uppercase tracking-wide text-foreground/45">{label}</span>
        <CopyButton text={text} />
      </div>
      <p className="whitespace-pre-wrap px-4 py-3 text-[13px] leading-relaxed text-foreground/80">
        <Highlighted text={text} keywords={keywords} />
      </p>
    </div>
  );
}

function Code({ label, text }: { label?: string; text: string }) {
  return (
    <div className="my-3 overflow-hidden rounded-xl border border-black/10 dark:border-white/10">
      {label && (
        <div className="flex items-center justify-between border-b border-black/10 bg-foreground/[0.03] px-3 py-2 dark:border-white/10">
          <span className="font-mono text-xs text-foreground/45">{label}</span>
          <CopyButton text={text} />
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3 text-[12.5px] leading-relaxed">
        <code className="font-mono text-foreground/80">{text}</code>
      </pre>
    </div>
  );
}

function Section({ id, title, kicker, children }: { id: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-black/5 pt-12 dark:border-white/10">
      {kicker && <div className="text-xs font-semibold uppercase tracking-wider text-indigo-500">{kicker}</div>}
      <h2 className="mt-1 text-2xl font-bold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/70">{children}</div>
    </section>
  );
}

function Step({ n, title, children }: { n: number | string; title: string; children: ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-indigo-500/10 text-sm font-bold text-indigo-500">{n}</span>
      <div className="min-w-0 flex-1">
        <h4 className="font-semibold text-foreground">{title}</h4>
        <div className="mt-1 space-y-3 text-[15px] leading-relaxed text-foreground/70">{children}</div>
      </div>
    </div>
  );
}

function Reasons({ items }: { items: [string, string][] }) {
  return (
    <ul className="my-3 space-y-2">
      {items.map(([k, why]) => (
        <li key={k} className="flex flex-wrap items-baseline gap-x-2 text-sm">
          <Kw>{k}</Kw>
          <span className="text-foreground/65">— {why}</span>
        </li>
      ))}
    </ul>
  );
}

function Tier({ icon, tier, pillars, desc }: { icon: ReactNode; tier: string; pillars: string; desc: string }) {
  return (
    <div className="flex gap-4 rounded-xl border border-black/10 p-4 dark:border-white/10">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500">{icon}</span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="font-semibold text-foreground">{tier}</span>
          <span className="text-xs text-foreground/45">{pillars}</span>
        </div>
        <p className="mt-0.5 text-sm text-foreground/65">{desc}</p>
      </div>
    </div>
  );
}

/** A collapsible worked-build card. */
function Build({
  icon,
  title,
  goal,
  defaultOpen,
  children,
}: {
  icon: ReactNode;
  title: string;
  goal: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group mt-3 rounded-2xl border border-black/10 open:shadow-sm dark:border-white/10">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-500/10 text-indigo-500">{icon}</span>
        <span className="min-w-0 flex-1">
          <span className="font-semibold tracking-tight">{title}</span>
          <span className="block truncate text-sm text-foreground/55">{goal}</span>
        </span>
        <ChevronDown className="h-5 w-5 shrink-0 text-foreground/40 transition-transform group-open:rotate-180" />
      </summary>
      <div className="space-y-2 border-t border-black/5 px-5 pb-5 pt-4 dark:border-white/10">{children}</div>
    </details>
  );
}

function Card({ title, children, good }: { title: string; children: ReactNode; good?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${good ? "border-emerald-500/25 bg-emerald-500/[0.04]" : "border-rose-500/25 bg-rose-500/[0.04]"}`}>
      <div className="mb-2 flex items-center gap-2 font-semibold text-foreground">
        {good ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <AlertTriangle className="h-5 w-5 text-rose-500" />}
        {title}
      </div>
      <div className="text-sm text-foreground/70 [&_li]:flex [&_li]:gap-2">{children}</div>
    </div>
  );
}

function ChipGroup({ title, words }: { title: string; words: string[] }) {
  return (
    <div>
      <div className="text-sm font-semibold text-foreground">{title}</div>
      <div className="mt-2 flex flex-wrap gap-1.5 leading-loose">
        {words.map((w) => (
          <Kw key={w}>{w}</Kw>
        ))}
      </div>
    </div>
  );
}

/** Small numbered bullet badge. */
function B({ children }: { children: ReactNode }) {
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-indigo-500/10 text-xs font-bold text-indigo-500">{children}</span>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                               */
/* ------------------------------------------------------------------ */

const TOC = [
  { id: "quickstart", label: "Quick start" },
  { id: "what", label: "What's inside" },
  { id: "model", label: "The mental model" },
  { id: "workflow", label: "The build workflow" },
  { id: "prompt-anatomy", label: "Prompt anatomy" },
  { id: "cheatsheet", label: "Keyword cheat-sheet" },
  { id: "compose", label: "Whole-site builds" },
  { id: "examples", label: "Worked builds" },
  { id: "iterate", label: "Iterating" },
  { id: "setup", label: "Project setup" },
  { id: "tips", label: "Tips & pitfalls" },
];

export default function GuidePage() {
  const pillars = getPillars();
  const counts = getDesignCountsByPillar();

  return (
    <div className="lg:grid lg:grid-cols-[180px_minmax(0,1fr)] lg:gap-12">
      <GuideToc items={TOC} />

      <div className="min-w-0 max-w-3xl">
        {/* Hero */}
        <div className="h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
        <h1 className="mt-3 text-4xl font-bold tracking-tight">The Vitrine Guide</h1>
        <p className="mt-3 text-lg text-foreground/70">
          A complete playbook for turning this library into real websites with an AI coding agent —
          the mental model, the workflow, the exact way to write a prompt, and ten full builds that
          take an entire site from blank repo to finished, page by page.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-500">
            Browse the library <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/learn/playground" className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/5 dark:border-white/15">
            Open the Prompt Playground
          </Link>
        </div>

        {/* Mobile TOC */}
        <details className="mt-8 rounded-2xl border border-black/10 p-4 dark:border-white/10 lg:hidden">
          <summary className="cursor-pointer text-sm font-semibold">On this page</summary>
          <ol className="mt-3 grid gap-y-2 text-sm">
            {TOC.map((t, i) => (
              <li key={t.id}>
                <a href={`#${t.id}`} className="text-foreground/70 hover:text-foreground">
                  <span className="mr-2 font-mono text-xs text-foreground/40">{String(i + 1).padStart(2, "0")}</span>
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
        </details>

        <div className="mt-4">
          {/* QUICK START -------------------------------------------- */}
          <Section id="quickstart" kicker="TL;DR" title="Quick start in five moves">
            <p>New here? This is the whole method in one breath — every step links to where to do it:</p>
            <ol className="space-y-2">
              <li className="flex gap-3"><B>1</B><span><strong className="text-foreground">Pick a look</strong> once — a <Link href="/design-styles" className="text-indigo-500 hover:underline">style</Link>, a <Link href="/color-theming" className="text-indigo-500 hover:underline">palette</Link>, a <Link href="/typography" className="text-indigo-500 hover:underline">type system</Link> — and write it down as a foundation prompt.</span></li>
              <li className="flex gap-3"><B>2</B><span><strong className="text-foreground">List your pages</strong> and match each to a <Link href="/page-templates" className="text-indigo-500 hover:underline">Page Template</Link>.</span></li>
              <li className="flex gap-3"><B>3</B><span><strong className="text-foreground">Fill each page</strong> with <Link href="/sections-blocks" className="text-indigo-500 hover:underline">Sections &amp; Blocks</Link> and <Link href="/components" className="text-indigo-500 hover:underline">Components</Link>, copying their prompts.</span></li>
              <li className="flex gap-3"><B>4</B><span><strong className="text-foreground">Add restraint-level polish</strong> from <Link href="/motion-animation" className="text-indigo-500 hover:underline">Motion</Link> &amp; <Link href="/visual-effects" className="text-indigo-500 hover:underline">Effects</Link>.</span></li>
              <li className="flex gap-3"><B>5</B><span><strong className="text-foreground">Iterate in small passes</strong> — and lock conventions in a <a href="#setup" className="text-indigo-500 hover:underline">CLAUDE.md</a> so the AI never drifts.</span></li>
            </ol>
            <p className="text-sm text-foreground/55">The rest of this page expands each move, then shows ten complete, page-by-page builds.</p>
          </Section>

          {/* WHAT'S INSIDE ------------------------------------------ */}
          <Section id="what" kicker="The library" title="What's inside — the whole catalog">
            <p>
              Vitrine is a curated encyclopedia of UI across <strong className="text-foreground">12 pillars</strong>, from the overall look down
              to frontend architecture. Every entry explains what it is, when to use it, shows a live preview, and ships{" "}
              <strong className="text-foreground">ready-to-copy prompts</strong>. It&apos;s a parts catalog <em>and</em> a phrasebook. Click any pillar to browse:
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {pillars.map((p) => {
                const accent = pillarAccent(p.slug);
                return (
                  <Link key={p.slug} href={`/${p.slug}`} className="group flex flex-col rounded-xl border border-black/10 p-4 transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10">
                    <div className="flex items-center justify-between">
                      <span className={`inline-block h-2 w-10 rounded-full bg-gradient-to-r ${accent.gradient}`} />
                      <span className="text-xs font-medium text-foreground/40">{counts[p.slug] ?? 0} entries</span>
                    </div>
                    <h3 className="mt-2 font-semibold tracking-tight group-hover:underline">{p.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-foreground/55">{p.description}</p>
                  </Link>
                );
              })}
            </div>
            <p className="!mt-6">
              The <Link href="/learn" className="font-medium text-indigo-500 hover:underline">Learn / Prompt Craft</Link> area then teaches the
              language and process — an interactive <Link href="/learn/playground" className="font-medium text-indigo-500 hover:underline">Playground</Link>,
              a <Link href="/learn/glossary" className="font-medium text-indigo-500 hover:underline">Glossary</Link>,{" "}
              <Link href="/learn/walkthroughs" className="font-medium text-indigo-500 hover:underline">build walkthroughs</Link>, and{" "}
              <Link href="/learn/rewrites" className="font-medium text-indigo-500 hover:underline">vague → precise</Link> rewrites.
            </p>
          </Section>

          {/* MENTAL MODEL ------------------------------------------- */}
          <Section id="model" kicker="How it fits together" title="The mental model: six tiers">
            <p>
              A website is built in layers, from the most general decision (the look) to the most specific (a button).
              The pillars map onto those layers — learn this and you always know which pillar to reach for.
            </p>
            <div className="space-y-3">
              <Tier icon={<Palette className="h-5 w-5" />} tier="1 — The look" pillars="Design Styles · Color & Theming · Typography" desc="Decide the aesthetic and tokens once: palette, type scale, spacing, radius, shadows, light/dark. Everything inherits this." />
              <Tier icon={<Layers className="h-5 w-5" />} tier="2 — The skeleton" pillars="Layout & Structure" desc="The grids, flex patterns, page scaffolds and responsive strategy that arrange everything. Bones before skin." />
              <Tier icon={<Boxes className="h-5 w-5" />} tier="3 — Atoms" pillars="Components" desc="The smallest reusable pieces — buttons, inputs, cards, tabs, navs. The vocabulary every page is written in." />
              <Tier icon={<Compass className="h-5 w-5" />} tier="4 — Organisms" pillars="Sections & Blocks" desc="Whole composed sections — heroes, feature grids, pricing, FAQs, footers. The paragraphs of a page." />
              <Tier icon={<FileCode2 className="h-5 w-5" />} tier="5 — Pages" pillars="Page Templates" desc="Full-page archetypes — landing, dashboard, checkout, blog, auth. The page assembled from sections and atoms." />
              <Tier icon={<Wand2 className="h-5 w-5" />} tier="6 — Polish & structure" pillars="Motion · Effects · Cursor · 3D · Architecture" desc="The finishing layer — movement, depth, pointer effects — plus the architecture patterns that keep code maintainable." />
            </div>
            <p>
              The flow is top-down: <strong className="text-foreground">lock the look → choose templates → fill with sections → drop in
              components → add motion/effects → keep code sane with architecture patterns.</strong>
            </p>
          </Section>

          {/* WORKFLOW ----------------------------------------------- */}
          <Section id="workflow" kicker="The method" title="The build workflow">
            <p>
              Don&apos;t ask for &ldquo;a website&rdquo; in one shot — you get something generic and unsteerable. Build it the way a
              studio does: foundation first, then page by page, in a loop.
            </p>
            <div className="space-y-5">
              <Step n={1} title="Lock the foundation (once)">
                Pick a <Link href="/design-styles" className="text-indigo-500 hover:underline">style</Link>, a{" "}
                <Link href="/color-theming" className="text-indigo-500 hover:underline">palette + dark-mode</Link> approach, and a{" "}
                <Link href="/typography" className="text-indigo-500 hover:underline">type system</Link>. Turn them into a single{" "}
                <strong className="text-foreground">design-system prompt</strong> applied to every page. This is what makes ten pages feel like one product.
              </Step>
              <Step n={2} title="Map your pages (the sitemap)">
                List every page. For each, find the closest{" "}
                <Link href="/page-templates" className="text-indigo-500 hover:underline">Page Template</Link> — its write-up already lists the section stack to build.
              </Step>
              <Step n={3} title="Assemble each page from sections">
                Pick the page&apos;s <Link href="/sections-blocks" className="text-indigo-500 hover:underline">Sections &amp; Blocks</Link>; each has a copy-ready prompt. Stitch them into one page prompt.
              </Step>
              <Step n={4} title="Name details with proper terms">
                Reach into <Link href="/components" className="text-indigo-500 hover:underline">Components</Link> and the{" "}
                <Link href="/learn/glossary" className="text-indigo-500 hover:underline">Glossary</Link> for exact nouns — &ldquo;segmented control,&rdquo; &ldquo;sticky add-to-cart,&rdquo; &ldquo;skeleton.&rdquo;
              </Step>
              <Step n={5} title="Layer in polish">
                A few tasteful touches from <Link href="/motion-animation" className="text-indigo-500 hover:underline">Motion</Link>,{" "}
                <Link href="/visual-effects" className="text-indigo-500 hover:underline">Effects</Link>, and{" "}
                <Link href="/cursor-interaction" className="text-indigo-500 hover:underline">Cursor</Link>. One signature motion beats ten.
              </Step>
              <Step n={6} title="Iterate in small, specific passes">
                Never re-prompt the whole page to fix one thing — diff it (see <a href="#iterate" className="text-indigo-500 hover:underline">Iterating</a>).
              </Step>
            </div>
          </Section>

          {/* PROMPT ANATOMY ----------------------------------------- */}
          <Section id="prompt-anatomy" kicker="The craft" title="Anatomy of a great prompt">
            <p>A weak prompt is a wish. A strong prompt is a <em>spec</em> — six parts, in roughly this order:</p>
            <ol className="space-y-2">
              <li><strong className="text-foreground">1. Role + stack</strong> — who&apos;s building, with what (&ldquo;React + Tailwind component&rdquo;).</li>
              <li><strong className="text-foreground">2. The thing</strong> — the exact archetype, named (&ldquo;split hero,&rdquo; &ldquo;product detail page&rdquo;).</li>
              <li><strong className="text-foreground">3. Structure</strong> — the parts and their order.</li>
              <li><strong className="text-foreground">4. Style hooks</strong> — the look in concrete terms (palette, radius, shadow, type).</li>
              <li><strong className="text-foreground">5. Behavior &amp; states</strong> — responsive, hover, loading, empty, error.</li>
              <li><strong className="text-foreground">6. Constraints</strong> — accessibility, performance, what to avoid.</li>
            </ol>
            <p className="!mt-6 font-medium text-foreground">Watch a wish become a spec:</p>
            <Prompt label="Vague" text="Make a cool modern hero section for my app." keywords={[]} />
            <Prompt
              label="Precise"
              text={`Build a React + Tailwind split hero section. Left column: an eyebrow pill, a 48px bold headline with one word in the accent color, a one-line subhead, and a primary + ghost button pair. Right column: a framed product screenshot with a soft shadow and a subtle gradient glow. Use a neutral palette with a single indigo accent, an 8pt spacing scale, and rounded-2xl corners. Fully responsive: stack to one column under 768px. Add a gentle fade-and-rise on scroll into view, and respect prefers-reduced-motion. One h1 only; visible focus rings on both buttons.`}
              keywords={["React + Tailwind", "split hero", "eyebrow pill", "accent color", "ghost button", "soft shadow", "gradient glow", "neutral palette", "8pt spacing scale", "rounded-2xl", "responsive", "stack to one column under 768px", "fade-and-rise on scroll", "prefers-reduced-motion", "one h1", "focus rings"]}
            />
            <p className="font-medium text-foreground">Why each keyword earns its place:</p>
            <Reasons
              items={[
                ["split hero", "names a real archetype — no guessing the layout."],
                ["eyebrow pill / ghost button", "exact component nouns remove ambiguity."],
                ["8pt spacing scale", "turns vibes into a system, consistent site-wide."],
                ["responsive / stack to one column", "states breakpoint behavior, not hope."],
                ["fade-and-rise on scroll", "a specific, restrained motion — not just 'animated'."],
                ["prefers-reduced-motion / one h1 / focus rings", "the constraints that separate a demo from production."],
              ]}
            />
            <p>
              Rule of thumb: <strong className="text-foreground">replace every adjective with a noun or a number.</strong> The{" "}
              <Link href="/learn/glossary" className="text-indigo-500 hover:underline">Glossary</Link> is your source of nouns; the{" "}
              <Link href="/learn/rewrites" className="text-indigo-500 hover:underline">rewrites</Link> show the move in action.
            </p>
          </Section>

          {/* CHEAT SHEET -------------------------------------------- */}
          <Section id="cheatsheet" kicker="Grab-and-go" title="Keyword cheat-sheet">
            <p>
              The load-bearing words, grouped. Drop these into any prompt to swap vibes for specifics — every one is a noun a
              model reliably understands. (These are the same terms auto-highlighted in the builds below.)
            </p>
            <div className="grid gap-5 rounded-2xl border border-black/10 p-5 dark:border-white/10 sm:grid-cols-2">
              <ChipGroup title="Layout & structure" words={["12-column grid", "bento grid", "app shell", "sticky header", "two-column responsive", "max-w container", "8pt spacing scale", "sidebar layout"]} />
              <ChipGroup title="The look" words={["neutral palette + one accent", "rounded-2xl", "soft layered shadows", "hairline borders", "glassmorphism", "generous whitespace", "tabular-nums", "gradient mesh"]} />
              <ChipGroup title="Motion" words={["fade-and-rise on scroll", "stagger children", "spring", "marquee", "skeleton shimmer", "parallax", "prefers-reduced-motion"]} />
              <ChipGroup title="Components" words={["segmented control", "swatches", "quantity stepper", "command palette", "mega-menu", "bottom-sheet drawer", "toast", "combobox"]} />
              <ChipGroup title="States" words={["loading skeleton", "empty state", "error state", "disabled", "submitting spinner", "optimistic update", "out-of-stock"]} />
              <ChipGroup title="Accessibility" words={["WCAG AA", "visible focus rings", "aria-live", "associated labels", "skip links", "44px tap targets", "keyboard-navigable"]} />
              <ChipGroup title="Responsive" words={["mobile-first", "stack to one column under 768px", "container queries", "fluid clamp() type", "4→2→1 columns"]} />
              <ChipGroup title="Quality / perf" words={["semantic landmarks", "priority hero image", "lazy-load below the fold", "no layout shift", "code-split", "list virtualization"]} />
            </div>
          </Section>

          {/* COMPOSE ------------------------------------------------ */}
          <Section id="compose" kicker="Scaling up" title="Building a whole website, not one section">
            <p>One page is sections stacked; a <em>site</em> is pages that share a foundation. Two moves make a multi-page build coherent:</p>
            <Step n="A" title="Write the foundation prompt first, reuse it verbatim">
              Define the design system once and paste it (or reference your project files — see{" "}
              <a href="#setup" className="text-indigo-500 hover:underline">setup</a>) atop every page request. Each page then renders in the same language.
            </Step>
            <Step n="B" title="Build the shared shell once, then pages into it">
              Generate the <Link href="/sections-blocks" className="text-indigo-500 hover:underline">navbar and footer</Link> (and for apps the{" "}
              <Link href="/layout-structure" className="text-indigo-500 hover:underline">app shell / sidebar</Link>) as reusable components first. Every page then says &ldquo;inside the existing shell…&rdquo;
            </Step>
            <p>
              That&apos;s exactly the shape of the builds below: a <strong className="text-foreground">foundation prompt</strong> (design system + shell),
              then one prompt for <strong className="text-foreground">every page</strong> in build order, each saying &ldquo;inside the shell…&rdquo;
            </p>
          </Section>

          {/* EXAMPLES (data-driven) --------------------------------- */}
          <Section id="examples" kicker="End to end" title="Ten complete website builds">
            <p>
              Each build is a <strong className="text-foreground">whole site</strong> — a foundation prompt plus a prompt for <strong className="text-foreground">every page</strong>, in
              the order you&apos;d build them. Copy them top to bottom and you have the entire site. Click any build to expand;
              the load-bearing keywords are highlighted in every prompt.
            </p>
            {BUILDS.map((b, idx) => (
              <Build key={b.id} icon={ICONS[b.icon]} title={`${idx + 1}. ${b.title}`} goal={b.goal} defaultOpen={idx === 0}>
                <p className="text-foreground/70">
                  <strong className="text-foreground">Look:</strong> {b.look}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-sm">
                  <span className="font-medium text-foreground/55">Sitemap:</span>
                  {b.sitemap.map((s, i) =>
                    s.slug ? (
                      <Link key={i} href={`/design/${s.slug}`} className="rounded-md bg-foreground/5 px-2 py-0.5 text-foreground/70 transition-colors hover:text-foreground hover:underline">
                        {s.name}
                      </Link>
                    ) : (
                      <span key={i} className="rounded-md bg-foreground/5 px-2 py-0.5 text-foreground/55">
                        {s.name}
                      </span>
                    )
                  )}
                </div>

                <Prompt label="Step 0 · Foundation — design system + shell (reuse on every page)" text={b.foundation} />

                <div className="!mt-5 text-xs font-semibold uppercase tracking-wider text-foreground/45">The full build, page by page</div>
                <div className="mt-2 space-y-3">
                  {b.pages.map((pg, i) => (
                    <div key={i}>
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-semibold text-foreground">{pg.name}</span>
                        {pg.template && (
                          <Link href={`/design/${pg.template}`} className="text-xs text-indigo-500 hover:underline">
                            based on {pg.template} →
                          </Link>
                        )}
                      </div>
                      <Prompt label="Prompt" text={pg.prompt} />
                    </div>
                  ))}
                </div>

                <p className="!mt-5 font-medium text-foreground">Why these keywords:</p>
                <Reasons items={b.reasons} />
              </Build>
            ))}

            <div className="mt-4 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.05] p-4 text-sm text-foreground/70">
              <strong className="text-foreground">Any other site?</strong> Same recipe — a law firm, a gym, a nonprofit, a marketplace, a
              conference. Pick the closest <Link href="/page-templates" className="font-medium text-indigo-500 hover:underline">templates</Link>, choose a
              look, write the foundation prompt, then walk the sitemap one page at a time.
            </div>
          </Section>

          {/* ITERATING --------------------------------------------- */}
          <Section id="iterate" kicker="The second 80%" title="Iterating on the output">
            <p>
              The first generation gets you 80% there; the polish is in the follow-ups. Never re-prompt the whole page to
              change one thing — <strong className="text-foreground">diff it</strong> with small, specific asks naming the target, the change, and the constraint:
            </p>
            <Prompt label="Refine — spacing" text={`Tighten the hero: reduce the vertical rhythm to the 8pt spacing scale, cap the headline at ~16 words, and pull the subhead closer to it. Don't touch the buttons.`} />
            <Prompt label="Refine — hierarchy" text={`Make the secondary action a ghost button so the primary CTA clearly wins. Keep both the same height and add visible focus rings.`} />
            <Prompt label="Refine — missing state" text={`Add an empty state to the cart: a centered icon, "Your cart is empty", a one-line subtext, and a "Browse products" button. Also add a loading skeleton for the line items.`} />
            <Prompt label="Refine — responsive" text={`On mobile the filter sidebar should become a bottom-sheet drawer opened by a "Filters" button; the product grid should go to one column. Desktop stays unchanged.`} />
            <p>
              Steal the moves from the <Link href="/learn/rewrites" className="text-indigo-500 hover:underline">vague → precise</Link> rewrites, and when a
              whole section needs rethinking, rebuild just that section from its catalog entry rather than the page.
            </p>
          </Section>

          {/* SETUP ------------------------------------------------- */}
          <Section id="setup" kicker="Keep the AI consistent" title="Set up your AI project (CLAUDE.md, AGENTS.md, docs)">
            <p>
              The biggest upgrade to AI-assisted building isn&apos;t a better prompt — it&apos;s giving the agent{" "}
              <strong className="text-foreground">persistent project memory</strong> so it doesn&apos;t drift between sessions. Create these files and the AI reads them automatically.
            </p>
            <h4 className="font-semibold text-foreground">1. CLAUDE.md / AGENTS.md — the rules of your project</h4>
            <p>
              Claude Code reads <code className="rounded bg-foreground/10 px-1 text-[13px]">CLAUDE.md</code>; many tools read{" "}
              <code className="rounded bg-foreground/10 px-1 text-[13px]">AGENTS.md</code>. Put your design system + conventions here so every request inherits them — this <em>is</em> your foundation prompt, made permanent.
            </p>
            <Code
              label="CLAUDE.md"
              text={`# My Project — Agent Guide

Read docs/README.md before starting any task.

## Stack
- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4, class-based dark mode
- Package manager: npm (never pnpm/yarn)

## Design system (apply to everything)
- Palette: neutral zinc + one emerald accent; light + dark mode
- Type: Inter; 8pt spacing scale; rounded-xl; soft layered shadows
- Components live in components/ui; pages compose them
- A11y: WCAG AA, visible focus rings, prefers-reduced-motion

## Conventions
- One component per file; named exports
- Shared shell (navbar, footer, app sidebar) is built once and reused
- Every data view defines loading / empty / error states

## Doc-sync rule
When you change code, schema, or structure, update the matching file in
docs/ in the SAME change. Stale docs are a bug.`}
            />
            <Code label="AGENTS.md" text={`# Agent notes
This project follows the conventions in CLAUDE.md. Read it first.
Prefer the existing components in components/ui over new ones.`} />

            <h4 className="font-semibold text-foreground">2. docs/ — the source of truth</h4>
            <p>
              A small <code className="rounded bg-foreground/10 px-1 text-[13px]">docs/</code> folder lets a human or an AI understand the whole project by reading it alone (it&apos;s exactly how Vitrine itself is organized). A good starter set:
            </p>
            <Code
              label="docs/ structure"
              text={`docs/
  README.md          # start here: what the project is, the doc map
  architecture.md    # stack, rendering, data flow, why the key choices
  folder-structure.md# every directory and what lives there
  design-system.md   # tokens: palette, type scale, spacing, components
  conventions.md     # naming, file layout, state & data rules
  decisions.md       # a running log of why choices were made`}
            />
            <p>
              Then add a <strong className="text-foreground">doc-sync rule</strong> (in the CLAUDE.md above): whenever code or structure changes, the relevant doc updates in the same change. That&apos;s what stops the docs — and the AI&apos;s understanding — from going stale.
            </p>

            <h4 className="font-semibold text-foreground">3. Tool-specific rules (optional)</h4>
            <p>
              Cursor reads <code className="rounded bg-foreground/10 px-1 text-[13px]">.cursor/rules/*.mdc</code>; Copilot reads{" "}
              <code className="rounded bg-foreground/10 px-1 text-[13px]">.github/copilot-instructions.md</code>. Point them at the same source so you write the rules once:
            </p>
            <Code
              label=".cursor/rules/project.mdc"
              text={`---
description: Project-wide conventions
alwaysApply: true
---
Follow the design system and conventions in CLAUDE.md and docs/.
Use components/ui; keep WCAG AA, focus rings, reduced-motion.
Build shared shell once; every data view has loading/empty/error.`}
            />
            <p>
              With these in place, per-page prompts get short and powerful: <em>&ldquo;Following our design system, build the product
              detail page as specified&rdquo;</em> — and the agent already knows what that means.
            </p>
          </Section>

          {/* TIPS -------------------------------------------------- */}
          <Section id="tips" kicker="Get more from it" title="Tips & pitfalls">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card good title="Do">
                <ul className="space-y-2">
                  <li>Lock the design system <strong className="text-foreground">before</strong> any page.</li>
                  <li>Use exact <strong className="text-foreground">nouns</strong> from the Glossary, not adjectives.</li>
                  <li>Build the shared shell once; compose pages into it.</li>
                  <li>Always specify <strong className="text-foreground">loading / empty / error</strong> states.</li>
                  <li>Iterate in small, surgical passes.</li>
                  <li>Steal each catalog entry&apos;s prompt as a starting point.</li>
                </ul>
              </Card>
              <Card title="Avoid">
                <ul className="space-y-2">
                  <li>&ldquo;Build my whole website&rdquo; in one prompt.</li>
                  <li>Vibe words: <em>modern, clean, cool, sleek</em>.</li>
                  <li>Re-prompting a whole page to fix one detail.</li>
                  <li>Two competing primary buttons / two h1s.</li>
                  <li>Skipping accessibility &ldquo;to add later.&rdquo;</li>
                  <li>Letting each page invent its own spacing and colors.</li>
                </ul>
              </Card>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-black/10 bg-gradient-to-br from-indigo-500/[0.06] to-fuchsia-500/[0.06] p-6 dark:border-white/10">
              <Rocket className="h-6 w-6 text-indigo-500" />
              <div className="flex-1">
                <div className="font-semibold text-foreground">Ready to build?</div>
                <div className="text-sm text-foreground/60">Browse the library, or let the Playground assemble your first prompt.</div>
              </div>
              <div className="flex gap-2">
                <Link href="/" className="rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500">Browse</Link>
                <Link href="/learn/playground" className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium hover:bg-foreground/5 dark:border-white/15">Playground</Link>
              </div>
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
