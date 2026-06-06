// Regenerates docs/taxonomy.md from content/taxonomy.json.
// Run: node scripts/gen-taxonomy-doc.js
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const t = JSON.parse(
  fs.readFileSync(path.join(root, "content/taxonomy.json"), "utf8")
);

const cats = t.pillars.reduce((a, p) => a + p.categories.length, 0);
const subs = t.pillars.reduce(
  (a, p) => a + p.categories.reduce((b, c) => b + c.subcategories.length, 0),
  0
);

let o = "# Taxonomy\n\n";
o +=
  "> Auto-derived from `content/taxonomy.json`. Regenerate when the JSON changes:\n" +
  "> `node scripts/gen-taxonomy-doc.js`.\n\n";
o += `**${t.pillars.length} pillars**, ${cats} categories, ${subs} subcategories.\n\n`;

for (const p of t.pillars) {
  o += `## ${p.title}  \n\`${p.slug}\`${p.description ? ` — ${p.description}` : ""}\n\n`;
  for (const c of p.categories) {
    o += `- **${c.title}** \`${c.slug}\`\n`;
    o += `  - ${c.subcategories.map((s) => `${s.title} \`${s.slug}\``).join(" · ")}\n`;
  }
  o += "\n";
}

fs.writeFileSync(path.join(root, "docs/taxonomy.md"), o);
console.log("Wrote docs/taxonomy.md");
