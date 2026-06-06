import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ArrowRight, Hammer } from "lucide-react";
import { getGuides } from "@/lib/learn";

export const metadata: Metadata = {
  title: "Build Walkthroughs — Prompt Craft",
  description: "Step-by-step builds: take a section from idea to done, one prompt at a time, with what to check and how to refine at each step.",
};

export default function WalkthroughsPage() {
  const walkthroughs = getGuides().filter((g) => g.kind === "walkthrough");
  return (
    <div>
      <nav className="mb-6 flex items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/learn" className="hover:text-foreground">Prompt Craft</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground/80">Walkthroughs</span>
      </nav>

      <div className="mb-1 h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
      <h1 className="text-3xl font-bold tracking-tight">Build Walkthroughs</h1>
      <p className="mt-2 max-w-2xl text-foreground/60">
        The whole point: not just <em>what</em> to write, but <em>how to actually build</em>. Each
        walkthrough takes one section from a blank page to shipped — showing the prompt at every
        step, what you get back, what to check, and how to refine it.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {walkthroughs.map((w) => (
          <Link
            key={w.slug}
            href={`/learn/guides/${w.slug}`}
            className="group flex flex-col rounded-2xl border border-black/10 p-5 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-xl dark:border-white/10"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-500/10 text-indigo-500">
              <Hammer className="h-5 w-5" />
            </span>
            <h2 className="mt-3 font-semibold tracking-tight">{w.title}</h2>
            <p className="mt-1 flex-1 text-sm text-foreground/60">{w.summary}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-500">
              Start build <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
