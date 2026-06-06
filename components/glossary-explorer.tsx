"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { VocabTerm } from "@/lib/schema";

const DOMAIN_LABEL: Record<string, string> = {
  motion: "Motion",
  layout: "Layout",
  style: "Style",
  "color-effects": "Color & effects",
  typography: "Typography",
  interaction: "Interaction",
  content: "Content & UX",
  accessibility: "Accessibility",
  tech: "Tech",
  quality: "Quality",
};

function cx(...a: (string | false | undefined)[]) {
  return a.filter(Boolean).join(" ");
}

export function GlossaryExplorer({ vocab }: { vocab: VocabTerm[] }) {
  const [q, setQ] = useState("");
  const [domain, setDomain] = useState<string>("all");

  const domains = useMemo(() => Array.from(new Set(vocab.map((v) => v.domain))), [vocab]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return vocab
      .filter((v) => (domain === "all" ? true : v.domain === domain))
      .filter((v) =>
        !query
          ? true
          : v.term.toLowerCase().includes(query) ||
            v.definition.toLowerCase().includes(query) ||
            v.example.toLowerCase().includes(query) ||
            v.aka.some((a) => a.toLowerCase().includes(query))
      );
  }, [vocab, q, domain]);

  return (
    <div>
      <div className="mb-4 flex items-center gap-2 rounded-xl border border-black/10 px-3 dark:border-white/15">
        <Search className="h-4 w-4 text-foreground/40" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search terms — easing, stagger, contrast, aria…"
          className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-foreground/40"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-1.5">
        <Pill active={domain === "all"} onClick={() => setDomain("all")}>All ({vocab.length})</Pill>
        {domains.map((d) => (
          <Pill key={d} active={domain === d} onClick={() => setDomain(d)}>
            {DOMAIN_LABEL[d] ?? d}
          </Pill>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {filtered.map((v) => (
          <div key={v.slug} className="rounded-xl border border-black/10 bg-background p-4 dark:border-white/10">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-semibold tracking-tight">{v.term}</h3>
              <span className="shrink-0 rounded-full bg-foreground/5 px-2 py-0.5 text-[10px] font-medium text-foreground/50">{DOMAIN_LABEL[v.domain] ?? v.domain}</span>
            </div>
            {v.aka.length > 0 && <p className="mt-0.5 text-xs text-foreground/40">aka {v.aka.join(", ")}</p>}
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">{v.definition}</p>
            <p className="mt-2 border-l-2 border-indigo-400/60 pl-2.5 font-mono text-xs leading-relaxed text-foreground/55">
              “{v.example}”
            </p>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p className="py-12 text-center text-sm text-foreground/40">No terms match “{q}”.</p>}
    </div>
  );
}

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
        active ? "bg-foreground text-background" : "bg-foreground/5 text-foreground/60 hover:bg-foreground/10"
      )}
    >
      {children}
    </button>
  );
}
