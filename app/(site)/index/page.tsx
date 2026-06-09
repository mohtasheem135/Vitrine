import type { Metadata } from "next";
import { getDesignCards, getPillars } from "@/lib/content";
import { IndexExplorer, type IndexPillar } from "@/components/index-explorer";

export const metadata: Metadata = {
  title: "Index",
  description: "The full map of Vitrine — every pillar, category, and subcategory in one place.",
};

export default function IndexPage() {
  const pillars = getPillars();
  const cards = getDesignCards();

  // Group entries by pillar/category/subcategory once.
  const byKey = new Map<string, { slug: string; title: string }[]>();
  const catCount = new Map<string, number>();
  const pillarCount = new Map<string, number>();
  for (const d of cards) {
    const k = `${d.pillar}/${d.category}/${d.subcategory}`;
    (byKey.get(k) ?? byKey.set(k, []).get(k)!).push({ slug: d.slug, title: d.title });
    catCount.set(`${d.pillar}/${d.category}`, (catCount.get(`${d.pillar}/${d.category}`) ?? 0) + 1);
    pillarCount.set(d.pillar, (pillarCount.get(d.pillar) ?? 0) + 1);
  }
  for (const arr of byKey.values()) arr.sort((a, b) => a.title.localeCompare(b.title));

  const tree: IndexPillar[] = pillars.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description,
    count: pillarCount.get(p.slug) ?? 0,
    categories: p.categories.map((c) => ({
      slug: c.slug,
      title: c.title,
      count: catCount.get(`${p.slug}/${c.slug}`) ?? 0,
      subs: c.subcategories.map((s) => ({
        slug: s.slug,
        title: s.title,
        entries: byKey.get(`${p.slug}/${c.slug}/${s.slug}`) ?? [],
      })),
    })),
  }));

  const totals = {
    patterns: cards.length,
    pillars: pillars.length,
    categories: pillars.reduce((n, p) => n + p.categories.length, 0),
    subcategories: pillars.reduce((n, p) => n + p.categories.reduce((m, c) => m + c.subcategories.length, 0), 0),
  };

  const stats = [
    { label: "patterns", value: totals.patterns },
    { label: "pillars", value: totals.pillars },
    { label: "categories", value: totals.categories },
    { label: "subcategories", value: totals.subcategories },
  ];

  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Index</h1>
        <p className="mt-2 max-w-2xl text-foreground/60">
          The full map of Vitrine — every pillar, category, and subcategory in one place. Pick a
          pillar tab, search to filter, and expand a subcategory to see its entries.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {stats.map((s) => (
            <span
              key={s.label}
              className="inline-flex items-baseline gap-1.5 rounded-full border border-black/10 bg-white/50 px-3 py-1 text-xs text-foreground/60 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06]"
            >
              <strong className="text-sm font-semibold text-foreground">{s.value}</strong> {s.label}
            </span>
          ))}
        </div>
      </header>

      <IndexExplorer tree={tree} />
    </div>
  );
}
