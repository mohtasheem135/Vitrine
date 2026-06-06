import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { DesignCard } from "@/components/design-card";
import { getCategory, getDesignsByCategory, getPillars } from "@/lib/content";

export function generateStaticParams() {
  return getPillars().flatMap((p) =>
    p.categories.map((c) => ({ pillar: p.slug, category: c.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pillar: string; category: string }>;
}): Promise<Metadata> {
  const { pillar, category } = await params;
  const found = getCategory(pillar, category);
  return { title: found ? `${found.category.title} — ${found.pillar.title}` : "Category" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ pillar: string; category: string }>;
}) {
  const { pillar, category } = await params;
  const found = getCategory(pillar, category);
  if (!found) notFound();
  const { pillar: p, category: c } = found;
  const designs = getDesignsByCategory(p.slug, c.slug);

  return (
    <div>
      <nav className="mb-6 flex items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/${p.slug}`} className="hover:text-foreground">{p.title}</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground/80">{c.title}</span>
      </nav>

      <h1 className="text-3xl font-bold tracking-tight">{c.title}</h1>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {c.subcategories.map((s) => (
          <span key={s.slug} className="rounded-full bg-foreground/5 px-2.5 py-1 text-xs text-foreground/55">
            {s.title}
          </span>
        ))}
      </div>

      {designs.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {designs.map((d) => (
            <DesignCard key={d.slug} design={d} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-black/10 p-8 text-center text-sm text-foreground/40 dark:border-white/10">
          No designs in this category yet.
        </div>
      )}
    </div>
  );
}
