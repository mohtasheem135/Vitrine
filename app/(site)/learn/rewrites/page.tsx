import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ArrowDown } from "lucide-react";
import { getRewrites } from "@/lib/learn";
import { CopyButton } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Vague → Precise — Prompt Craft",
  description: "Worked before/after rewrites that turn weak UI prompts into precise, terminology-rich ones — with notes on exactly what changed.",
};

export default function RewritesPage() {
  const rewrites = getRewrites();
  return (
    <div>
      <nav className="mb-6 flex items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/learn" className="hover:text-foreground">Prompt Craft</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground/80">Vague → Precise</span>
      </nav>

      <div className="mb-1 h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
      <h1 className="text-3xl font-bold tracking-tight">Vague → Precise</h1>
      <p className="mt-2 max-w-2xl text-foreground/60">
        The same request, written two ways. Watch what gets added when you swap mood words for real
        terminology and constraints — that delta is the whole skill.
      </p>

      <div className="mt-8 space-y-8">
        {rewrites.map((r) => (
          <article key={r.slug} className="rounded-2xl border border-black/10 p-5 dark:border-white/10">
            <h2 className="text-lg font-semibold tracking-tight">{r.title}</h2>
            <p className="mt-0.5 text-sm text-foreground/50">{r.goal}</p>

            <div className="mt-4 rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-500">Vague</span>
              <p className="mt-1 text-sm text-foreground/70">“{r.vague}”</p>
            </div>

            <div className="my-2 flex justify-center text-foreground/30">
              <ArrowDown className="h-4 w-4" />
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Precise</span>
                <CopyButton text={r.precise} label="Copy prompt" />
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/80">{r.precise}</p>
            </div>

            {r.notes.length > 0 && (
              <div className="mt-4">
                <span className="text-xs font-semibold text-foreground/55">What changed</span>
                <ul className="mt-1.5 space-y-1">
                  {r.notes.map((n, i) => (
                    <li key={i} className="flex gap-2 text-sm text-foreground/65">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
