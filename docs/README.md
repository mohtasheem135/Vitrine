# Vitrine — Documentation

> **Start here.** These docs are the source of truth for understanding and navigating
> the project. Any human or AI agent should be able to work on Vitrine by reading
> these files alone. Per [CLAUDE.md](../CLAUDE.md), docs MUST be updated in the same
> change as any code/schema/taxonomy/structure update.

## What Vitrine is

A curated repository of UI patterns — design styles, layouts, components, animations,
effects, 3D, typography, theming, and frontend architecture. Each entry explains what
it is, where/when to use it, shows a **live interactive preview** + a card thumbnail,
and provides **AI prompts** to recreate it across **Claude, ChatGPT, Gemini, v0, Cursor,
Lovable, and a generic one-shot** (variants: minimal / detailed / production / remix).

**Content-as-code, no database, no backend.** Designs are MDX files; the taxonomy is
JSON; previews and thumbnails are React components. Everything is statically generated.

There is a **Guide** page (`/guide`, `app/(site)/guide/page.tsx`) — a single clean index of
the whole library plus an end-to-end playbook for building complete websites with an AI agent. It
has a sticky scroll-spy table of contents (`components/guide-toc.tsx`) and covers: a quick-start
TL;DR, the mental model (six tiers), the build workflow, the anatomy of a precise prompt (with
keyword reasoning), a grab-and-go **keyword cheat-sheet**, **ten complete page-by-page website
builds** (e-commerce, clinic, hospital, analytics dashboard, SaaS, restaurant, real estate, course
platform, portfolio, blog) — each a whole site: a foundation prompt (design system + shell) plus a
prompt for **every page** in build order, with keyword reasoning. The build content lives in the
data module `app/(site)/guide/examples.ts` (`BUILDS`), rendered by the page. How to iterate on
output, and how to set up `CLAUDE.md` / `AGENTS.md` / `docs/` for your own project. Prompts
auto-highlight a curated keyword vocabulary and have copy buttons.

There is an **Index** page (`/map`, `app/(site)/map/page.tsx`) — a clean, filterable map
of the entire library: every pillar → category → subcategory, with per-level counts. It's
organized as **pillar tabs** (one tab per pillar, colored with the pillar accent) — selecting a
tab shows just that pillar's category → subcategory → entries tree. A live search filters within
the active tab and puts a **match-count badge on every tab** so you can see which pillars contain
hits, and each subcategory expands to reveal its entries (links to the design pages). The tree is
assembled server-side and rendered by the client component `components/index-explorer.tsx`.

