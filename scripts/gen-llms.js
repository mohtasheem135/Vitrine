// Generates the LLM/agent-facing artifacts from the content layer:
//   - public/llms.txt                     concise, linked map (llmstxt.org spec)
//   - public/llms-full.txt                full text of every entry (write-up + prompts)
//   - lib/generated/vitrine-dataset.json  machine dataset consumed by the MCP server
//
// Plain Node (like gen-taxonomy-doc.js). It does NOT import lib/content.ts because
// that module starts with `import "server-only"`, which throws outside Next's
// bundler. Instead it reads taxonomy.json + walks the MDX itself with gray-matter.
//
// Run: node scripts/gen-llms.js   (also wired into predev + prebuild)
const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const root = path.join(__dirname, "..");
const CONTENT_DIR = path.join(root, "content");
const DESIGNS_DIR = path.join(CONTENT_DIR, "designs");

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://vitrine-three-pearl.vercel.app").replace(/\/$/, "");
const MCP_URL = `${SITE_URL}/api/mcp`;

// ---- Load taxonomy + designs ----------------------------------------------

const taxonomy = JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, "taxonomy.json"), "utf8"));

function walkMdx(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkMdx(full));
    else if (entry.isFile() && entry.name.endsWith(".mdx")) out.push(full);
  }
  return out;
}

const asArray = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]);

const designs = walkMdx(DESIGNS_DIR)
  .map((file) => {
    const { data, content } = matter(fs.readFileSync(file, "utf8"));
    return {
      slug: String(data.slug || ""),
      title: String(data.title || data.slug || ""),
      pillar: String(data.pillar || ""),
      category: String(data.category || ""),
      subcategory: String(data.subcategory || ""),
      tags: asArray(data.tags).map(String),
      summary: String(data.summary || ""),
      difficulty: String(data.difficulty || "intermediate"),
      stack: asArray(data.stack).map(String),
      whatItIs: data.whatItIs ? String(data.whatItIs) : "",
      whereToUse: asArray(data.whereToUse).map(String),
      whenNotToUse: asArray(data.whenNotToUse).map(String),
      related: asArray(data.related).map(String),
      prompts: asArray(data.prompts).map((p) => ({
        tool: String(p.tool || ""),
        variant: String(p.variant || ""),
        body: String(p.body || ""),
      })),
      body: content.trim(),
    };
  })
  .filter((d) => d.slug)
  .sort((a, b) => a.title.localeCompare(b.title));

// ---- Lookups + counts ------------------------------------------------------

const pillarTitle = {};
const categoryTitle = {}; // key: `${pillar}/${category}`
const subcategoryTitle = {}; // key: `${pillar}/${category}/${sub}`
for (const p of taxonomy.pillars) {
  pillarTitle[p.slug] = p.title;
  for (const c of p.categories) {
    categoryTitle[`${p.slug}/${c.slug}`] = c.title;
    for (const s of c.subcategories) subcategoryTitle[`${p.slug}/${c.slug}/${s.slug}`] = s.title;
  }
}

const countByPillar = {};
const countByCat = {};
const countBySub = {};
for (const d of designs) {
  countByPillar[d.pillar] = (countByPillar[d.pillar] || 0) + 1;
  countByCat[`${d.pillar}/${d.category}`] = (countByCat[`${d.pillar}/${d.category}`] || 0) + 1;
  countBySub[`${d.pillar}/${d.category}/${d.subcategory}`] =
    (countBySub[`${d.pillar}/${d.category}/${d.subcategory}`] || 0) + 1;
}

const catCount = taxonomy.pillars.reduce((a, p) => a + p.categories.length, 0);
const subCount = taxonomy.pillars.reduce(
  (a, p) => a + p.categories.reduce((b, c) => b + c.subcategories.length, 0),
  0
);

// ---- 1. lib/generated/vitrine-dataset.json --------------------------------

const dataset = {
  site: SITE_URL,
  mcpUrl: MCP_URL,
  counts: { designs: designs.length, pillars: taxonomy.pillars.length, categories: catCount, subcategories: subCount },
  pillars: taxonomy.pillars.map((p) => ({
    slug: p.slug,
    title: p.title,
    description: p.description || "",
    patternCount: countByPillar[p.slug] || 0,
    categoryCount: p.categories.length,
    categories: p.categories.map((c) => ({
      slug: c.slug,
      title: c.title,
      description: c.description || "",
      patternCount: countByCat[`${p.slug}/${c.slug}`] || 0,
      subcategories: c.subcategories.map((s) => ({
        slug: s.slug,
        title: s.title,
        patternCount: countBySub[`${p.slug}/${c.slug}/${s.slug}`] || 0,
      })),
    })),
  })),
  designs,
};

const genDir = path.join(root, "lib", "generated");
fs.mkdirSync(genDir, { recursive: true });
fs.writeFileSync(path.join(genDir, "vitrine-dataset.json"), JSON.stringify(dataset) + "\n");

// ---- 2. public/llms.txt (concise, linked map) -----------------------------

let llms = "";
llms += "# Vitrine\n\n";
llms +=
  `> A curated, content-as-code library of ${designs.length} UI patterns across ` +
  `${taxonomy.pillars.length} pillars / ${catCount} categories / ${subCount} subcategories — ` +
  "each with a write-up, a live preview, and tool-specific AI prompts to recreate it across " +
  "Claude, ChatGPT, Gemini, v0, Cursor, and Lovable.\n\n";
