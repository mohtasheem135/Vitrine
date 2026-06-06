import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, Check, X, Sparkles } from "lucide-react";
import { LivePreview } from "@/components/live-preview";
import { PromptTabs } from "@/components/prompt-tabs";
import { renderMdx } from "@/components/mdx-content";
import { DesignCard } from "@/components/design-card";
import {
  getAllDesignSlugs,
  getCategory,
  getDesign,
  getRelatedDesigns,
} from "@/lib/content";
import { DIFFICULTY_LABELS, pillarAccent } from "@/lib/theme";

export function generateStaticParams() {
  return getAllDesignSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = getDesign(slug);
  return { title: d?.title ?? "Design", description: d?.summary };
}

export default async function DesignPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const design = getDesign(slug);
  if (!design) notFound();

  const cat = getCategory(design.pillar, design.category);
  const related = getRelatedDesigns(slug);
  const accent = pillarAccent(design.pillar);
  const body = await renderMdx(design.body);

  return (
    <article>
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href={`/${design.pillar}`} className="hover:text-foreground">
          {cat?.pillar.title ?? design.pillar}
        </Link>
        {cat && (
          <>
            <ChevronRight className="h-3 w-3" />
            <Link href={`/${design.pillar}/${design.category}`} className="hover:text-foreground">
              {cat.category.title}
            </Link>
          </>
        )}
      </nav>

      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{design.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-foreground/65">{design.summary}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${accent.chip}`}>
            {DIFFICULTY_LABELS[design.difficulty]}
          </span>
          {design.stack.map((s) => (
            <span key={s} className="rounded-full bg-foreground/5 px-2.5 py-1 text-xs text-foreground/60">
              {s}
            </span>
          ))}
        </div>
      </header>

      {/* Visual: live preview, image, or gradient placeholder */}
      <section className="mb-10">
        {design.preview ? (
          <LivePreview slug={design.slug} />
        ) : design.images.cover ? (
          <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
            <Image
              src={design.images.cover}
              alt={design.title}
              width={1200}
              height={630}
              className="w-full"
            />
          </div>
        ) : (
          <div className={`grid h-64 place-items-center rounded-2xl bg-gradient-to-br ${accent.gradient}`}>
            <span className="text-2xl font-bold text-white drop-shadow">{design.title}</span>
          </div>
        )}
        {design.images.gallery.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {design.images.gallery.map((src) => (
              <Image key={src} src={src} alt="" width={400} height={300}
                className="rounded-xl border border-black/10 dark:border-white/10" />
            ))}
          </div>
        )}
      </section>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          {/* MDX write-up */}
          {body}

          {/* Prompts */}
          <section className="mt-12">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              <h2 className="text-xl font-semibold tracking-tight">Recreate it with AI</h2>
            </div>
            <p className="mb-4 text-sm text-foreground/55">
              Copy a prompt and paste it into your coding agent. Variants range from a quick
              sketch to a production-ready spec.
            </p>
            <PromptTabs prompts={design.prompts} />
          </section>
        </div>

        {/* Sidebar: where / when */}
        <aside className="space-y-6 lg:sticky lg:top-20 lg:self-start">
          {design.whatItIs && (
            <Box title="What it is">
              <p className="text-sm text-foreground/70">{design.whatItIs}</p>
            </Box>
          )}
          {design.whereToUse.length > 0 && (
            <Box title="Where to use">
              <ul className="space-y-1.5">
                {design.whereToUse.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-foreground/70">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" /> {x}
                  </li>
                ))}
              </ul>
            </Box>
          )}
          {design.whenNotToUse.length > 0 && (
            <Box title="When not to use">
              <ul className="space-y-1.5">
                {design.whenNotToUse.map((x) => (
                  <li key={x} className="flex gap-2 text-sm text-foreground/70">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" /> {x}
                  </li>
                ))}
              </ul>
            </Box>
          )}
          {design.tags.length > 0 && (
            <Box title="Tags">
              <div className="flex flex-wrap gap-1.5">
                {design.tags.map((t) => (
                  <span key={t} className="rounded-full bg-foreground/5 px-2 py-0.5 text-[11px] text-foreground/55">
                    {t}
                  </span>
                ))}
              </div>
            </Box>
          )}
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 text-lg font-semibold">Related</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((d) => (
              <DesignCard key={d.slug} design={d} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-black/10 p-4 dark:border-white/10">
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-foreground/45">
        {title}
      </h3>
      {children}
    </div>
  );
}
