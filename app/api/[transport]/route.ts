import { createMcpHandler } from "mcp-handler";
import Fuse from "fuse.js";
import { z } from "zod";
import { AI_TOOLS, PROMPT_VARIANTS } from "@/lib/schema";
import datasetJson from "@/lib/generated/vitrine-dataset.json";

/**
 * Vitrine MCP server — Streamable HTTP, stateless, read-only.
 *
 * Exposes the library's knowledge (taxonomy + every design's write-up + AI
 * prompts) as MCP tools so any agent can pull UI patterns into any project as
 * live context. Data comes from `lib/generated/vitrine-dataset.json`, which is
 * produced at build time by `scripts/gen-llms.js` (see docs/mcp-server.md). We
 * import the generated JSON statically so the dataset is guaranteed to be
 * bundled into the serverless function (a runtime fs read of content/ is
 * unreliable on Vercel).
 *
 * Public endpoint: <site>/api/mcp
 */

// ---- Dataset shape (kept local; avoids TS inferring a giant literal type) ---
type Prompt = { tool: string; variant: string; body: string };
type DatasetDesign = {
  slug: string;
  title: string;
  pillar: string;
  category: string;
  subcategory: string;
  tags: string[];
  summary: string;
  difficulty: string;
  stack: string[];
  whatItIs: string;
  whereToUse: string[];
  whenNotToUse: string[];
  related: string[];
  prompts: Prompt[];
  body: string;
};
type DatasetSub = { slug: string; title: string; patternCount: number };
type DatasetCat = { slug: string; title: string; description: string; patternCount: number; subcategories: DatasetSub[] };
type DatasetPillar = { slug: string; title: string; description: string; patternCount: number; categoryCount: number; categories: DatasetCat[] };
type Dataset = {
  site: string;
  mcpUrl: string;
  counts: { designs: number; pillars: number; categories: number; subcategories: number };
  pillars: DatasetPillar[];
  designs: DatasetDesign[];
};

const dataset = datasetJson as unknown as Dataset;

// ---- Indexes (built once per cold start) -----------------------------------
const bySlug = new Map(dataset.designs.map((d) => [d.slug, d]));
const pillarTitle = new Map(dataset.pillars.map((p) => [p.slug, p.title]));
const catTitle = new Map<string, string>();
const subTitle = new Map<string, string>();
for (const p of dataset.pillars) {
  for (const c of p.categories) {
    catTitle.set(`${p.slug}/${c.slug}`, c.title);
    for (const s of c.subcategories) subTitle.set(`${p.slug}/${c.slug}/${s.slug}`, s.title);
  }
}
const fuse = new Fuse(dataset.designs, {
  keys: [
    { name: "title", weight: 3 },
    { name: "tags", weight: 2 },
    { name: "summary", weight: 1.5 },
    { name: "whatItIs", weight: 1 },
    { name: "slug", weight: 1 },
  ],
  threshold: 0.4,
  ignoreLocation: true,
});

// ---- Formatting helpers ----------------------------------------------------
const json = (data: unknown) => ({ content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] });
const text = (s: string) => ({ content: [{ type: "text" as const, text: s }] });
const fail = (s: string) => ({ content: [{ type: "text" as const, text: s }], isError: true });

function taxonomyPath(d: DatasetDesign) {
  return [
    pillarTitle.get(d.pillar) ?? d.pillar,
    catTitle.get(`${d.pillar}/${d.category}`) ?? d.category,
    subTitle.get(`${d.pillar}/${d.category}/${d.subcategory}`) ?? d.subcategory,
  ].join(" › ");
}

function designMarkdown(d: DatasetDesign): string {
  const lines: string[] = [];
  lines.push(`# ${d.title}`);
  lines.push(`- slug: ${d.slug}`);
  lines.push(`- page: ${dataset.site}/design/${d.slug}`);
  lines.push(`- taxonomy: ${taxonomyPath(d)}`);
  lines.push(`- difficulty: ${d.difficulty}`);
  if (d.stack.length) lines.push(`- stack: ${d.stack.join(", ")}`);
  if (d.tags.length) lines.push(`- tags: ${d.tags.join(", ")}`);
  if (d.related.length) lines.push(`- related: ${d.related.join(", ")}`);
  if (d.summary) lines.push(`\n${d.summary}`);
  if (d.whatItIs) lines.push(`\nWhat it is: ${d.whatItIs}`);
  if (d.whereToUse.length) lines.push(`\nWhere to use:\n${d.whereToUse.map((x) => `- ${x}`).join("\n")}`);
  if (d.whenNotToUse.length) lines.push(`\nWhen not to use:\n${d.whenNotToUse.map((x) => `- ${x}`).join("\n")}`);
  if (d.body) lines.push(`\n${d.body}`);
  if (d.prompts.length) {
    lines.push(`\n## Prompts`);
    for (const p of d.prompts) lines.push(`\n### ${p.tool} · ${p.variant}\n${p.body.trim()}`);
  }
  return lines.join("\n");
}

