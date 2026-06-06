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

## Docs

Full documentation lives in [`docs/`](docs/README.md) — architecture, data schema,
taxonomy, and how to add new designs. Start at [`docs/README.md`](docs/README.md).
Agents: read [`CLAUDE.md`](CLAUDE.md) (note the doc-sync rule).