llms +=
  "Vitrine is a knowledge base for building UI with AI agents. Every entry explains what a " +
  "pattern is, where/when to use it, and ships ready-to-copy prompts. Browse the map below, " +
  `read [llms-full.txt](${SITE_URL}/llms-full.txt) for the full text of every entry, or connect ` +
  `the MCP server (below) to pull patterns into any project as live context.\n\n`;

llms += "## Pillars\n\n";
for (const p of taxonomy.pillars) {
  const n = countByPillar[p.slug] || 0;
  const desc = p.description ? ` — ${p.description}` : "";
  llms += `- [${p.title}](${SITE_URL}/${p.slug}): ${n} pattern${n === 1 ? "" : "s"} across ${p.categories.length} categories${desc}\n`;
}
llms += "\n";

llms += "## Key pages\n\n";
llms += `- [Index — full taxonomy map](${SITE_URL}/index): every pillar, category, and subcategory with counts\n`;
llms += `- [The Vitrine Guide](${SITE_URL}/guide): end-to-end playbook for building whole sites with an AI agent\n`;
llms += `- [Learn / Prompt Craft](${SITE_URL}/learn): prompt playground, glossary, and vague→precise rewrites\n`;
llms += `- [Full content dump](${SITE_URL}/llms-full.txt): the complete text of every entry in one file\n\n`;

llms += "## MCP server\n\n";
llms += `- Streamable HTTP endpoint: ${MCP_URL}\n`;
llms +=
  "- Tools: list_pillars, browse_taxonomy, search_designs, get_design, get_prompts, " +
  "list_designs_by_category. Connect from Claude Code, Cursor, or Claude Desktop — see the repo README.\n\n";

llms += "## Optional\n\n";
for (const p of taxonomy.pillars) {
  for (const c of p.categories) {
    const n = countByCat[`${p.slug}/${c.slug}`] || 0;
    if (!n) continue;
    llms += `- [${p.title} › ${c.title}](${SITE_URL}/${p.slug}/${c.slug}): ${n} pattern${n === 1 ? "" : "s"}\n`;
  }
}
llms += "\n";

fs.writeFileSync(path.join(root, "public", "llms.txt"), llms);

// ---- 3. public/llms-full.txt (full dump, grouped by pillar › category) -----

const byKey = new Map();
for (const d of designs) byKey.set(`${d.pillar}/${d.category}`, [...(byKey.get(`${d.pillar}/${d.category}`) || []), d]);

const bullet = (label, items) =>
  items.length ? `\n${label}:\n${items.map((i) => `- ${i}`).join("\n")}\n` : "";

let full = "";
full += `# Vitrine — full library dump\n\n`;
full +=
  `${designs.length} UI patterns across ${taxonomy.pillars.length} pillars. ` +
  `Source: ${SITE_URL}. Each entry: design page at ${SITE_URL}/design/<slug>.\n`;

for (const p of taxonomy.pillars) {
  const pillarDesigns = p.categories.flatMap((c) => byKey.get(`${p.slug}/${c.slug}`) || []);
  if (!pillarDesigns.length) continue;
  full += `\n${"=".repeat(72)}\n# ${p.title}\n${"=".repeat(72)}\n`;
  if (p.description) full += `${p.description}\n`;

  for (const c of p.categories) {
    const list = (byKey.get(`${p.slug}/${c.slug}`) || []).sort((a, b) => a.title.localeCompare(b.title));
    if (!list.length) continue;
    full += `\n${"-".repeat(60)}\n## ${p.title} › ${c.title}\n${"-".repeat(60)}\n`;

    for (const d of list) {
      const subT = subcategoryTitle[`${d.pillar}/${d.category}/${d.subcategory}`] || d.subcategory;
      full += `\n### ${d.title}\n`;
      full += `- slug: ${d.slug}\n`;
      full += `- page: ${SITE_URL}/design/${d.slug}\n`;
      full += `- taxonomy: ${p.title} › ${c.title} › ${subT}\n`;
      full += `- difficulty: ${d.difficulty}\n`;
      if (d.stack.length) full += `- stack: ${d.stack.join(", ")}\n`;
      if (d.tags.length) full += `- tags: ${d.tags.join(", ")}\n`;
      if (d.summary) full += `\n${d.summary}\n`;
      if (d.whatItIs) full += `\nWhat it is: ${d.whatItIs}\n`;
      full += bullet("Where to use", d.whereToUse);
      full += bullet("When not to use", d.whenNotToUse);
      if (d.body) full += `\n${d.body}\n`;
      if (d.prompts.length) {
        full += `\n#### Prompts\n`;
        for (const pr of d.prompts) {
          full += `\n[${pr.tool} · ${pr.variant}]\n${pr.body.trim()}\n`;
        }
      }
      full += `\n`;
    }
  }
}

fs.writeFileSync(path.join(root, "public", "llms-full.txt"), full);

console.log(
  `Wrote public/llms.txt, public/llms-full.txt, lib/generated/vitrine-dataset.json ` +
    `(${designs.length} designs, ${taxonomy.pillars.length} pillars).`
);
