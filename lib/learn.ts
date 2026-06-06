import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  vocabularySchema,
  recipesSchema,
  rewritesSchema,
  guideFrontmatterSchema,
  type VocabTerm,
  type Recipe,
  type Rewrite,
  type Guide,
} from "./schema";

/**
 * Data-access seam for the Learn / Prompt Craft area. Like `lib/content.ts`,
 * pages read learning content ONLY through here. Invalid JSON/frontmatter throws
 * and fails the build (the safety net). See docs/learn-system.md.
 */

const LEARN_DIR = path.join(process.cwd(), "content", "learn");

function readJson(file: string): unknown {
  return JSON.parse(fs.readFileSync(path.join(LEARN_DIR, file), "utf8"));
}

let _vocab: VocabTerm[] | null = null;
export function getVocabulary(): VocabTerm[] {
  if (!_vocab) {
    _vocab = vocabularySchema.parse(readJson("vocabulary.json")).terms;
    const seen = new Set<string>();
    for (const t of _vocab) {
      if (seen.has(t.slug)) throw new Error(`Duplicate vocab slug: ${t.slug}`);
      seen.add(t.slug);
    }
  }
  return _vocab;
}

let _recipes: Recipe[] | null = null;
export function getRecipes(): Recipe[] {
  if (!_recipes) _recipes = recipesSchema.parse(readJson("recipes.json")).recipes;
  return _recipes;
}

let _rewrites: Rewrite[] | null = null;
export function getRewrites(): Rewrite[] {
  if (!_rewrites) _rewrites = rewritesSchema.parse(readJson("rewrites.json")).rewrites;
  return _rewrites;
}

let _guides: Guide[] | null = null;
export function getGuides(): Guide[] {
  if (!_guides) {
    const dir = path.join(LEARN_DIR, "guides");
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")) : [];
    const seen = new Set<string>();
    _guides = files
      .map((f) => {
        const raw = fs.readFileSync(path.join(dir, f), "utf8");
        const { data, content } = matter(raw);
        const fm = guideFrontmatterSchema.parse(data);
        if (seen.has(fm.slug)) throw new Error(`Duplicate guide slug: ${fm.slug}`);
        seen.add(fm.slug);
        return { ...fm, body: content };
      })
      .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
  }
  return _guides;
}

export function getGuide(slug: string): Guide | undefined {
  return getGuides().find((g) => g.slug === slug);
}
