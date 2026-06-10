# Folder Structure

```
vitrine/
├── app/
│   ├── layout.tsx                 # Root layout: fonts, <html>/<body>, global metadata
│   ├── globals.css                # Tailwind import, dark-mode variant, keyframes, code-block styles
│   ├── (site)/                    # Route group WITH header/footer chrome (no URL effect)
│   │   ├── layout.tsx             # SiteHeader + SiteFooter wrapper
│   │   ├── page.tsx               # Home / browse (hero + pillar grid + search)
│   │   ├── [pillar]/page.tsx      # Pillar page: categories + their designs
│   │   ├── [pillar]/[category]/page.tsx   # Category page: designs in a category
│   │   ├── design/[slug]/page.tsx # Design detail page (the centerpiece)
│   │   ├── map/page.tsx           # Index page (route /map): full taxonomy map (pillar tabs → category → subcategory → entries), filterable
│   │   ├── guide/page.tsx         # The Vitrine Guide: library index + end-to-end "build a whole site with AI" tutorial
│   │   ├── guide/examples.ts      # BUILDS data: 10 full page-by-page website builds rendered by the guide page
│   │   └── learn/                 # Learn / Prompt Craft (hub, playground, walkthroughs, glossary, rewrites, guides/[slug])
│   ├── preview/[slug]/            # Chrome-less route for iframe embedding
│   │   ├── page.tsx               # Looks up design.preview, renders it
│   │   └── preview-client.tsx     # Client lookup into the registry
│   └── api/[transport]/route.ts   # Remote MCP server (mcp-handler, Streamable HTTP) → /api/mcp
│
├── content/
│   ├── taxonomy.json              # Pillars → categories → subcategories (navigation tree)
│   ├── designs/<category>/<slug>.mdx   # One file per design (frontmatter + write-up)
│   └── learn/                     # Learn / Prompt Craft content (see docs/learn-system.md)
│       ├── vocabulary.json        # glossary terms
│       ├── recipes.json           # playground presets
│       ├── rewrites.json          # vague→precise examples
│       └── guides/<slug>.mdx      # written lessons
│
├── registry/
│   ├── previews.tsx               # "use client" map: preview id → full live demo (iframe route)
│   ├── previews-more.tsx          # additional live demos, merged into previews.tsx
│   ├── thumbs.tsx                 # map: design slug → compact card thumbnail (no hooks)
│   ├── thumbs-more.tsx            # additional thumbnails, merged into thumbs.tsx
│   ├── styles.tsx                 # design-style SPECS → StyleScene → auto thumb + preview per style
│   ├── effects.tsx                # visual-effect render specs → EffectScene → auto thumb + preview per effect
│   ├── motion.tsx                 # motion render specs → MotionScene → self-looping thumb + preview per pattern
│   ├── sections.tsx               # section/block renders → SectionScene → fluid (cqw+em) thumb + framed preview per block
│   ├── architecture.tsx           # frontend-architecture schematic diagrams → ArchScene (pyramid/tree/flow/layers/hub/…)
│   ├── layout.tsx                 # layout-structure wireframe diagrams → LayoutScene (grid/flex/shell/sticky/snap/…)
│   └── templates.tsx              # page-templates full-page wireframes → TemplateScene (landing/dashboard/auth/checkout/… in a browser frame)
│
├── lib/
│   ├── content.ts                 # THE data-access seam (reads + validates content)
│   ├── learn.ts                   # data-access seam for the Learn area (vocab/recipes/rewrites/guides)
│   ├── schema.ts                  # Zod schemas + TS types (single source of truth)
│   ├── theme.ts                   # Per-pillar accent colors + label maps (client-safe)
│   ├── utils.ts                   # cn(), slugify()
│   └── generated/                 # Build artifacts (git-ignored, rebuilt by gen-llms.js)
│       └── vitrine-dataset.json   # Machine dataset consumed by the MCP server
│
├── components/
│   ├── site-header.tsx            # Header + footer
│   ├── category-nav.tsx           # "use client" sticky scroll-spy category jump-nav (pillar pages)
│   ├── guide-toc.tsx              # "use client" sticky scroll-spy table of contents (the /guide page)
│   ├── browse-explorer.tsx        # "use client" search + pillar filter + card grid
│   ├── index-explorer.tsx         # "use client" filterable taxonomy tree for the /map page (pillar tabs + expandable subcategories)
│   ├── design-card.tsx            # Card used in all listings
│   ├── live-preview.tsx           # "use client" iframe wrapper with replay/open controls
│   ├── prompt-tabs.tsx            # "use client" prompt tabs + copy-to-clipboard
│   ├── theme-toggle.tsx           # "use client" day/night toggle + no-FOUC themeScript
│   ├── mdx-content.tsx            # renderMdx(): compiles an MDX body server-side
│   ├── prompt-playground.tsx      # "use client" Learn prompt builder (compose/mix/score)
│   ├── glossary-explorer.tsx      # "use client" terminology search/filter
│   └── copy-button.tsx            # "use client" small copy-to-clipboard button
│
├── scripts/
│   ├── gen-taxonomy-doc.js        # regenerates docs/taxonomy.md from taxonomy.json
│   ├── gen-learn-content.js       # (re)generates content/learn/{vocabulary,recipes,rewrites}.json
│   └── gen-llms.js                # generates public/llms{,-full}.txt + lib/generated/vitrine-dataset.json (predev/prebuild)
│
├── public/
│   ├── img/<slug>/...             # Optional cover/gallery images per design
│   ├── llms.txt                   # generated: concise llmstxt.org map (git-ignored)
│   └── llms-full.txt              # generated: full dump of every entry (git-ignored)
│
├── docs/                          # ← you are here (project documentation)
├── CLAUDE.md / AGENTS.md          # Agent instructions incl. the doc-sync rule
└── package.json                   # Scripts; package manager is npm
```

## Conventions

- **One design = one `.mdx` file** under `content/designs/<category-slug>/<design-slug>.mdx`.
- The folder name should match the design's `category` slug (organizational, not enforced).
- A design's `slug` must be globally unique (the loader throws on duplicates).
- Live demos live in `registry/previews.tsx` (+ `previews-more.tsx`), keyed by the `preview` id.
- **Card thumbnails** live in `registry/thumbs.tsx` (+ `thumbs-more.tsx`), keyed by design `slug`.
  They are pure JSX (no hooks / no `window` / no `fixed`) so many render cheaply in listings.
  A design with no thumbnail falls back to a gradient + title.
- Anything reading content goes through `lib/content.ts` — never read files in a page.
- **Theme**: day/night is class-based (`.dark` on `<html>`). The no-FOUC inline script
  (`themeScript` in `components/theme-toggle.tsx`) runs in `app/layout.tsx`'s `<head>`.
