import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, ArrowRight } from "lucide-react";
import { DesignCard } from "@/components/design-card";
import { CategoryNav } from "@/components/category-nav";
import {
  getDesignsByCategory,
  getDesignsByPillar,
  getPillar,
  getPillars,
} from "@/lib/content";
import { pillarAccent } from "@/lib/theme";

/** Columns in the shelf row. When a category overflows, the last slot becomes
 *  the "View all" tile, so an overflowing shelf shows SHELF-1 cards + the tile. */
const SHELF = 3;

export function generateStaticParams() {
  return getPillars().map((p) => ({ pillar: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pillar: string }>;
}): Promise<Metadata> {
  const { pillar } = await params;
  const p = getPillar(pillar);
  return { title: p?.title ?? "Pillar", description: p?.description };
}

export default async function PillarPage({
  params,
}: {
  params: Promise<{ pillar: string }>;
}) {
  const { pillar } = await params;
  const p = getPillar(pillar);
  if (!p) notFound();
  const accent = pillarAccent(p.slug);
  const allInPillar = getDesignsByPillar(p.slug);

  // Build per-category data once (count + the shelf slice shown inline).
  const cats = p.categories.map((c) => {
    const designs = getDesignsByCategory(p.slug, c.slug);
    // Overflowing shelves reserve the last column for the "View all" tile.
    const shelf = designs.length > SHELF ? designs.slice(0, SHELF - 1) : designs;
    return { c, designs, shelf };
  });
  const navItems = cats
    .filter((x) => x.designs.length > 0)
    .map((x) => ({ slug: x.c.slug, title: x.c.title, count: x.designs.length }));

  return (
    <div>
      <nav className="mb-6 flex items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground/80">{p.title}</span>
      </nav>

      <div className={`mb-1 h-1 w-16 rounded bg-gradient-to-r ${accent.gradient}`} />
      <h1 className="text-3xl font-bold tracking-tight">{p.title}</h1>
      {p.description && <p className="mt-2 max-w-2xl text-foreground/60">{p.description}</p>}
      <p className="mt-2 text-sm text-foreground/40">
        {allInPillar.length} design{allInPillar.length === 1 ? "" : "s"} · {p.categories.length} categories
      </p>

      {navItems.length > 1 && (
        <div className="mt-8">
          <CategoryNav items={navItems} />
        </div>
      )}

      <div className={`${navItems.length > 1 ? "" : "mt-10"} space-y-14`}>
        {cats.map(({ c, designs, shelf }) => {
          const more = designs.length - shelf.length;
          return (
            <section key={c.slug} id={`cat-${c.slug}`} className="scroll-mt-24">
              <div className="mb-4 flex items-end justify-between gap-4">
                <Link href={`/${p.slug}/${c.slug}`} className="group inline-flex items-center gap-1.5">
                  <h2 className="text-lg font-semibold group-hover:underline">{c.title}</h2>
                  <ChevronRight className="h-4 w-4 text-foreground/30 transition-transform group-hover:translate-x-0.5" />
                </Link>
                {designs.length > 0 && (
                  <Link
                    href={`/${p.slug}/${c.slug}`}
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-foreground/50 hover:text-foreground"
                  >
                    View all {designs.length}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>

              {designs.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {shelf.map((d) => (
                    <DesignCard key={d.slug} design={d} />
                  ))}
                  {more > 0 && (
                    <Link
                      href={`/${p.slug}/${c.slug}`}
                      className="group flex min-h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-black/15 text-center transition-colors hover:border-black/30 hover:bg-foreground/[0.02] dark:border-white/15 dark:hover:border-white/30"
                    >
                      <span className="text-2xl font-semibold text-foreground/70">+{more}</span>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-foreground/50 group-hover:text-foreground">
                        View all {designs.length} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-black/10 p-5 text-sm text-foreground/40 dark:border-white/10">
                  <span className="text-foreground/60">{c.subcategories.length} subcategories</span> mapped —
                  no designs added yet.{" "}
                  <span className="text-foreground/45">
                    {c.subcategories.map((s) => s.title).join(" · ")}
                  </span>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
