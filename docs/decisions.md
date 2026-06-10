# Decisions

A running log of the choices that shape the project, and why.

### Content-as-code (no database)
The catalog is curated and changes only when an author adds an entry, so Git is the
ideal "admin": versioned, reviewable, free to host, statically generated. A DB would add
ops cost with no benefit at this scale. Escape hatch preserved via the `lib/content.ts`
seam (see architecture.md).

### MDX loader = `next-mdx-remote/rsc` + Zod, not Velite/Contentlayer
The plan floated Velite. We chose a hand-rolled loader (`gray-matter` + Zod in
`lib/content.ts`, body compiled with `compileMDX`) because it is robust on Next 16 /
Turbopack without a separate build-integration step, while still giving the key
guarantees: **typed, validated, build fails on bad data.** Swapping to Velite later
would only touch `lib/content.ts`.

### Single data-access seam (`lib/content.ts`)
Pages never read the filesystem directly. This is the one place storage is touched, so
moving to Keystatic (Git CMS, no DB) or Supabase (only if accounts/favorites/analytics
are ever needed) won't ripple into the UI.

### Live previews in iframes
Demos can carry arbitrary CSS/JS (custom cursors, full-bleed backgrounds, global
listeners). Rendering them at `/preview/<slug>` inside an `<iframe>` isolates them from
the app shell — no style bleed, no global side effects.

### npm (not pnpm/yarn)
Per project owner preference; matches their other repos. `package-lock.json` is the
lockfile of record.

### Tailwind v4 + class-based dark mode
v4 defaults to `prefers-color-scheme`; we added `@custom-variant dark (...)` in
`globals.css` so `.dark` class toggling works (needed by the theme-toggle demo and any
future site-wide theme switch).

### Hand-built thumbnails instead of iframes on cards
Listing cards render a purpose-built, non-interactive **thumbnail** that *looks like*
the design (`registry/thumbs.tsx`), not a live iframe per card and not a flat gradient.
Thumbnails are pure JSX with CSS-only motion (no hooks, no `window`, no `fixed`), so
dozens render cheaply. The full interactive demo (iframe) loads only on the detail page.
A design with no registered thumbnail falls back to a gradient + title.

### Day/night theme via class + pre-paint script
Theme is class-based (`.dark` on `<html>`), toggled and persisted by
`components/theme-toggle.tsx`, with an inline `themeScript` in the root `<head>` that
applies the saved/system theme **before paint** to avoid a flash. `<html>` carries
`suppressHydrationWarning` because the script mutates the class before React hydrates.

### One entry per design-style, enriched (not many sub-entries)
For Design Styles we kept **one entry per aesthetic** and made each deep rather than
splitting each style into per-surface entries (hero/card/...). The surfaces live inside
the entry as prompts + an "Applying it across surfaces" section. This keeps the catalog
navigable (one canonical page per style) while still covering every surface.

### Rich prompt set per style (7 tools × 4 variants available)
Schema tools expanded to `claude, chatgpt, gemini, v0, cursor, lovable, generic` and
variants to `minimal, detailed, production, remix`. Style entries carry ~9 curated
prompts spanning those tools and the Hero/Card/Buttons/Pricing/Auth surfaces — chosen
over a generic 3-prompt set so each page is directly usable in whichever tool the reader
prefers.

### Spec-driven style scenes (one definition → thumbnail + preview)
`registry/styles.tsx` holds one `Spec` per design-style; `StyleScene` renders it and the
thumbnail + preview maps are generated from the spec keys. Chosen over hand-coding two
bespoke components per style (×55) — adding a style is now one spec + one MDX file.

### A dedicated "Sections & Blocks" pillar (the organism tier)
"Complete section components" (full heroes, pricing sections, footers, navbars, rich cards,
scroll sections) sit between **atomic Components** and full **Page Templates** — the
"organisms" of atomic design. Cramming them into Components muddies the primitives;
cramming them into Page Templates muddies whole-page layouts. So they got their own pillar
(`sections-blocks`, 11 categories / 62 blocks). This mirrors how shadcn-blocks / Tailwind UI
/ 21st.dev organize "blocks", and gives the tier room to scale independently.

