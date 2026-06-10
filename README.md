# Vitrine

> Browse every UI pattern. Recreate any of them with AI.

A curated repository of UI designs, animations, effects, and frontend architecture.
Each entry explains what it is, where/when to use it, shows a **live interactive
preview**, and ships **2–3 AI prompt variants** (Claude / ChatGPT / Gemini / v0) to
recreate it. Content-as-code — MDX files + a JSON taxonomy, statically generated, no
database.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static build (invalid content fails the build)
npm run start    # serve the production build
```

## Use it from an AI agent (llms.txt + MCP)

Vitrine exposes its whole knowledge base to LLMs/agents:

- **`/llms.txt`** — a concise [llmstxt.org](https://llmstxt.org) map; **`/llms-full.txt`** — the
  full text of every entry. Both are generated at build (`npm run gen:llms`).
- **MCP server** at **`/api/mcp`** (remote, stateless, read-only) with tools to search the
  taxonomy and pull any pattern's full write-up + prompts into your project.

Live at **https://vitrine-three-pearl.vercel.app** (deploys free on Vercel — push the repo, set
`NEXT_PUBLIC_SITE_URL`). Connect a client:

```bash
# Claude Code
claude mcp add --transport http vitrine https://vitrine-three-pearl.vercel.app/api/mcp
```
```json
// Cursor / Claude Desktop
{ "mcpServers": { "vitrine": { "url": "https://vitrine-three-pearl.vercel.app/api/mcp" } } }
```

See [`docs/mcp-server.md`](docs/mcp-server.md) for the full tool list, deploy steps, and local testing.

## Docs

Full documentation lives in [`docs/`](docs/README.md) — architecture, data schema,
taxonomy, and how to add new designs. Start at [`docs/README.md`](docs/README.md).
Agents: read [`CLAUDE.md`](CLAUDE.md) (note the doc-sync rule).
