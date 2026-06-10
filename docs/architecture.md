# Architecture

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (class-based dark mode via `@custom-variant`) |
| Content | MDX files + a JSON taxonomy (content-as-code) |
| Content loading | `gray-matter` + **Zod** validation in `lib/content.ts` |
| MDX rendering | `next-mdx-remote/rsc` (`compileMDX`) with `rehype-pretty-code` + Shiki |
| Animation | `framer-motion` |
| Search | `fuse.js` (client-side fuzzy search) |
| Icons | `lucide-react` |
| Hosting target | Vercel (fully static) |

## Why no database / backend

The catalog changes only when an author adds a design. That makes **Git the admin
panel**: every entry is a reviewable, version-controlled file. No server, no auth, no
DB ops, no cold starts. Everything is statically generated, so pages are instant and
hosting is free. A DB would add operational cost and buy us nothing at this stage.

## Rendering model

- All pages are **statically generated** (SSG) via `generateStaticParams`.
- Content is read at build time by `lib/content.ts`. Invalid frontmatter **throws and
  fails the build** — malformed data never ships.
- The design write-up (MDX body) is compiled server-side with `compileMDX`; code blocks
  are highlighted by `rehype-pretty-code` (Shiki, `github-dark`).

## The data-access seam (key to scaling)

`lib/content.ts` is the **only** module that reads content. Pages call typed functions
like `getAllDesigns()`, `getDesign(slug)`, `getTaxonomy()`, `getDesignsByCategory()` —
never the filesystem directly.

```
content/*.{json,mdx}  ──►  lib/content.ts  ──►  app/** (pages)
                            ▲ swap me later
```

Because the UI depends only on this seam, the storage source can change without
touching any page:

- **Today:** local MDX + JSON.
- **Add a no-DB admin UI:** drop in **Keystatic** — a Git-based CMS that edits the same
  MDX files through a form UI. Still no backend.
- **Only if you later need accounts / favorites / view counts / submissions:** put
  **Supabase** behind these same functions. The pages don't change.

## Live previews (isolation)

A design may declare a `preview` id in its frontmatter. That id maps to a React
component in [`registry/previews.tsx`](../registry/previews.tsx). The detail page embeds
`/preview/<slug>` in an **iframe**, so a demo's CSS/JS is fully isolated from the app
shell (no style bleed, no global side effects). The `/preview/[slug]` route renders
without site chrome.

## Thumbnails vs live previews

Two distinct visual layers:
- **Thumbnails** (`registry/thumbs.tsx`) — compact, static-ish representations shown on
  cards in listings. Pure JSX, CSS-only motion, cheap to render in bulk.
- **Live previews** (`registry/previews.tsx`) — the full interactive demo, embedded via
  the `/preview/[slug]` iframe only on the design detail page.

### Design-style scenes (one spec → thumbnail + preview)

The **Design Styles & Aesthetics** pillar has ~55 entries. Rather than hand-coding two
visuals per style, `registry/styles.tsx` defines a `STYLE_SPECS` map (one `Spec` per
style — page/card/title/button classes, decoration, or a full `render` override). A
single `StyleScene` renders each spec, and the thumbnail (`compact`) + full preview maps
are generated automatically from the spec keys. To add a style: add one spec + an MDX
entry whose `preview`/`subcategory` equal the style slug.

The same pattern powers the **Visual Effects & Backgrounds** pillar: `registry/effects.tsx`
holds one render per effect (`EFFECT_SPECS`) and `EffectScene` generates the thumbnail +
preview for each. Mostly pure CSS (gradients, patterns, shadows, glows) with a few
keyframe-animated scenes (the `vfx-*` keyframes live in `globals.css`).

And the **Motion & Animation** pillar: `registry/motion.tsx` (`MOTION_SPECS` + `MotionScene`)
holds one **self-running** animated demo per pattern — each loops via inline CSS
`animation` (the `mo-*` keyframes in `globals.css`), so it demonstrates the motion in both
the card thumbnail and the preview with no interaction. Pure JSX (no hooks) keeps the
browse grid cheap even with dozens of animations on screen.

The **Sections & Blocks** pillar uses `registry/sections.tsx` (`SECTION_SPECS` + `SectionScene`).
Blocks are full composed sections (heroes, pricing, footers…), so the render must look good at
two very different sizes — a tiny card thumbnail and a wide preview. Rather than branch every
element on a `compact` flag, each render is authored in **`em` units** (via a small primitive
kit + Tailwind arbitrary `[Nem]` values), and `SectionScene` sets the root `font-size` to a
**container-query unit** (`clamp(6px, 2.6cqw, 16px)` with `container-type: inline-size`). One
render then scales fluidly to fill any container width — no JS, no per-size branching. The
thumbnail fills the card; the live preview frames the same scene inside a realistic
**browser window** (traffic-light dots + a `vitrine.app/<slug>` URL pill, `PreviewFrame`) on a
dot-grid backdrop, so it reads as a real page rather than a cramped thumbnail. The scene's
container-query font-size caps higher (`18px`) than the thumbnail needs, so the wide preview
renders larger while the small thumbnail is unaffected. Pure JSX (no hooks). Add a block: add a
render keyed by the design slug.

