@AGENTS.md

# Vitrine — Agent Guide

**Read [`docs/README.md`](docs/README.md) before starting any task.** The `docs/`
folder is the source of truth for how this project is structured and how to extend it.

## 🔁 Doc-sync rule (required)

Whenever you change **code, the content schema, the taxonomy, or the folder structure**,
you MUST update the matching file(s) in `docs/` in the **same change**:

| You changed… | Update… |
| --- | --- |
| `lib/schema.ts` (fields, enums) | `docs/data-schema.md` |
| `content/taxonomy.json` | run `node scripts/gen-taxonomy-doc.js` → `docs/taxonomy.md` |
| Folders / routes / key files | `docs/folder-structure.md` |
| Stack, data flow, rendering | `docs/architecture.md` |
| A notable trade-off or choice | append to `docs/decisions.md` |
| How authoring works | `docs/content-authoring.md` |
| Learn content / playground (`content/learn`, `lib/learn.ts`) | `docs/learn-system.md` |

Docs are how humans and AI navigate Vitrine — stale docs are a bug.

## Project conventions

- **Package manager: npm.** Use `npm install` / `npm run dev|build|start`. Do not
  introduce pnpm/yarn or a second lockfile.
- **Next.js 16**: `params` is a `Promise` — `await` it in pages. See AGENTS.md.
- **Content-as-code, no DB.** Designs are MDX; the taxonomy is JSON; demos are React.
- **One design = one file**: `content/designs/<category>/<slug>.mdx`. Slugs are globally
  unique. See `docs/content-authoring.md`.
- **All content reads go through `lib/content.ts`** — never read files directly in a page.
- **Live demos live in `registry/previews.tsx`**, keyed by the frontmatter `preview` id,
  and are embedded via the chrome-less `/preview/[slug]` iframe route.
- **The build is the safety net**: invalid frontmatter / duplicate slugs / bad taxonomy
  fail `npm run build`. Run it before committing content.

## Where things are

- Pages: `app/(site)/**` (with chrome) and `app/preview/[slug]/**` (iframe, no chrome).
- Data + types: `lib/content.ts`, `lib/schema.ts`.
- UI: `components/**`; per-pillar accents and labels: `lib/theme.ts`.