const handler = createMcpHandler(
  (server) => {
    server.registerTool(
      "list_pillars",
      {
        title: "List pillars",
        description:
          `List the ${dataset.counts.pillars} top-level pillars of the Vitrine UI-pattern library ` +
          `(${dataset.counts.designs} patterns total), each with its description, pattern count, and category count. ` +
          "Start here to see what the library covers, then use browse_taxonomy or search_designs to drill in.",
        inputSchema: {},
      },
      async () =>
        json({
          counts: dataset.counts,
          pillars: dataset.pillars.map((p) => ({
            slug: p.slug,
            title: p.title,
            description: p.description,
            patternCount: p.patternCount,
            categoryCount: p.categoryCount,
          })),
        })
    );

    server.registerTool(
      "browse_taxonomy",
      {
        title: "Browse taxonomy",
        description:
          "Browse the category → subcategory tree (with per-node pattern counts). Pass a pillar slug to scope to " +
          "one pillar, or omit it for the whole tree. Use this to discover what categories exist before searching.",
        inputSchema: { pillar: z.string().optional().describe("Pillar slug, e.g. '3d-webgl'. Omit for the full tree.") },
      },
      async ({ pillar }) => {
        const pillars = pillar ? dataset.pillars.filter((p) => p.slug === pillar) : dataset.pillars;
        if (pillar && pillars.length === 0)
          return fail(`Unknown pillar "${pillar}". Use list_pillars to see valid slugs.`);
        return json(
          pillars.map((p) => ({
            slug: p.slug,
            title: p.title,
            patternCount: p.patternCount,
            categories: p.categories.map((c) => ({
              slug: c.slug,
              title: c.title,
              patternCount: c.patternCount,
              subcategories: c.subcategories.map((s) => ({ slug: s.slug, title: s.title, patternCount: s.patternCount })),
            })),
          }))
        );
      }
    );

    server.registerTool(
      "search_designs",
      {
        title: "Search designs",
        description:
          "Fuzzy-search the library by keyword across titles, tags, summaries, and descriptions. Returns ranked " +
          "matches (slug, title, taxonomy, summary). Follow up with get_design to pull a full write-up + prompts.",
        inputSchema: {
          query: z.string().min(1).describe("Search terms, e.g. 'glass card' or 'parallax scroll'."),
          pillar: z.string().optional().describe("Optional pillar slug to restrict results."),
          limit: z.number().int().min(1).max(50).optional().describe("Max results (default 10)."),
        },
      },
      async ({ query, pillar, limit }) => {
        let hits = fuse.search(query).map((r) => r.item);
        if (pillar) hits = hits.filter((d) => d.pillar === pillar);
        const results = hits.slice(0, limit ?? 10).map((d) => ({
          slug: d.slug,
          title: d.title,
          taxonomy: taxonomyPath(d),
          pillar: d.pillar,
          category: d.category,
          summary: d.summary,
        }));
        return json({ query, count: results.length, results });
      }
    );

    server.registerTool(
      "get_design",
      {
        title: "Get design",
        description:
          "Pull the FULL write-up for one pattern — its explanation, where/when to use it, the build notes/code, " +
          "and every tool-specific AI prompt — as Markdown ready to drop into context. This is the main tool for " +
          "feeding a Vitrine pattern to an agent.",
        inputSchema: { slug: z.string().min(1).describe("Design slug, e.g. 'glass-depth-card' (from search_designs).") },
      },
      async ({ slug }) => {
        const d = bySlug.get(slug);
        if (!d) return fail(`No design with slug "${slug}". Use search_designs to find one.`);
        return text(designMarkdown(d));
      }
    );

    server.registerTool(
      "get_prompts",
      {
        title: "Get prompts",
        description:
          "Return just the ready-to-copy AI prompts for one pattern, optionally filtered by tool and/or variant. " +
          "Use this when you only need the prompt text, not the full write-up.",
        inputSchema: {
          slug: z.string().min(1).describe("Design slug."),
          tool: z.enum(AI_TOOLS).optional().describe("Filter by AI tool (claude, chatgpt, gemini, v0, cursor, lovable, generic)."),
          variant: z.enum(PROMPT_VARIANTS).optional().describe("Filter by variant (minimal, detailed, production, remix)."),
        },
      },
      async ({ slug, tool, variant }) => {
        const d = bySlug.get(slug);
        if (!d) return fail(`No design with slug "${slug}". Use search_designs to find one.`);
        const prompts = d.prompts.filter((p) => (!tool || p.tool === tool) && (!variant || p.variant === variant));
        if (!prompts.length) return fail(`No prompts on "${slug}" match that tool/variant filter.`);
        return json({ slug, title: d.title, prompts });
      }
    );

    server.registerTool(
      "list_designs_by_category",
      {
        title: "List designs by category",
        description:
          "List all patterns in a given pillar + category (slug, title, summary). Use browse_taxonomy first to find " +
          "valid pillar/category slugs.",
        inputSchema: {
          pillar: z.string().min(1).describe("Pillar slug, e.g. 'motion-animation'."),
          category: z.string().min(1).describe("Category slug, e.g. 'transitions'."),
        },
      },
      async ({ pillar, category }) => {
        const list = dataset.designs.filter((d) => d.pillar === pillar && d.category === category);
        if (!list.length) return fail(`No designs in ${pillar}/${category}. Use browse_taxonomy to find valid slugs.`);
        return json({
          pillar,
          category,
          count: list.length,
          designs: list.map((d) => ({ slug: d.slug, title: d.title, subcategory: d.subcategory, summary: d.summary })),
        });
      }
    );
  },
  {
    // Server metadata (advertised in the MCP handshake).
    serverInfo: { name: "vitrine", version: "0.1.0" },
  },
  {
    basePath: "/api", // matches app/api/[transport]/route.ts → public path /api/mcp
    maxDuration: 60,
  }
);

export { handler as GET, handler as POST, handler as DELETE };
