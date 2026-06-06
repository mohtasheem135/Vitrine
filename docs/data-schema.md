# Data Schema

The schema is defined and enforced in [`lib/schema.ts`](../lib/schema.ts) with Zod.
**This doc and that file must always agree.** A design file whose frontmatter violates
the schema fails the build.

## Design frontmatter

Each `content/designs/<category>/<slug>.mdx` file begins with YAML frontmatter:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `slug` | string | ✅ | Globally unique; the URL is `/design/<slug>`. |
| `title` | string | ✅ | Display name. |
| `pillar` | string | ✅ | Must match a pillar `slug` in `taxonomy.json`. |
| `category` | string | ✅ | Must match a category `slug` within that pillar. |
| `subcategory` | string | ✅ | A subcategory `slug` within that category. |
| `tags` | string[] | – | Free-form; used by search and shown as chips. |
| `summary` | string | ✅ | One sentence; shown on cards + detail header. |
| `difficulty` | `beginner` \| `intermediate` \| `advanced` | – | Defaults to `intermediate`. |
| `stack` | string[] | – | Tech needed, e.g. `[react, tailwind, framer-motion]`. |
| `preview` | string | – | A live-demo id registered in `registry/previews.tsx`. Omit for image-only entries. |
| `images.cover` | string | – | Path under `/public`, e.g. `/img/<slug>/cover.png`. |
| `images.gallery` | string[] | – | Extra images/GIFs. |
| `whatItIs` | string | – | Shown in the sidebar "What it is" box. |
| `whereToUse` | string[] | – | Bulleted "good fit" list. |
| `whenNotToUse` | string[] | – | Bulleted "avoid when" list. |
| `related` | string[] | – | Other design slugs; falls back to same-category if empty. |
| `credit` | string | – | Optional source/inspiration. |
| `prompts` | Prompt[] | ✅ (≥1) | The AI recreate-prompts. See below. |

The **MDX body** (everything after the frontmatter) is the long-form write-up:
"How it works", a code block, and tips. Fenced code blocks get Shiki highlighting.

## Prompt object

Each item in `prompts`:

| Field | Type | Allowed values |
| --- | --- | --- |
| `tool` | enum | `claude`, `chatgpt`, `gemini`, `v0`, `cursor`, `lovable`, `generic` |
| `variant` | enum | `minimal`, `detailed`, `production`, `remix` |
| `body` | string | The prompt text (use YAML block scalar `\|` for multi-line). |

Convention: provide variants that escalate —
- **minimal** — a quick one-liner to sketch the idea,
- **detailed** — concrete requirements and props,
- **production** — full spec (types, a11y, reduced-motion, edge cases),
- **remix** — the pattern combined with a twist (animation, dark-mode, a second aesthetic).

Richer entries (e.g. design styles) carry a prompt per tool/surface — covering a Hero,
Card, Buttons/Inputs, and Pricing/Auth rendered in that style, across Claude, ChatGPT,
Gemini, v0, Cursor, and Lovable.

## YAML gotchas

- Don't start a list item with a quote followed by more text
  (`- "AI" or premium` breaks YAML). Quote the whole value or rephrase.
- Use the block scalar `|` for multi-line prompt bodies to preserve newlines.
- Keep `images.cover: ""` (empty) when there's no image — the detail page falls back to
  a live preview or a gradient placeholder.

## Taxonomy schema

`content/taxonomy.json` validates against `taxonomySchema`:

```
{ version?: number, pillars: Pillar[] }
Pillar    = { slug, title, description?, categories: Category[] }
Category  = { slug, title, description?, subcategories: Subcategory[] }
Subcategory = { slug, title }
```
