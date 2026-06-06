/** Visual accents per pillar — client-safe (no server-only imports). */

export const PILLAR_ACCENTS: Record<string, { gradient: string; chip: string }> = {
  "design-styles": { gradient: "from-rose-500 to-orange-500", chip: "bg-rose-500/10 text-rose-600 dark:text-rose-300" },
  "layout-structure": { gradient: "from-sky-500 to-indigo-500", chip: "bg-sky-500/10 text-sky-600 dark:text-sky-300" },
  components: { gradient: "from-violet-500 to-fuchsia-500", chip: "bg-violet-500/10 text-violet-600 dark:text-violet-300" },
  "sections-blocks": { gradient: "from-blue-500 to-violet-500", chip: "bg-blue-500/10 text-blue-600 dark:text-blue-300" },
  "motion-animation": { gradient: "from-emerald-500 to-teal-500", chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-300" },
  "visual-effects": { gradient: "from-fuchsia-500 to-cyan-400", chip: "bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300" },
  "3d-webgl": { gradient: "from-indigo-500 to-purple-600", chip: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-300" },
  typography: { gradient: "from-slate-700 to-slate-900", chip: "bg-slate-500/10 text-slate-600 dark:text-slate-300" },
  "color-theming": { gradient: "from-amber-500 to-pink-500", chip: "bg-amber-500/10 text-amber-600 dark:text-amber-300" },
  "cursor-interaction": { gradient: "from-cyan-500 to-blue-500", chip: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-300" },
  "page-templates": { gradient: "from-lime-500 to-emerald-500", chip: "bg-lime-500/10 text-lime-700 dark:text-lime-300" },
  "frontend-architecture": { gradient: "from-zinc-600 to-zinc-800", chip: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-300" },
};

export function pillarAccent(slug: string) {
  return PILLAR_ACCENTS[slug] ?? { gradient: "from-slate-500 to-slate-700", chip: "bg-slate-500/10 text-slate-600" };
}

export const DIFFICULTY_LABELS: Record<string, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const TOOL_LABELS: Record<string, string> = {
  claude: "Claude",
  chatgpt: "ChatGPT",
  gemini: "Gemini",
  v0: "v0",
  cursor: "Cursor",
  lovable: "Lovable",
  generic: "Generic",
};

export const VARIANT_LABELS: Record<string, string> = {
  minimal: "Minimal",
  detailed: "Detailed",
  production: "Production",
  remix: "Remix",
};
