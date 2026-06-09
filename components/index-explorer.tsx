"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight, Search, ArrowUpRight } from "lucide-react";
import { pillarAccent } from "@/lib/theme";

export type IndexEntry = { slug: string; title: string };
export type IndexSub = { slug: string; title: string; entries: IndexEntry[] };
export type IndexCat = { slug: string; title: string; count: number; subs: IndexSub[] };
export type IndexPillar = {
  slug: string;
  title: string;
  description?: string;
  count: number;
  categories: IndexCat[];
};

/**
 * The Index / directory view, as pillar TABS. One tab per pillar; selecting a
 * tab shows just that pillar's category → subcategory → entries tree. A live
 * search filters within the active tab, and every tab carries a match-count
 * badge so you can see which pillars contain hits. Subcategories expand to
 * reveal their entries (links to the design pages).
 */
export function IndexExplorer({ tree }: { tree: IndexPillar[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(tree[0]?.slug ?? "");
  const q = query.trim().toLowerCase();

  // Per-pillar filtered categories + a match count (used for the tab badges).
  const results = useMemo(() => {
    const m = (s: string) => s.toLowerCase().includes(q);
    return tree.map((p) => {
      if (!q) return { p, categories: p.categories, matches: p.count };
      const pillarMatch = m(p.title) || m(p.slug);
      const cats: IndexCat[] = [];
      let matches = 0;
      for (const c of p.categories) {
        const catMatch = pillarMatch || m(c.title) || m(c.slug);
        const subs: IndexSub[] = [];
        for (const s of c.subs) {
          const subMatch = catMatch || m(s.title) || m(s.slug);
          const entries = subMatch ? s.entries : s.entries.filter((e) => m(e.title) || m(e.slug));
          if (subMatch || entries.length) {
            subs.push({ ...s, entries });
            matches += entries.length;
          }
        }
        if (catMatch || subs.length) cats.push({ ...c, subs });
      }
      return { p, categories: cats, matches };
    });
  }, [tree, q]);

  const view = results.find((r) => r.p.slug === active) ?? results[0];
  const accent = pillarAccent(view.p.slug);
  const withMatches = results.filter((r) => r.matches > 0);

  return (
    <div>
      {/* Search */}
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter pillars, categories, subcategories, patterns…"
          className="w-full rounded-xl border border-black/10 bg-white/60 py-2.5 pl-10 pr-4 text-sm outline-none ring-indigo-500/40 placeholder:text-foreground/40 focus:ring-2 dark:border-white/15 dark:bg-white/[0.06]"
          aria-label="Filter the index"
        />
      </div>

      {/* Pillar tabs */}
      <div
        role="tablist"
        aria-label="Pillars"
        className="sticky top-14 z-20 -mx-5 mb-8 flex gap-1.5 overflow-x-auto border-b border-black/5 bg-background/80 px-5 py-2.5 backdrop-blur-xl [scrollbar-width:none] dark:border-white/10 [&::-webkit-scrollbar]:hidden"
      >
        {results.map((r) => {
          const isActive = r.p.slug === view.p.slug;
          const a = pillarAccent(r.p.slug);
          const badge = q ? r.matches : r.p.count;
          const dim = q && r.matches === 0;
          return (
            <button
              key={r.p.slug}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(r.p.slug)}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? `bg-gradient-to-r ${a.gradient} text-white shadow-sm`
                  : dim
                    ? "text-foreground/30 hover:bg-foreground/5"
                    : "bg-foreground/5 text-foreground/60 hover:bg-foreground/10 hover:text-foreground"
              }`}
            >
              {r.p.title}
              <span
                className={`rounded-full px-1.5 text-[10px] tabular-nums ${
                  isActive ? "bg-white/25 text-white" : "bg-foreground/10 text-foreground/50"
                }`}
              >
                {badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active pillar */}
      <section role="tabpanel">
        <div className="mb-5">
          <div className={`mb-2 h-1 w-12 rounded bg-gradient-to-r ${accent.gradient}`} />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <Link href={`/${view.p.slug}`} className="group inline-flex items-center gap-1 text-2xl font-bold tracking-tight">
              {view.p.title}
              <ArrowUpRight className="h-5 w-5 text-foreground/30 transition group-hover:text-foreground/70" />
            </Link>
            <span className="text-sm text-foreground/45">
              {view.p.count} pattern{view.p.count === 1 ? "" : "s"} · {view.p.categories.length} categor
              {view.p.categories.length === 1 ? "y" : "ies"}
              {q ? ` · ${view.matches} match${view.matches === 1 ? "" : "es"}` : ""}
            </span>
          </div>
          {view.p.description && <p className="mt-1 max-w-2xl text-sm text-foreground/55">{view.p.description}</p>}
        </div>

        {view.categories.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {view.categories.map((c) => (
              <CategoryBlock key={c.slug} pillar={view.p.slug} cat={c} expandAll={Boolean(q)} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-black/10 px-5 py-10 text-center text-sm text-foreground/50 dark:border-white/10">
            No matches for &ldquo;{query}&rdquo; in {view.p.title}.
            {withMatches.length > 0 && (
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {withMatches.map((r) => (
                  <button
                    key={r.p.slug}
                    onClick={() => setActive(r.p.slug)}
                    className="rounded-full bg-foreground/5 px-2.5 py-1 text-xs font-medium text-foreground/70 hover:bg-foreground/10"
                  >
                    {r.p.title} <span className="text-foreground/40">{r.matches}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

function CategoryBlock({ pillar, cat, expandAll }: { pillar: string; cat: IndexCat; expandAll: boolean }) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const isOpen = (s: string) => expandAll || open.has(s);
  const toggle = (s: string) =>
    setOpen((prev) => {
      const n = new Set(prev);
      if (n.has(s)) n.delete(s);
      else n.add(s);
      return n;
    });

  return (
    <div className="rounded-2xl border border-black/5 bg-white/40 p-4 backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.03]">
      <div className="mb-3 flex items-center justify-between gap-2">
        <Link href={`/${pillar}/${cat.slug}`} className="group inline-flex items-center gap-1 font-semibold">
          {cat.title}
          <ChevronRight className="h-3.5 w-3.5 text-foreground/30 transition group-hover:translate-x-0.5" />
        </Link>
        <span className="rounded-full bg-foreground/5 px-2 py-0.5 text-xs font-medium text-foreground/50">{cat.count}</span>
      </div>
      <ul className="space-y-0.5">
        {cat.subs.map((s) => {
          const has = s.entries.length > 0;
          const opened = has && isOpen(s.slug);
          return (
            <li key={s.slug}>
              <button
                type="button"
                disabled={!has}
                onClick={() => has && toggle(s.slug)}
                className={`flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-sm ${
                  has ? "hover:bg-foreground/[0.04]" : "cursor-default"
                }`}
              >
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 text-foreground/30 transition-transform ${opened ? "rotate-90" : ""} ${has ? "" : "opacity-0"}`}
                />
                <span className={`flex-1 ${has ? "text-foreground/80" : "text-foreground/40"}`}>{s.title}</span>
                <span className="text-xs text-foreground/40">{s.entries.length || "—"}</span>
              </button>
              {opened && (
                <ul className="mb-1 ml-[1.45rem] border-l border-black/5 pl-3 dark:border-white/10">
                  {s.entries.map((e) => (
                    <li key={e.slug}>
                      <Link
                        href={`/design/${e.slug}`}
                        className="block rounded px-2 py-1 text-[13px] text-foreground/60 transition-colors hover:bg-foreground/[0.04] hover:text-foreground"
                      >
                        {e.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
