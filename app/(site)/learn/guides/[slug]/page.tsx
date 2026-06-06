import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import { getGuide, getGuides } from "@/lib/learn";
import { renderMdx } from "@/components/mdx-content";

export function generateStaticParams() {
  return getGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  return { title: g ? `${g.title} — Prompt Craft` : "Guide", description: g?.summary };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const peers = getGuides().filter((g) => g.kind === guide.kind);
  const idx = peers.findIndex((g) => g.slug === slug);
  const prev = peers[idx - 1];
  const next = peers[idx + 1];
  const body = await renderMdx(guide.body);
  const isWalk = guide.kind === "walkthrough";
  const sectionHref = isWalk ? "/learn/walkthroughs" : "/learn";
  const sectionLabel = isWalk ? "Walkthroughs" : "Prompt Craft";
  const kindLabel = isWalk ? "Walkthrough" : "Guide";

  return (
    <div className="mx-auto max-w-3xl">
      <nav className="mb-6 flex items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/learn" className="hover:text-foreground">Prompt Craft</Link>
        <ChevronRight className="h-3 w-3" />
        {isWalk && (
          <>
            <Link href={sectionHref} className="hover:text-foreground">{sectionLabel}</Link>
            <ChevronRight className="h-3 w-3" />
          </>
        )}
        <span className="text-foreground/80">{guide.title}</span>
      </nav>

      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">
        {kindLabel} {idx + 1} of {peers.length}
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight">{guide.title}</h1>
      <p className="mt-2 text-foreground/60">{guide.summary}</p>

      <article className="mt-8">{body}</article>

      <div className="mt-12 grid gap-3 border-t border-black/10 pt-6 sm:grid-cols-2 dark:border-white/10">
        {prev ? (
          <Link href={`/learn/guides/${prev.slug}`} className="group flex flex-col rounded-xl border border-black/10 p-4 transition-colors hover:border-indigo-400 dark:border-white/10">
            <span className="flex items-center gap-1 text-xs text-foreground/45"><ArrowLeft className="h-3 w-3" /> Previous</span>
            <span className="mt-1 font-medium group-hover:text-indigo-500">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/learn/guides/${next.slug}`} className="group flex flex-col rounded-xl border border-black/10 p-4 text-right transition-colors hover:border-indigo-400 dark:border-white/10">
            <span className="flex items-center justify-end gap-1 text-xs text-foreground/45">Next <ArrowRight className="h-3 w-3" /></span>
            <span className="mt-1 font-medium group-hover:text-indigo-500">{next.title}</span>
          </Link>
        )}
      </div>
    </div>
  );
}