The **Layout & Structure** pillar shows each pattern's actual arrangement as a **wireframe
diagram** — `registry/layout.tsx` (`LAYOUT_SPECS` + `LayoutScene`) renders neutral boxes in the
real grid/flex/shell/sticky/scroll configuration with the key element accented, plus a label
(spec `{ kind, title }` per slug). Same cqw+em scaling; the depth is in each entry's CSS/Tailwind
write-up. (The legacy `landing-sections` category was retired here — composed sections now live in
the **Sections & Blocks** pillar.)

The **Page Templates** pillar shows each archetype as a **full-page wireframe** framed in a
small browser window (traffic-light dots + a `vitrine.app/<slug>` URL pill) — `registry/templates.tsx`
(`TEMPLATE_SPECS` + `TemplateScene`). One render per layout *kind* (landing, dashboard, auth, checkout,
article, kanban, settings, error…) draws the page's section stack as neutral boxes with the key element
accented; a spec is just `{ kind, big? }` keyed by slug, so many slugs reuse a kind. Same cqw+em scaling
fills both the card thumbnail and the larger preview. The depth lives in each entry's MDX body
(anatomy, layout, content, states, accessibility, pitfalls, variations) and its five tool-specific prompts.

The **Frontend Architecture & Patterns** pillar is *concept* content, so its cards can't show a
UI. `registry/architecture.tsx` (`ARCH_SPECS` + `ArchScene`) instead renders a clean schematic
**blueprint diagram** per pattern from a small set of reusable archetypes (pyramid, tree, flow,
layers, hub, nested, timeline, matrix, toggle, shield, code, gauge) on a faint grid background.
A spec is just `{ kind, title, accent }` keyed by slug; the real depth lives in each entry's MDX
body (analogy, principles, code, real-world examples, pitfalls). Same cqw+em scaling.

The **Animated Cards** category renders are **self-looping**: each plays a scroll-reveal /
entrance animation on a loop via inline CSS `animation` (the `sec-*` keyframes in
`globals.css` — `sec-reveal`/`sec-zoom`/`sec-slide-*`/`sec-tilt`/`sec-flip`/`sec-grow`, plus
`spin-angle` for the glow border), so a static preview keeps demonstrating "animates as it
scrolls into view." The authored components themselves use framer-motion `whileInView` /
`IntersectionObserver` with a `prefers-reduced-motion` fallback.

## Pillar-page navigation (capped shelves)

Pillar pages (`app/(site)/[pillar]/page.tsx`) must stay short and navigable as categories
grow to dozens of designs. Instead of rendering every design inline, each category shows a
**capped shelf** — the first `SHELF` (3) cards plus a "+N / View all" tile linking to the
full category page (`/[pillar]/[category]`). A sticky scroll-spy **jump-nav**
(`components/category-nav.tsx`, a client component using `IntersectionObserver`) lets you
jump to any category; each category `<section>` carries `id="cat-<slug>"` and `scroll-mt`.
This bounds page height regardless of catalog size while keeping the visual previews.

## Theme (day/night)

Class-based dark mode (`.dark` on `<html>`, enabled via `@custom-variant` in
`globals.css`). `components/theme-toggle.tsx` exports both the toggle button and
`themeScript` — an inline script run in the root `<head>` that applies the saved/system
theme before paint (no FOUC). The toggle persists the choice to `localStorage`.

## Route groups

- `app/(site)/` — pages that share the header/footer chrome (home, pillar, category, design).
- `app/preview/[slug]/` — chrome-less, for iframe embedding.
- The `(site)` group does not affect URLs.

## Build-time safety net

`npm run build` will fail if:
- any design's frontmatter violates the Zod schema (`lib/schema.ts`),
- two designs share a `slug`,
- the taxonomy JSON is malformed.

This is intentional — content errors surface at build, not in production.

## LLM & agent access (`llms.txt` + MCP)

The library is also consumable by LLMs/agents — see [mcp-server.md](./mcp-server.md). A single
build-time generator (`scripts/gen-llms.js`, run on `predev`/`prebuild`) reads the content and
emits `public/llms.txt`, `public/llms-full.txt`, and `lib/generated/vitrine-dataset.json`. A
**stateless, read-only MCP server** (`app/api/[transport]/route.ts`, via `mcp-handler` over
Streamable HTTP, public path `/api/mcp`) imports that generated JSON **statically** — this is
deliberate: a serverless function only bundles files Next traces, so a runtime `fs` read of
`content/` is unreliable on Vercel, whereas a static `import` is guaranteed in the bundle (and the
JSON doubles as the source for both `.txt` files). The generator does not import `lib/content.ts`
because that module is `server-only`; it re-walks the MDX with `gray-matter` instead.
