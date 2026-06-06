import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  taxonomySchema,
  designFrontmatterSchema,
  type Taxonomy,
  type Pillar,
  type Category,
  type Design,
} from "./schema";

/**
 * THE DATA-ACCESS SEAM.
 *
 * Every page reads content ONLY through the functions in this file — never from
 * the filesystem directly. Today the source is local MDX + JSON. To move to a
 * CMS/DB later (Keystatic, Supabase, ...), swap the internals of these functions
 * and the rest of the app does not change. See docs/architecture.md.
 */

const CONTENT_DIR = path.join(process.cwd(), "content");
const DESIGNS_DIR = path.join(CONTENT_DIR, "designs");

// ---- Taxonomy -------------------------------------------------------------

let _taxonomy: Taxonomy | null = null;

export function getTaxonomy(): Taxonomy {
  if (_taxonomy) return _taxonomy;
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "taxonomy.json"), "utf8");
  _taxonomy = taxonomySchema.parse(JSON.parse(raw));
  return _taxonomy;
}

export function getPillars(): Pillar[] {
  return getTaxonomy().pillars;
}

export function getPillar(slug: string): Pillar | undefined {
  return getPillars().find((p) => p.slug === slug);
}

export function getCategory(
  pillarSlug: string,
  categorySlug: string
): { pillar: Pillar; category: Category } | undefined {
  const pillar = getPillar(pillarSlug);
  const category = pillar?.categories.find((c) => c.slug === categorySlug);
  if (!pillar || !category) return undefined;
  return { pillar, category };
}

// ---- Designs --------------------------------------------------------------

let _designs: Design[] | null = null;

function walkMdx(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMdx(full));
    else if (entry.isFile() && entry.name.endsWith(".mdx")) out.push(full);
  }
  return out;
}

function loadDesigns(): Design[] {
  if (_designs) return _designs;
  const files = walkMdx(DESIGNS_DIR);
  const designs: Design[] = [];
  const seen = new Set<string>();

  for (const file of files) {
    const rel = path.relative(DESIGNS_DIR, file);
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    const parsed = designFrontmatterSchema.safeParse(data);
    if (!parsed.success) {
      // Fail loudly so a malformed entry breaks the build instead of shipping.
      throw new Error(
        `Invalid design frontmatter in content/designs/${rel}:\n` +
          JSON.stringify(parsed.error.format(), null, 2)
      );
    }
    if (seen.has(parsed.data.slug)) {
      throw new Error(`Duplicate design slug "${parsed.data.slug}" (in ${rel})`);
    }
    seen.add(parsed.data.slug);
    designs.push({ ...parsed.data, body: content.trim() });
  }

  designs.sort((a, b) => a.title.localeCompare(b.title));
  _designs = designs;
  return designs;
}

export function getAllDesigns(): Design[] {
  return loadDesigns();
}

export function getDesign(slug: string): Design | undefined {
  return loadDesigns().find((d) => d.slug === slug);
}

export function getAllDesignSlugs(): string[] {
  return loadDesigns().map((d) => d.slug);
}

export function getDesignsByPillar(pillarSlug: string): Design[] {
  return loadDesigns().filter((d) => d.pillar === pillarSlug);
}

export function getDesignsByCategory(
  pillarSlug: string,
  categorySlug: string
): Design[] {
  return loadDesigns().filter(
    (d) => d.pillar === pillarSlug && d.category === categorySlug
  );
}

export function getRelatedDesigns(slug: string): Design[] {
  const design = getDesign(slug);
  if (!design) return [];
  const all = loadDesigns();
  const explicit = design.related
    .map((s) => all.find((d) => d.slug === s))
    .filter((d): d is Design => Boolean(d));
  if (explicit.length) return explicit;
  // Fallback: same category, excluding self.
  return all
    .filter(
      (d) =>
        d.slug !== slug &&
        d.pillar === design.pillar &&
        d.category === design.category
    )
    .slice(0, 4);
}

/** Lightweight payload for client-side search/browse (no MDX body). */
export type DesignCard = Omit<Design, "body">;

export function getDesignCards(): DesignCard[] {
  return loadDesigns().map(({ body: _body, ...rest }) => rest);
}

/** Count of designs per pillar slug — for browse badges. */
export function getDesignCountsByPillar(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const d of loadDesigns()) counts[d.pillar] = (counts[d.pillar] ?? 0) + 1;
  return counts;
}
