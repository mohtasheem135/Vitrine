# Content Authoring

Everything here is "add a file, commit." No database, no admin login.

## Add a new design

1. **Create the MDX file** at `content/designs/<category-slug>/<design-slug>.mdx`.
   Use the [schema](./data-schema.md). Minimum viable frontmatter:

   ```yaml
   ---
   slug: my-cool-thing
   title: My Cool Thing
   pillar: motion-animation        # must exist in taxonomy.json
   category: micro-interactions    # must exist within that pillar
   subcategory: hover              # must exist within that category
   summary: One-line description.
   stack: [react, tailwind]
   prompts:
     - tool: claude
       variant: minimal
       body: |
         A short prompt to recreate it.
     - tool: chatgpt
       variant: detailed
       body: |
         A more complete prompt with requirements.
   ---

   ## How it works
   Prose + a ```tsx code block + ## Tips.
   ```

2. **(Optional) Add a live preview.** Build a self-contained client component in
   [`registry/previews.tsx`](../registry/previews.tsx) and register it:

   ```tsx
   function MyCoolThing() { return <Center>{/* demo */}</Center>; }
   export const previews = { /* ... */ "my-cool-thing": MyCoolThing };
   ```

   Then set `preview: my-cool-thing` in the frontmatter. The detail page will embed
   `/preview/my-cool-thing` in an isolated iframe. If you skip this, the page falls back
   to `images.cover` or a gradient placeholder.

3. **(Optional) Add a card thumbnail.** Register a compact, non-interactive visual in
   [`registry/thumbs.tsx`](../registry/thumbs.tsx) (or `thumbs-more.tsx`) keyed by the
   design **slug**. Pure JSX only — no hooks, no `window`, no `fixed` — so it renders
   cheaply in listings. If you skip it, the card falls back to a gradient + title.

4. **(Optional) Add images** under `public/img/<slug>/` and reference them in
   `images.cover` / `images.gallery`.

5. `npm run build` (or `npm run dev`). A schema mistake fails the build with a clear
   message. Commit. The design now appears in browse, search, its category, and its
   detail page — **no other code changes**.

### Prompt convention

`prompts` needs at least one entry. Tools: `claude`, `chatgpt`, `gemini`, `v0`,
`cursor`, `lovable`, `generic`. Variants: `minimal`, `detailed`, `production`, `remix`.
Richer entries (the design styles) carry **~9 prompts** — one per tool/surface: a card
sketch, a hero, a card component, a production token system, a v0 buttons/inputs gallery,
a Cursor pricing restyle, a Lovable login screen, a generic one-shot, and a Claude remix.

### YAML gotchas (these break the build)

- Don't put a colon-space (`": "`) inside a single-line scalar (`summary`, `whatItIs`).
  Rephrase, or quote the whole value.
- Never start a list item with a double quote (`- "X" thing` is invalid).
- Use the block scalar `|` (or `>`) with consistent indentation for multi-line prompt
  bodies — hex codes and colons inside a block scalar are safe.

## Add a new category or subcategory

Edit `content/taxonomy.json` — add a `{ slug, title, subcategories: [...] }` under the
target pillar (or a subcategory under a category). Then regenerate the doc:

```bash
node scripts/gen-taxonomy-doc.js   # updates docs/taxonomy.md
```

Empty categories render as "mapped, no designs yet" with their subcategories listed —
so the taxonomy can be complete before the content is.

## Add a new design-style (aesthetic)

Design styles use a spec-driven shortcut so you don't hand-code two visuals per style:

1. Add a `Spec` to `STYLE_SPECS` in [`registry/styles.tsx`](../registry/styles.tsx),
   keyed by the style slug — set `page`, `card`, `title`, `sample`, `body`, `button`,
   an optional `decoration`, or a full `render` override for shape-heavy styles
   (Mondrian, Bauhaus, pixel, isometric…). This auto-generates **both** the thumbnail
   and the live preview for that slug.
2. Add the style as a subcategory under a `design-styles` category in `taxonomy.json`.
3. Create the MDX entry at `content/designs/<category>/<slug>.mdx` with
   `subcategory: <slug>` and `preview: <slug>` so it wires to the spec.

## Add a new pillar

Append a pillar object to `taxonomy.json`, give it an accent in
[`lib/theme.ts`](../lib/theme.ts) (`PILLAR_ACCENTS`), and regenerate the taxonomy doc.

## Bulk expansion (dozens → hundreds)

The taxonomy is the spec. To grow the catalog, feed a category's subcategories to AI
agents (in parallel) and ask them to draft design entries that conform to
[data-schema.md](./data-schema.md) (frontmatter + write-up + prompts); review and keep
the good ones. This is how the ~55-style Design Styles pillar was built and later enriched
to ~9 prompts each. Always re-run `npm run build` afterward — the Zod schema + YAML parse
catch the common agent mistakes (colon-space scalars, quote-led list items, duplicate
slugs). This is also how Motion & Animation was deepened to 140 patterns.

Work **one category per batch** (taxonomy → MDX → registry render → keyframes → build) so
each batch stays self-contained and the build stays green. Author the **interdependent**
parts yourself — a `registry/*.tsx` render and its `globals.css` keyframe must agree on the
keyframe name — and delegate the independent MDX files to parallel agents. The MDX "Build
it" code should teach the **real** technique (Framer Motion, react-three-fiber); the
registry preview is a cheap self-running CSS stand-in. Concept entries with no natural loop
(e.g. the Motion Foundations `reduced-motion`, `transform-only-performance`,
`twelve-principles`) use a **static schematic** render instead of an animation.

### Authoring with MCP tools (optional)

A `.mcp.json` at the repo root wires up MCP servers that assist authoring (dev-time tools,
not part of the shipped site):

- **vitrine** (this app's own `/api/mcp`) — review existing entries and pull a pattern's
  full write-up + prompts so new copy stays consistent in voice and depth.
- **threejs** / **remotion** — ground 3D and sequencing prompts in real API docs (e.g. the
  `BufferGeometry` and Remotion `Easing` references cited in `wave-grid` and `arc-motion`).
- **manim** — render explanatory diagrams for concept/foundation entries.
- **playwright** — after a batch, open `/preview/<slug>` and screenshot to confirm a preview
  actually animates (not a blank fallback).

MCP availability varies by environment; if a server is unreachable, fall back to
hand-authored code / a static JSX diagram and verify previews over HTTP instead.

The Motion & Animation pillar also carries three **tool-branded categories** —
`webgl-motion` (Three.js), `motion-graphics` (Remotion), `explainer-math` (Manim). For
these, the MDX "Build it" code teaches the **real** tool (react-three-fiber, Remotion's
`useCurrentFrame`/`interpolate`/`spring`/`TransitionSeries`, Manim's `Scene`/`Create`/`Axes`),
while the preview is a self-running **CSS/SVG stand-in** in `MOTION_SPECS` (those libraries
aren't installed, and `images.cover` can't play video). A few previews that genuinely need a
canvas can use a `useEffect`+`requestAnimationFrame` component registered via the
`previews`/`thumbs` maps (the `FullCanvas` pattern in `registry/previews-more.tsx`) instead of
`MOTION_SPECS` — keep them few and cheap, and round any computed positions to integers to
avoid SSR/client hydration mismatches.

## Reminder: keep docs in sync

Per [CLAUDE.md](../CLAUDE.md): if you change the schema, taxonomy, folders, or
architecture, update the matching file in `docs/` in the same commit.
