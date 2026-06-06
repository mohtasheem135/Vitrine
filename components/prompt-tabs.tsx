"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { Prompt } from "@/lib/schema";
import { TOOL_LABELS, VARIANT_LABELS } from "@/lib/theme";

export function PromptTabs({ prompts }: { prompts: Prompt[] }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const current = prompts[active];

  async function copy() {
    try {
      await navigator.clipboard.writeText(current.body);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10">
      <div className="flex flex-wrap gap-1 border-b border-black/10 bg-foreground/[0.02] p-2 dark:border-white/10">
        {prompts.map((p, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              i === active
                ? "bg-foreground text-background"
                : "text-foreground/60 hover:bg-foreground/5"
            }`}
          >
            {TOOL_LABELS[p.tool] ?? p.tool}
            <span className="opacity-60"> · {VARIANT_LABELS[p.variant] ?? p.variant}</span>
          </button>
        ))}
      </div>

      <div className="relative">
        <button
          onClick={copy}
          className="absolute right-3 top-3 flex items-center gap-1.5 rounded-lg border border-black/10 bg-background px-2.5 py-1.5 text-xs font-medium transition-colors hover:bg-foreground/5 dark:border-white/15"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
        <pre className="max-h-96 overflow-auto whitespace-pre-wrap p-5 pr-24 text-sm leading-relaxed text-foreground/80">
          {current.body}
        </pre>
      </div>
    </div>
  );
}
