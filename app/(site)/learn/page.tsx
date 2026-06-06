import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Wand2, BookOpen, GraduationCap, Repeat2, Hammer } from "lucide-react";
import { getGuides, getRewrites, getVocabulary } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Prompt Craft — Learn",
  description:
    "Learn to write precise, terminology-rich prompts for UI. Build sections step-by-step, compose and mix prompts from the library, look up the proper terms, and study vague→precise rewrites.",
};

export default function LearnHubPage() {
  const allGuides = getGuides();
  const guides = allGuides.filter((g) => g.kind === "guide");
  const walkthroughs = allGuides.filter((g) => g.kind === "walkthrough");
  const rewrites = getRewrites();
  const vocab = getVocabulary();

  return (
    <div>
      <div className="mb-1 h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
      <h1 className="text-3xl font-bold tracking-tight">Prompt Craft</h1>
      <p className="mt-2 max-w-2xl text-foreground/60">
        Telling an AI to “make a cool animated hero” gets you mush. The difference between a vague
        wish and a great result is <strong className="text-foreground/80">precise vocabulary</strong> and a
        <strong className="text-foreground/80"> repeatable process</strong>. This is where you learn both —
        the language, and how to take a section from blank page to shipped, prompt by prompt.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <HubCard
          href="/learn/playground"
          icon={<Wand2 className="h-5 w-5" />}
          title="Prompt Playground"
          desc="Pick a surface, mix in real patterns across pillars, name the techniques, set constraints — and watch a strong, copy-ready prompt assemble. Edit it freely."
          cta="Open the builder"
          featured
          span
        />
        <HubCard
          href={walkthroughs[0] ? `/learn/walkthroughs` : "/learn"}
          icon={<Hammer className="h-5 w-5" />}
          title="Build Walkthroughs"
          desc={`${walkthroughs.length} step-by-step builds — take a hero, a pricing section, an animated feature grid, or a full landing page from idea to done, one prompt at a time.`}
          cta="Follow a build"
        />
        <HubCard
          href={guides[0] ? `/learn/guides/${guides[0].slug}` : "/learn"}
          icon={<GraduationCap className="h-5 w-5" />}
          title="Guides"
          desc={`${guides.length} lessons: how to create a prompt from scratch, the anatomy of a great one, talking about motion, mixing patterns, iterating on output, and more.`}
          cta="Start learning"
        />
        <HubCard
          href="/learn/glossary"
          icon={<BookOpen className="h-5 w-5" />}
          title="Glossary"
          desc={`${vocab.length} terms across motion, layout, style, color, type, accessibility, interaction and tech — each with a definition and a phrase you can drop into a prompt.`}
          cta="Browse the vocabulary"
        />
        <HubCard
          href="/learn/rewrites"
          icon={<Repeat2 className="h-5 w-5" />}
          title="Vague → precise"
          desc={`${rewrites.length} worked rewrites that turn weak prompts into terminology-rich ones, with notes on exactly what changed and why.`}
          cta="See the rewrites"
        />
      </div>

      {walkthroughs.length > 0 && (
        <GuideList title="Build walkthroughs" items={walkthroughs} numbered />
      )}
      {guides.length > 0 && <GuideList title="Guides" items={guides} numbered />}
    </div>
  );
}

function GuideList({
  title,
  items,
  numbered,
}: {
  title: string;
  items: { slug: string; title: string; summary: string }[];
  numbered?: boolean;
}) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      <div className="divide-y divide-black/5 rounded-2xl border border-black/10 dark:divide-white/5 dark:border-white/10">
        {items.map((g, i) => (
          <Link
            key={g.slug}
            href={`/learn/guides/${g.slug}`}
            className="group flex items-center gap-4 p-4 transition-colors hover:bg-foreground/[0.02]"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-foreground/5 text-sm font-semibold text-foreground/50">
              {numbered ? i + 1 : "›"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="font-medium group-hover:underline">{g.title}</span>
              <span className="block truncate text-sm text-foreground/55">{g.summary}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-foreground/30 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function HubCard({
  href,
  icon,
  title,
  desc,
  cta,
  featured,
  span,
}: {
  href: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  cta: string;
  featured?: boolean;
  span?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group flex flex-col rounded-2xl border p-5 transition-all hover:-translate-y-0.5 hover:shadow-xl ${
        span ? "sm:col-span-2" : ""
      } ${
        featured
          ? "border-indigo-500/30 bg-gradient-to-br from-indigo-500/[0.06] to-fuchsia-500/[0.06]"
          : "border-black/10 dark:border-white/10"
      }`}
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500">{icon}</span>
      <h3 className="mt-3 font-semibold tracking-tight">{title}</h3>
      <p className="mt-1 flex-1 text-sm text-foreground/60">{desc}</p>
      <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-500">
        {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
