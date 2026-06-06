import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { getDesignCards } from "@/lib/content";
import { getVocabulary, getRecipes } from "@/lib/learn";
import { PromptPlayground, type Ingredient } from "@/components/prompt-playground";

export const metadata: Metadata = {
  title: "Prompt Playground — Learn",
  description: "Compose, mix and refine a strong UI prompt from the library's patterns and vocabulary, then copy it into your AI tool.",
};

export default function PlaygroundPage() {
  const designs: Ingredient[] = getDesignCards().map((d) => ({
    slug: d.slug,
    title: d.title,
    pillar: d.pillar,
    summary: d.summary,
    tags: d.tags,
  }));
  const vocab = getVocabulary();
  const recipes = getRecipes();

  return (
    <div>
      <nav className="mb-6 flex items-center gap-1 text-xs text-foreground/50">
        <Link href="/" className="hover:text-foreground">Browse</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/learn" className="hover:text-foreground">Prompt Craft</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground/80">Playground</span>
      </nav>

      <div className="mb-1 h-1 w-16 rounded bg-gradient-to-r from-indigo-500 to-fuchsia-500" />
      <h1 className="text-3xl font-bold tracking-tight">Prompt Playground</h1>
      <p className="mt-2 max-w-2xl text-foreground/60">
        Build a prompt the way pros do — name the surface, mix in patterns, specify the techniques in
        real terms, and lock the constraints. The strength meter shows what is still vague. Copy it
        into Claude, ChatGPT, v0 or Cursor.
      </p>
      <p className="mt-2 text-sm text-foreground/45">
        New to this? Follow a{" "}
        <Link href="/learn/walkthroughs" className="font-medium text-indigo-500 hover:underline">
          build walkthrough
        </Link>{" "}
        to see the whole process end-to-end.
      </p>

      <div className="mt-8">
        <PromptPlayground designs={designs} vocab={vocab} recipes={recipes} />
      </div>
    </div>
  );
}
