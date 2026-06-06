import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrowseExplorer } from "@/components/browse-explorer";
import { getDesignCards, getDesignCountsByPillar, getPillars } from "@/lib/content";

export default function HomePage() {
  const designs = getDesignCards();
  const pillars = getPillars();
  const counts = getDesignCountsByPillar();

  return (
    <div className="relative">
      {/* Dot Grid Background (dogfooding the pattern) — fixed, vignetted, theme-agnostic */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(127,127,127,0.20) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "radial-gradient(ellipse at 50% 28%, black, transparent 72%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 28%, black, transparent 72%)",
        }}
      />
      {/* Soft color glows so the glass cards have something to frost */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-indigo-500/25 blur-[110px]" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-fuchsia-500/25 blur-[110px]" />
        <div className="absolute bottom-10 left-1/4 h-96 w-[36rem] rounded-full bg-cyan-400/15 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-80 w-96 rounded-full bg-violet-500/20 blur-[120px]" />
      </div>

      <section className="py-8 text-center sm:py-12">
        <span className="inline-flex items-center rounded-full border border-black/10 bg-white/50 px-3 py-1 text-xs text-foreground/60 backdrop-blur-md dark:border-white/15 dark:bg-white/[0.06]">
          {designs.length} patterns · {pillars.length} pillars
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl text-balance text-4xl font-extrabold tracking-tight sm:text-5xl">
          Browse every UI pattern.{" "}
          <span className="bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
            Recreate any with AI.
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-foreground/60">
          A curated repository of UI designs, animations, effects, and architecture —
          each with a live preview and ready-to-copy prompts for Claude, ChatGPT &amp; Gemini.
        </p>
      </section>

      {/* Pillar overview */}
      <section className="mb-12">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {pillars.map((p) => (
            <Link
              key={p.slug}
              href={`/${p.slug}`}
              className="group rounded-2xl border border-white/20 bg-white/10 p-5 shadow-xl backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/15"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold leading-tight text-foreground">{p.title}</h3>
                <ArrowRight className="h-3.5 w-3.5 text-foreground/50 transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="mt-1 text-xs text-foreground/60">
                {counts[p.slug] ?? 0} design{(counts[p.slug] ?? 0) === 1 ? "" : "s"} · {p.categories.length} categories
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-5 text-lg font-semibold">Explore designs</h2>
        <BrowseExplorer
          designs={designs}
          pillars={pillars.map((p) => ({ slug: p.slug, title: p.title }))}
        />
      </section>
    </div>
  );
}
