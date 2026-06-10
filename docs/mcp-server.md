# LLM & agent access — `llms.txt` + MCP server

Vitrine's knowledge (the taxonomy + every design's write-up + AI prompts) is exposed to LLMs
and AI coding agents in two ways. Both are driven by **one build-time generator** so there is a
single source of truth and no runtime filesystem dependence on Vercel.

## The generator (`scripts/gen-llms.js`)

Plain Node (like `scripts/gen-taxonomy-doc.js`). It reads `content/taxonomy.json` and walks
`content/designs/**/*.mdx` with `gray-matter` directly — it does **not** import `lib/content.ts`,
because that module begins with `import "server-only"`, which throws outside Next's bundler.

It writes three artifacts (all git-ignored — rebuilt on `predev` and `prebuild`):

| Output | Purpose |
| --- | --- |
| `public/llms.txt` | Concise, linked map per the [llmstxt.org](https://llmstxt.org) spec: H1 + summary blockquote, a `## Pillars` list, key pages, the MCP endpoint, and an `## Optional` per-category index. Fetchable at `/llms.txt`. |
| `public/llms-full.txt` | The full text of **every** entry (write-up + all prompts), grouped by pillar › category. Fetchable at `/llms-full.txt` (~3 MB). |
| `lib/generated/vitrine-dataset.json` | Machine dataset (`{ site, mcpUrl, counts, pillars[], designs[] }`) consumed by the MCP server. |

Links use `process.env.NEXT_PUBLIC_SITE_URL` (set on Vercel), falling back to a placeholder.

Run manually with `npm run gen:llms`. It runs automatically via `predev` (before `next dev`) and
`prebuild` (before `next build`, local and on Vercel).

## The MCP server (`app/api/[transport]/route.ts`)

A **remote, stateless, read-only** MCP server hosted inside this same Next.js app, built with
[`mcp-handler`](https://www.npmjs.com/package/mcp-handler) (wraps `@modelcontextprotocol/sdk`)
over **Streamable HTTP**. Stateless → no Redis, fits Vercel's free tier. It imports the generated
JSON statically (`@/lib/generated/vitrine-dataset.json`) so the dataset is guaranteed bundled into
the serverless function. `runtime = "nodejs"`, `basePath: "/api"` → public path **`/api/mcp`**.

### Tools

| Tool | Input | Returns |
| --- | --- | --- |
| `list_pillars` | — | The 12 pillars: slug, title, description, pattern count, category count. |
| `browse_taxonomy` | `pillar?` | Category → subcategory tree with per-node counts (whole tree if no pillar). |
| `search_designs` | `query`, `pillar?`, `limit?` | Ranked fuzzy matches (fuse.js): slug, title, taxonomy, summary. |
| `get_design` | `slug` | **The core tool.** Full write-up + every prompt as Markdown, ready to drop into context. |
| `get_prompts` | `slug`, `tool?`, `variant?` | Just the AI prompts, optionally filtered by tool/variant. |
| `list_designs_by_category` | `pillar`, `category` | All patterns in a category (slug, title, summary). |

## Deploy on Vercel (free)

**Live deployment:** https://vitrine-three-pearl.vercel.app

The site is already connected to Vercel (Hobby/free, repo `github.com/mohtasheem135/Vitrine`).
Vercel redeploys on every push to the connected branch — so shipping the MCP server is just a
matter of pushing the code. Step by step, after the initial Vercel import:

1. **Push the branch** that contains `scripts/gen-llms.js`, `app/api/[transport]/route.ts`, and the
   `package.json` script/deps changes. Vercel auto-builds it.
2. **(Recommended) Set the env var** in Vercel → Project → Settings → Environment Variables:
   `NEXT_PUBLIC_SITE_URL = https://vitrine-three-pearl.vercel.app`. This makes the links inside
   `llms.txt` / `llms-full.txt` absolute. If unset, the generator falls back to this same URL
   (hardcoded default in `scripts/gen-llms.js`), so it still works — but set it if the domain
   ever changes. After adding/changing it, **redeploy** so the build picks it up.
3. During the build, `prebuild` runs `node scripts/gen-llms.js` → regenerates the dataset + both
   `.txt` files (they are git-ignored, so they are *built on the server*, not committed). The MCP
   route deploys as a serverless function. No Redis, no extra config.

### Verify after deploy

```bash
# Both should return 200 + text/plain
curl -sI https://vitrine-three-pearl.vercel.app/llms.txt
curl -sI https://vitrine-three-pearl.vercel.app/llms-full.txt

# MCP handshake — should return serverInfo {name:"vitrine"} and a tools capability
curl -s -X POST https://vitrine-three-pearl.vercel.app/api/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'
```

Or point the inspector at it: `npx @modelcontextprotocol/inspector` → transport **Streamable HTTP**,
URL `https://vitrine-three-pearl.vercel.app/api/mcp`.

> If `/api/mcp` or `/llms.txt` returns **404** after deploy, the running deployment predates the MCP
> code — push the branch (and trigger a redeploy) and they'll appear.

## Connect a client

**Claude Code**
```bash
claude mcp add --transport http vitrine https://vitrine-three-pearl.vercel.app/api/mcp
```

**Cursor / Claude Desktop** (`mcp.json` / config):
```json
{ "mcpServers": { "vitrine": { "url": "https://vitrine-three-pearl.vercel.app/api/mcp" } } }
```

**Older stdio-only clients** — bridge with `npx mcp-remote https://vitrine-three-pearl.vercel.app/api/mcp`.

## Local testing

```bash
npm run gen:llms     # ensure the dataset exists (predev also does this)
npm run dev          # /llms.txt, /llms-full.txt, and /api/mcp are live
npx @modelcontextprotocol/inspector   # connect to http://localhost:3000/api/mcp
```