### Fluid section previews via container queries + `em` (not a `compact` flag)
Section renders must look right at two very different sizes (a small card thumbnail and a
wide preview). Per-element `compact ? a : b` branching (used by the style/effect scenes)
would be unmanageable across 62 multi-element sections. Instead each render is authored in
`em` units and `SectionScene` sets the root `font-size` to a container-query unit
(`clamp(6px, 2.6cqw, 16px)`, `container-type: inline-size`). One render scales fluidly to
any width with no JS and no branching. (Pure `transform: scale()` from `cqw` is impossible —
CSS can't divide two lengths to a unitless ratio — so the font-size/`em` technique is the
clean pure-CSS path.)

### Pillar pages: capped shelves + sticky jump-nav (not full inline grids)
Rendering every design in every category inline made pillar pages scroll endlessly (Visual
Effects = 58 cards in one column). Each category now shows only the first 3 cards + a
"View all N" tile, with a sticky scroll-spy category nav to jump around. Page height is now
bounded by category count, not catalog size, and the full grid still lives one click away on
the category page.

### A Learn / Prompt Craft area that builds prompts (no LLM in-app)
Users wanted to learn to write strong UI prompts — proper terminology, mixing patterns,
guidance — not just copy a canned one. We added a `/learn` area: an interactive **Prompt
Playground**, a **Glossary**, **vague→precise rewrites**, and **guides**. The playground
**composes and scores a prompt you copy out**; it deliberately does NOT call an LLM, because
live generation needs an API key + serverless backend and would break the static / no-backend
model. The same prompt builder can later sit in front of a generation endpoint without changing
its UI. Learning content is content-as-code under `content/learn/`, read through the
`lib/learn.ts` seam and validated by Zod (bad data fails the build). See docs/learn-system.md.

### LLM access: remote MCP server + `llms.txt`, fed by a generated dataset
To make the library usable *by* AI agents (not just humans), we ship two things: `public/llms.txt`
(+ a full `llms-full.txt` dump) per the llmstxt.org convention, and a **remote MCP server** hosted
inside this same Next app (`app/api/[transport]/route.ts`, `mcp-handler` over Streamable HTTP at
`/api/mcp`). Chose **remote-on-Vercel** over a published `npx` stdio package so any client connects
by URL with no install; chose **stateless** Streamable HTTP so it needs no Redis and fits the free
Hobby tier. Both the `.txt` files and the MCP server are fed by **one** build-time generator
(`scripts/gen-llms.js`) that emits `lib/generated/vitrine-dataset.json`; the MCP route imports that
JSON **statically** rather than reading `content/` at runtime, because serverless functions only
bundle traced files (a runtime `fs` walk is unreliable on Vercel) and a static import is guaranteed
present. The generator is plain Node and re-walks the MDX itself — it can't import `lib/content.ts`,
which is `server-only` and throws outside Next's bundler. See docs/mcp-server.md.

### Page Templates: 10 themed categories + full-page wireframe previews
The pillar shipped as one flat "templates" category with 9 stub entries. Asked to "add all
possible templates," we restructured it into **10 themed categories / 69 templates** (marketing &
landing, pricing & conversion, auth & onboarding, app & dashboard, e-commerce, content &
editorial, portfolio & personal, account & settings, company & trust, system & utility). Each
template is a detailed, code-backed write-up (anatomy → how it works → layout → content → states →
a11y → pitfalls → variations) with **five tool-specific prompts** (Claude/ChatGPT/Gemini/v0/Cursor).
Card/preview visuals reuse the established "one spec → thumbnail + preview" scene system:
`registry/templates.tsx` renders a full-page **wireframe** inside a browser-window frame, one render
per layout *kind* keyed by slug (same cqw+em scaling as the layout/section/architecture scenes). This
keeps Page Templates as the distinct "page" tier above **Sections & Blocks** (organisms) and
**Components** (atoms). The two legacy entries were migrated (`saas-landing-hero` → marketing-landing,
`auth-card` → auth-onboarding); the old single category and the `auth`/`ecommerce`/`settings-profile`
catch-all subcategories were retired in favour of the granular taxonomy.