There is also a **Learn / Prompt Craft** area (`/learn`) — an interactive prompt
**Playground** (compose & mix prompts from the library's patterns), step-by-step **build
walkthroughs** (take a section from blank page to shipped, prompt by prompt), written
**guides** (incl. creating a prompt from scratch, mixing patterns, iterating on output), a
~106-term **Glossary**, and **vague→precise** rewrites. See
[learn-system.md](./learn-system.md). It stays static: the playground builds a prompt you
copy into your AI tool, it does not call an LLM.

The library is also consumable **by LLMs and AI agents**, not just humans. A build-time
generator (`scripts/gen-llms.js`) emits `public/llms.txt` (a concise [llmstxt.org](https://llmstxt.org)
map) + `public/llms-full.txt` (the full text of every entry), and a **remote MCP server**
(`app/api/[transport]/route.ts`, served at `/api/mcp`) lets any client — Claude Code, Cursor,
Claude Desktop — search the taxonomy and pull a pattern's full write-up + prompts into any
project as live context. It's stateless and read-only, hosted inside this same app, and deploys
free on Vercel. See [mcp-server.md](./mcp-server.md).

## Current scale

- **12 pillars**, 87 categories, ~714 subcategories. (Run `node scripts/gen-taxonomy-doc.js`
  to refresh [taxonomy.md](./taxonomy.md) after editing the taxonomy.)
- **694 design entries.** Eight pillars are built out deepest:
  - **Layout & Structure** — 52 layout techniques across 7 categories (grid systems, flexbox
    patterns, layout primitives à la *Every Layout*, page scaffolds, positioning & stacking,
    responsive patterns, overflow & scroll). Practical CSS/Tailwind write-ups; card visuals are
    wireframe **layout diagrams** (`registry/layout.tsx`).
  - **Design Styles & Aesthetics** — 55 aesthetics, each with ~9 tool/surface-specific prompts.
  - **Visual Effects & Backgrounds** — 76 effects across 9 categories (surfaces, gradients,
    glow, shadows, borders, backgrounds, patterns, image treatments, blend/filter), each
    with a live preview + 6 prompts. Each render in `registry/effects.tsx` is pure,
    deterministic JSX/CSS keyed by slug and powers **both** the card thumbnail and the
    full preview; self-running ones reuse the `vfx-*` keyframes in `globals.css`.
  - **Motion & Animation** — 204 patterns across 14 categories, each with a self-running
    animated preview + 6 prompts. The core 11 categories (micro-interactions, scroll,
    transitions, text, physics/gesture, loading, entrance, attention loops, SVG, 3D, and a
    **Motion Foundations / Craft** concept category) are joined by three **tool-branded**
    categories whose MDX teaches the real library while the preview stays a cheap CSS/SVG
    stand-in: **WebGL Motion (Three.js)** — 24 real-time r3f patterns (instanced waves, points
    morphs, boids, spiral galaxy, portal tunnel…); **Motion Graphics (Remotion)** — 20
    programmatic-video building blocks (title cards, lower-thirds, kinetic captions, bar-chart
    race, audiogram, scene transitions…); and **Explainer & Math (Manim)** — 20 educational
    animations (function plots, Riemann sums, matrix transforms, Fourier epicycles, equation
    morphs…). Every render in `registry/motion.tsx` is pure JSX driven by `mo-*` keyframes in
    `globals.css`; the foundations + pure-concept entries use a static schematic preview.
  - **Sections & Blocks** — 110 complete, composed page sections across 12 categories (heroes,
    feature sections, pricing, social proof, CTAs, content cards, **animated cards**,
    navbars/headers, footers, FAQs, content sections, scroll sections). This is the "organism"
    tier between atomic Components and full Page Templates; each has a fluid live preview + 6
    prompts. Every category carries a base set plus depth additions — e.g. a stats-backed hero,
    a feature accordion, a Free-vs-Pro pricing block, a review carousel, a split CTA band, a
    horizontal media card, a cursor-spotlight card, a centered-logo header, a CTA footer, an
    FAQ-with-support-CTA, a pull-quote section, and a stacking-cards-on-scroll sequence. The
    **Animated Cards** category holds scroll-reveal / entrance-animated cards whose previews
    self-loop the animation (via `sec-*` keyframes in `globals.css`; the spotlight card drifts
    its glow through animated `--x`/`--y` custom properties). Section live previews render the
    scene inside a **browser-window frame** on a dot-grid backdrop (`PreviewFrame` in
    `registry/sections.tsx`) so they read as a real page.
  - **Frontend Architecture & Patterns** — 43 patterns across 8 categories (component
    architecture, state management, project structure, rendering & data, design systems &
    tokens, performance, robustness & quality, data flow). These are *concept* entries: each
    has a long-form write-up with code, an analogy, named design principles, real-world
    examples, and pitfalls. Card/preview visuals are schematic **blueprint diagrams**
    (`registry/architecture.tsx`).
  - **Page Templates** — 69 full-page archetypes across 10 categories (marketing &
    landing, pricing & conversion, auth & onboarding, app & dashboard, e-commerce,
    content & editorial, portfolio & personal, account & settings, company & trust,
    system & utility). These are the "page" tier above Sections & Blocks: each entry
    is a detailed, code-backed write-up (anatomy, layout, content, states, a11y,
    pitfalls, variations) with 5 tool-specific prompts (Claude/ChatGPT/Gemini/v0/Cursor).
    Card/preview visuals are full-page **wireframe diagrams** framed in a browser window
    (`registry/templates.tsx`).

  **3D & WebGL** is now a deep pillar too — **75 entries across 8 categories**
  (every subcategory now has at least one entry):
  *3D & Shaders* (the original 35: Three.js scenes, GLSL shaders, tilt cards,
  product viewers, immersive scroll, globe/maps, particle fields,
  distortion/displacement), *Materials & Lighting* (PBR, glass/transmission,
  lighting rigs, toon), *Post-processing & Effects* (bloom, depth of field,
  chromatic/glitch, pixelate), *Physics & Simulation* (cloth, fluid/smoke, GPGPU
  particles, rigid bodies), *3D Data Visualization* (bar charts, point clouds,
  network graphs, heightmaps), *Generative & Creative Coding* (Mandelbrot, Game of
  Life, L-systems, audio-reactive), *Procedural Geometry* (torus knots, voxels,
  noise displacement, lathe), and *AR / VR & Spatial* (WebXR, spatial UI, 360
  panorama, depth portals). Live previews are self-contained CSS-3D / canvas
  stand-ins (no three.js dependency) — many run the real algorithm (Verlet cloth,
  curl-noise flow fields, falling-box physics, a live Mandelbrot escape-time zoom,
  Conway's Game of Life, isometric voxel noise); the prompts teach the real
  react-three-fiber / GLSL approach.

  Remaining pillars have a seed set and are the next to deepen.

## Doc map

| Doc | What's inside |
| --- | --- |
| [architecture.md](./architecture.md) | Stack, rendering model, the `lib/content.ts` data-access seam, thumbnails vs previews, the style-scene system, theming, why no DB, the scaling path. |
| [folder-structure.md](./folder-structure.md) | Every directory and what lives there. |
| [data-schema.md](./data-schema.md) | The design frontmatter schema, field-by-field, + the prompt tool/variant convention. |
| [taxonomy.md](./taxonomy.md) | The full pillar → category → subcategory tree (auto-generated from `content/taxonomy.json`). |
| [content-authoring.md](./content-authoring.md) | How to add a new design, design-style, category, or live preview. |
| [learn-system.md](./learn-system.md) | The Learn / Prompt Craft area — playground, glossary, rewrites, guides, and the `content/learn/` + `lib/learn.ts` seam. |
| [mcp-server.md](./mcp-server.md) | LLM/agent access — the `llms.txt` + `llms-full.txt` generator and the remote MCP server (`/api/mcp`), plus Vercel deploy + client setup. |
| [decisions.md](./decisions.md) | Why the key choices were made (npm, content-as-code, MDX loader, thumbnails, theme, prompt depth). |

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static build; malformed content fails the build (the safety net)
npm run start    # serve the production build
```

## The 60-second mental model

1. `content/taxonomy.json` defines the navigation tree (12 pillars → categories → subcategories).
2. `content/designs/<category>/<slug>.mdx` is one design entry (frontmatter + write-up + prompts).
3. **Previews & thumbnails** live in `registry/`:
   - `registry/previews.tsx` (+ `previews-more.tsx`) map a design's `preview` id → a full live React demo (shown in an iframe on the detail page).
   - `registry/thumbs.tsx` (+ `thumbs-more.tsx`) map a design's `slug` → a compact card thumbnail.
   - `registry/styles.tsx` defines `STYLE_SPECS`; one spec per design-style auto-generates **both** its thumbnail and its preview.
4. `lib/content.ts` reads + validates all of the above with Zod (the only data source the UI touches; bad content fails the build).
5. `app/` renders browse, **index** (full taxonomy map), pillar, category, and design-detail
   pages; `/preview/[slug]` renders a demo in an isolated iframe. Day/night theme is class-based
   (see architecture.md).
