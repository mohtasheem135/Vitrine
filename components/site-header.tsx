import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-background/80 backdrop-blur-xl dark:border-white/10">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          Vitrine
        </Link>
        <nav className="flex items-center gap-4 text-sm text-foreground/60">
          <Link href="/" className="transition-colors hover:text-foreground">Browse</Link>
          <Link href="/index" className="transition-colors hover:text-foreground">Index</Link>
          <Link href="/guide" className="transition-colors hover:text-foreground">Guide</Link>
          <Link href="/learn" className="transition-colors hover:text-foreground">Learn</Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-foreground/50">
        Vitrine — a curated repository of UI patterns + AI prompts to recreate them.
      </div>
    </footer>
  );
}
