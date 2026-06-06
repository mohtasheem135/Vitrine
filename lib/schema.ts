import { z } from "zod";

/**
 * Single source of truth for the shape of all content.
 * Frontmatter that violates these schemas FAILS THE BUILD — that is the safety net.
 * Keep `docs/data-schema.md` in sync with any change here (see CLAUDE.md doc-sync rule).
 */

export const AI_TOOLS = ["claude", "chatgpt", "gemini", "v0", "cursor", "lovable", "generic"] as const;
export const PROMPT_VARIANTS = ["minimal", "detailed", "production", "remix"] as const;
export const DIFFICULTIES = ["beginner", "intermediate", "advanced"] as const;

export const promptSchema = z.object({
  tool: z.enum(AI_TOOLS),
  variant: z.enum(PROMPT_VARIANTS),
  body: z.string().min(1),
});

export const designFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  pillar: z.string().min(1),
  category: z.string().min(1),
  subcategory: z.string().min(1),
  tags: z.array(z.string()).default([]),
  summary: z.string().min(1),
  difficulty: z.enum(DIFFICULTIES).default("intermediate"),
  stack: z.array(z.string()).default([]),
  preview: z.string().optional(),
  images: z
    .object({
      cover: z.string().optional(),
      gallery: z.array(z.string()).default([]),
    })
    .default({ gallery: [] }),
  whatItIs: z.string().optional(),
  whereToUse: z.array(z.string()).default([]),
  whenNotToUse: z.array(z.string()).default([]),
  related: z.array(z.string()).default([]),
  credit: z.string().optional(),
  prompts: z.array(promptSchema).min(1),
});

export const subcategorySchema = z.object({
  slug: z.string(),
  title: z.string(),
});

export const categorySchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string().optional(),
  subcategories: z.array(subcategorySchema).default([]),
});

export const pillarSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string().optional(),
  categories: z.array(categorySchema).default([]),
});

export const taxonomySchema = z.object({
  version: z.number().optional(),
  pillars: z.array(pillarSchema),
});

export type AiTool = (typeof AI_TOOLS)[number];
export type PromptVariant = (typeof PROMPT_VARIANTS)[number];
export type Difficulty = (typeof DIFFICULTIES)[number];
export type Prompt = z.infer<typeof promptSchema>;
export type DesignFrontmatter = z.infer<typeof designFrontmatterSchema>;
export type Subcategory = z.infer<typeof subcategorySchema>;
export type Category = z.infer<typeof categorySchema>;
export type Pillar = z.infer<typeof pillarSchema>;
export type Taxonomy = z.infer<typeof taxonomySchema>;

/** A fully-loaded design: validated frontmatter + raw MDX body. */
export type Design = DesignFrontmatter & { body: string };

/* ------------------------------------------------------------------ */
/* Learn / Prompt Craft                                                */
/* ------------------------------------------------------------------ */

/** Vocabulary domains — the buckets the glossary + playground slots use. */
export const LEARN_DOMAINS = [
  "motion",
  "layout",
  "style",
  "color-effects",
  "typography",
  "interaction",
  "content",
  "accessibility",
  "tech",
  "quality",
] as const;
export type LearnDomain = (typeof LEARN_DOMAINS)[number];

/** One glossary term — a piece of "proper terminology" for prompts. */
export const vocabTermSchema = z.object({
  slug: z.string().min(1),
  term: z.string().min(1),
  domain: z.enum(LEARN_DOMAINS),
  definition: z.string().min(1),
  example: z.string().min(1), // a phrase showing the term used in a prompt
  aka: z.array(z.string()).default([]),
});
export const vocabularySchema = z.object({ terms: z.array(vocabTermSchema).min(1) });

/** A preset that pre-loads the playground with a surface + ingredient slugs. */
export const recipeSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  goal: z.string().min(1),
  surface: z.string().min(1),
  ingredients: z.array(z.string()).default([]), // design slugs
  terms: z.array(z.string()).default([]), // vocab slugs
  modifiers: z.array(z.string()).default([]),
  note: z.string().optional(),
});
export const recipesSchema = z.object({ recipes: z.array(recipeSchema).min(1) });

/** A worked vague→precise rewrite example. */
export const rewriteSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  goal: z.string().min(1),
  vague: z.string().min(1),
  precise: z.string().min(1),
  notes: z.array(z.string()).default([]),
});
export const rewritesSchema = z.object({ rewrites: z.array(rewriteSchema).min(1) });

/** A learning guide (MDX) frontmatter. `kind` splits concept guides from
 *  step-by-step build walkthroughs (both share the same MDX pipeline). */
export const guideFrontmatterSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: z.string().min(1),
  kind: z.enum(["guide", "walkthrough"]).default("guide"),
  order: z.number().default(99),
  tags: z.array(z.string()).default([]),
});

export type VocabTerm = z.infer<typeof vocabTermSchema>;
export type Recipe = z.infer<typeof recipeSchema>;
export type Rewrite = z.infer<typeof rewriteSchema>;
export type GuideFrontmatter = z.infer<typeof guideFrontmatterSchema>;
export type Guide = GuideFrontmatter & { body: string };
