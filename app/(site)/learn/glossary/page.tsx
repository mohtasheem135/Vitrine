import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { getVocabulary } from "@/lib/learn";
import { GlossaryExplorer } from "@/components/glossary-explorer";

export const metadata: Metadata = {
  title: "Glossary — Prompt Craft",
  description: "The proper terminology for UI prompts — motion, layout, style, color, typography, accessibility and tech — each with a definition and example usage.",
};

export default function GlossaryPage() {
  const vocab = getVocabulary();
  return (
    <div>
      <nav className="mb-6 flex items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/learn" className="hover:text-foreground">Prompt Craft</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground/80">Glossary</span>
      </nav>

      <div className="mb-1 h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
      <h1 className="text-3xl font-bold tracking-tight">Glossary</h1>
      <p className="mt-2 max-w-2xl text-foreground/60">
        The words that make a prompt precise. Each term has a plain definition and a phrase you can
        drop straight into a prompt. {vocab.length} terms and counting.
      </p>

      <div className="mt-8">
        <GlossaryExplorer vocab={vocab} />
      </div>
    </div>
  );
}
