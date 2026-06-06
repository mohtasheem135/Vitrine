"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Search } from "lucide-react";
import { DesignCard } from "./design-card";
import type { DesignCard as DesignCardData } from "@/lib/content";

type PillarLite = { slug: string; title: string };

export function BrowseExplorer({
  designs,
  pillars,
}: {
  designs: DesignCardData[];
  pillars: PillarLite[];
}) {
  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<string | null>(null);

  const fuse = useMemo(
    () =>
      new Fuse(designs, {
        threshold: 0.38,
        keys: ["title", "summary", "tags", "subcategory", "category", "stack"],
      }),
    [designs]
  );

  const results = useMemo(() => {
    let list = query.trim() ? fuse.search(query).map((r) => r.item) : designs;
    if (pillar) list = list.filter((d) => d.pillar === pillar);
    return list;
  }, [query, pillar, fuse, designs]);

  return (
    <div>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/40" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search designs, effects, animations…"
          className="w-full rounded-full border border-black/10 bg-foreground/[0.03] py-3 pl-11 pr-4 text-sm outline-none transition-colors focus:border-foreground/30 dark:border-white/10"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <FilterChip active={pillar === null} onClick={() => setPillar(null)}>
          All
        </FilterChip>
        {pillars.map((p) => (
          <FilterChip key={p.slug} active={pillar === p.slug} onClick={() => setPillar(p.slug)}>
            {p.title}
          </FilterChip>
        ))}
      </div>

      <p className="mt-6 text-xs text-foreground/40">
        {results.length} design{results.length === 1 ? "" : "s"}
      </p>

      <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((d) => (
          <DesignCard key={d.slug} design={d} />
        ))}
      </div>

      {results.length === 0 && (
        <div className="mt-16 text-center text-sm text-foreground/40">
          No designs match — try a different search.
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? "border-transparent bg-foreground text-background"
          : "border-black/10 text-foreground/60 hover:text-foreground dark:border-white/10"
      }`}
    >
      {children}
    </button>
  );
}
