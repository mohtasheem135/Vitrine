// One-off generator for the Learn vocabulary / recipes / rewrites JSON.
// Run: node scripts/gen-learn-content.js  (re-runnable; overwrites the JSON files)
const fs = require("node:fs");
const path = require("node:path");
const DIR = path.join(process.cwd(), "content", "learn");

const t = (slug, term, domain, definition, example, aka = []) => ({ slug, term, domain, definition, example, aka });

const terms = [
  // ---- motion ----
  t("easing", "Easing", "motion", "The acceleration curve of an animation — ease-in, ease-out, ease-in-out, or a custom cubic-bezier. It is what makes motion feel mechanical vs natural.", "ease the entrance with cubic-bezier(0.16, 1, 0.3, 1) for a snappy settle", ["timing function", "bezier"]),
  t("stagger", "Stagger", "motion", "A cascading delay applied across sibling elements so they animate one after another instead of all at once.", "reveal the cards with a 60ms stagger", ["staggerChildren"]),
  t("spring", "Spring physics", "motion", "Motion driven by stiffness, damping and mass rather than a fixed duration, producing natural overshoot and settle.", "animate with a spring (stiffness 200, damping 20) instead of a duration", ["physics-based"]),
  t("keyframes", "Keyframes", "motion", "Named steps that define property values at points in a timeline (0%, 50%, 100%).", "a CSS @keyframes loop that pulses opacity from 0.4 to 1", []),
  t("transform-only", "Transform-only animation", "motion", "Animating transform/opacity only (translate, scale, rotate) so the GPU compositor handles it without triggering layout or paint.", "animate transform: translateY, never top, for 60fps", ["compositor-friendly", "gpu"]),
  t("scroll-driven", "Scroll-driven", "motion", "Animation progress tied to scroll position via useScroll / ScrollTimeline / scroll() rather than time.", "drive the parallax with a scroll-linked transform", ["scroll-linked"]),
  t("in-view", "In-view / entrance", "motion", "Animate an element the first time it enters the viewport, usually only once.", "fade and rise on whileInView, viewport once", ["whileInView", "reveal-on-scroll"]),
  t("parallax", "Parallax", "motion", "Layers moving at different speeds relative to scroll to imply depth.", "the background drifts at 0.3x scroll speed for parallax", []),
  t("magnetic", "Magnetic / cursor-follow", "motion", "An element that translates toward the pointer within a radius, easing back on leave.", "make the CTA magnetic, easing toward the cursor within 40px", ["cursor-follow"]),
  t("duration-delay", "Duration & delay", "motion", "How long an animation runs and how long it waits before starting.", "300ms duration, 80ms delay", []),
  t("orchestration", "Orchestration", "motion", "Coordinating several animations in sequence or parallel (delayChildren, staggerChildren, when).", "orchestrate with staggerChildren 0.06 and delayChildren 0.2", ["sequence"]),
  t("loop", "Loop / infinite", "motion", "An animation that repeats, optionally alternating direction.", "an infinite alternate float loop, 6s", ["infinite", "alternate"]),

  // ---- layout ----
  t("css-grid", "CSS Grid", "layout", "Two-dimensional, track-based layout (rows and columns) with gaps and spanning.", "a 12-column responsive grid, 24px gap", ["12-col"]),
  t("flexbox", "Flexbox", "layout", "One-dimensional layout along a main axis with alignment and wrapping.", "flex row, items-center, justify-between", []),
  t("bento", "Bento grid", "layout", "An asymmetric mosaic of varied-size tiles, like a bento box.", "a bento grid of mixed tile sizes, one feature tile spanning two rows", []),
  t("breakpoints", "Responsive breakpoints", "layout", "Width thresholds where the layout changes (sm/md/lg/xl).", "stack to a single column below md", ["sm md lg"]),
  t("container-query", "Container query", "layout", "Styles that respond to a container's width instead of the viewport's.", "use container queries so the card adapts to its column width", ["cqw"]),
  t("mobile-first", "Mobile-first", "layout", "Author base styles for small screens, then layer enhancements upward.", "mobile-first, then enhance the grid at lg", []),
  t("sticky", "Sticky / pinned", "layout", "An element that stays fixed within a scroll range (position: sticky).", "pin the visual while the text column scrolls", ["pinned"]),
  t("aspect-ratio", "Aspect ratio", "layout", "A locked width-to-height proportion for media or frames.", "keep the media at 16/9 aspect-ratio", []),
  t("whitespace", "Whitespace", "layout", "Intentional empty space that gives content room to breathe and creates focus.", "generous whitespace around a single headline", ["negative space"]),
  t("split-screen", "Split-screen", "layout", "Two equal panes side by side, often copy and media.", "split-screen hero, copy left, product image right", []),
  t("z-index", "Z-index / stacking", "layout", "The layering order of overlapping elements.", "raise the dialog above the backdrop with z-index", ["stacking context"]),

  // ---- style ----
  t("glassmorphism", "Glassmorphism", "style", "Frosted translucency: a semi-transparent fill plus backdrop-blur and a thin light border over a colorful backdrop.", "a glass card: bg-white/10, backdrop-blur-xl, white/20 border", ["frosted glass"]),
  t("neumorphism", "Neumorphism", "style", "Soft UI where elements share the background color and gain shape from paired inner and outer shadows.", "a neumorphic button with a soft inset and outer drop shadow", ["soft UI"]),
  t("neo-brutalism", "Neo-brutalism", "style", "Hard edges, thick black borders, flat offset shadows and loud color blocks.", "neo-brutalist card: 3px black border, 6px hard offset shadow", ["brutalist"]),
  t("minimalism", "Minimalism / Swiss", "style", "Restraint, grid discipline, type-led composition and abundant whitespace.", "swiss-minimal: mono palette, strong grid, type-led", ["swiss"]),
  t("aurora", "Aurora / mesh gradient", "style", "A multi-point blurred color blend resembling an aurora or fluid mesh.", "an aurora mesh-gradient background, indigo to fuchsia", ["mesh gradient"]),
  t("elevation", "Elevation / depth", "style", "Perceived height conveyed through layered, soft shadows.", "raise the card to elevation-2 on hover", ["depth"]),
  t("visual-hierarchy", "Visual hierarchy", "style", "Directing attention through size, weight, color and spacing contrast.", "strong hierarchy: one bold headline, muted subcopy, single accent CTA", []),
  t("retro", "Retro (Y2K / vaporwave)", "style", "Nostalgic aesthetics — neon, chrome, glossy gradients, pixel and CRT motifs.", "a y2k look: chrome type and glossy gradients", ["vaporwave", "y2k"]),
  t("monochrome", "Monochrome", "style", "A single-hue or grayscale palette for a calm, unified feel.", "a monochrome slate palette with one accent", []),

  // ---- color-effects ----
  t("oklch", "OKLCH / HSL", "color-effects", "Color models for authoring; OKLCH keeps perceived lightness even across hues, unlike HSL.", "define color tokens in OKLCH for even contrast across the scale", ["hsl"]),
  t("contrast-ratio", "Contrast ratio", "color-effects", "The luminance difference between fg and bg; WCAG AA needs 4.5:1 for body text.", "ensure at least 4.5:1 contrast for body text", ["wcag"]),
  t("gradient", "Gradient (linear/radial/conic)", "color-effects", "A smooth color transition by direction (linear), center (radial) or angle (conic).", "a conic-gradient border that rotates via an animated angle", []),
  t("glow-neon", "Glow / neon", "color-effects", "A luminous bloom created with colored blur or stacked colored box-shadows.", "a neon glow using two layered colored box-shadows", []),
  t("grain", "Noise / grain", "color-effects", "A subtle texture overlay that adds tactility and hides gradient banding.", "a faint film-grain overlay at 6% opacity", ["noise"]),
  t("blend-mode", "Blend mode", "color-effects", "How a layer composites with what's beneath it (multiply, screen, overlay, difference).", "mix-blend-mode: overlay on the gradient layer", []),
  t("backdrop-filter", "Backdrop-filter", "color-effects", "A filter applied to the content behind an element — blur, saturate, brightness.", "backdrop-blur plus backdrop-saturate on the sticky navbar", []),
  t("vignette", "Vignette / mask", "color-effects", "Darkened or faded edges (often a radial mask) that focus attention centrally.", "a soft radial vignette mask at the edges", ["mask"]),
  t("tokens", "Color tokens / theming", "color-effects", "Named, themeable color variables instead of hard-coded hexes.", "semantic tokens --bg, --fg, --accent with dark-mode overrides", ["design tokens"]),
  t("spotlight", "Spotlight", "color-effects", "A radial highlight that follows the cursor to reveal or emphasize.", "a spotlight glow that follows the pointer over the card", []),

  // ---- typography ----
  t("type-scale", "Type scale", "typography", "A ratio-based set of font sizes (e.g. 1.25 major third) for consistent hierarchy.", "a 1.25 modular type scale", ["modular scale"]),
  t("variable-font", "Variable font", "typography", "A single font file with adjustable axes (weight, width, slant) you can even animate.", "a variable font, animating the weight axis on hover", []),
  t("tracking", "Tracking / letter-spacing", "typography", "Uniform horizontal spacing between letters.", "tighten tracking to -0.02em on the display heading", ["letter-spacing"]),
  t("leading", "Leading / line-height", "typography", "Vertical spacing between lines of text.", "leading-relaxed (1.6) for body copy", ["line-height"]),
  t("text-balance", "Text wrap balance", "typography", "Evenly distributing words across wrapped lines (text-wrap: balance/pretty).", "balance the headline wrap so lines are even", []),
  t("font-pairing", "Font pairing", "typography", "Combining a display face with a readable body face that complement each other.", "pair a grotesk display with a humanist sans body", []),
  t("fluid-type", "Fluid type / clamp", "typography", "Viewport-responsive font sizing using clamp() between a min and max.", "a fluid headline: clamp(2rem, 5vw, 4rem)", []),
  t("text-effects", "Gradient / outline text", "typography", "Text filled with a clipped gradient, or rendered as outline/stroke only.", "gradient-clip the headline and use outline-only for the subhead", []),
  t("measure", "Measure / line length", "typography", "Characters per line; 45-75 reads best.", "cap the measure at about 65ch", ["line length"]),

  // ---- accessibility ----
  t("reduced-motion", "prefers-reduced-motion", "accessibility", "A media query to disable or soften animation for motion-sensitive users.", "guard all animation behind prefers-reduced-motion: no-preference", []),
  t("semantic-html", "Semantic HTML / landmarks", "accessibility", "Using meaningful elements (header, nav, main, section, footer) and a single h1.", "use semantic landmarks and exactly one h1", ["landmarks"]),
  t("aria", "ARIA roles & states", "accessibility", "Attributes that convey widget semantics to assistive tech (role, aria-expanded, aria-controls).", "aria-expanded and aria-controls on the accordion trigger", []),
  t("focus", "Focus management", "accessibility", "Visible focus rings, logical order, and trapping/restoring focus in overlays.", "trap focus in the dialog and restore it on close", ["focus-visible"]),
  t("keyboard", "Keyboard navigation", "accessibility", "Full operability without a mouse — Tab, Enter, Space, Esc, arrow keys.", "make the tabs operable with arrow keys", []),
  t("alt-text", "Alt text", "accessibility", "A concise text alternative describing an image's purpose.", "meaningful alt text on the cover image", []),
  t("color-independence", "Color independence", "accessibility", "Never convey meaning by color alone; pair it with text or an icon.", "pair the status color with an icon and label", []),
  t("visually-hidden", "Visually-hidden", "accessibility", "Off-screen text that remains available to screen readers.", "a visually-hidden label for the icon-only button", ["sr-only"]),
  t("touch-target", "Touch target", "accessibility", "A minimum ~44px interactive hit area for fingers.", "44px minimum touch targets", []),
  t("live-region", "Live region", "accessibility", "An aria-live area that announces dynamic updates politely or assertively.", "aria-live polite on the toast container", []),

  // ---- tech ----
  t("rsc", "Server vs Client Components", "tech", "React Server Components render on the server; add 'use client' only where you need state, effects or browser APIs.", "keep it a client component since it uses state", ["use client"]),
  t("tailwind", "Tailwind utilities", "tech", "Composing styles from atomic utility classes rather than writing custom CSS.", "style with Tailwind utilities, no custom CSS file", []),
  t("framer-motion", "framer-motion (motion)", "tech", "A React animation library with motion components, variants, AnimatePresence and useScroll.", "use framer-motion variants and AnimatePresence", ["motion"]),
  t("ts-props", "TypeScript props interface", "tech", "A typed contract for a component's inputs, with sensible defaults.", "a typed Props interface with sensible defaults", []),
  t("css-vars", "CSS custom properties", "tech", "Runtime CSS variables, settable per element and animatable via @property.", "expose --angle as a CSS variable and animate it", ["css variables"]),
  t("single-file", "Single-file component", "tech", "A self-contained, copy-paste-ready component in one file.", "deliver one self-contained .tsx file", []),
  t("headless", "Composition / headless", "tech", "Separating behavior from styling (headless logic, compound components, slots).", "headless behavior with a thin styled wrapper", ["compound components"]),
  t("rendering", "SSR / SSG / ISR", "tech", "When HTML is produced — per request, at build, or revalidated.", "statically generate it (SSG) with no client data fetch", []),
  t("intersection-observer", "IntersectionObserver", "tech", "A browser API to detect when elements enter the viewport without scroll handlers.", "reveal via IntersectionObserver and unobserve after the first time", []),

  // ---- quality ----
  t("production-ready", "Production-ready", "quality", "Robust, typed, accessible code that handles real-world states, not a happy-path sketch.", "production-ready: TypeScript, a11y, loading and empty states", []),
  t("responsive", "Responsive", "quality", "Adapts cleanly across screen sizes from small phones up.", "fully responsive from 320px upward", []),
  t("edge-cases", "Edge cases / empty states", "quality", "Explicitly handling no-data, loading, errors and overflowing content.", "handle empty, loading and long-content states", []),
  t("performance", "Performance budget", "quality", "Constraints that keep it fast — no layout thrash, lazy-load, minimal JS.", "no layout thrash and lazy-load anything below the fold", []),
  t("dark-mode", "Dark mode", "quality", "A class- or media-based dark theme with proper token overrides.", "class-based dark mode with .dark overrides", []),
  t("self-contained", "Self-contained", "quality", "No external assets or dependencies beyond those explicitly allowed.", "no external images; use inline SVG and CSS gradients", []),
  t("placeholder", "Realistic placeholder content", "quality", "Believable copy and data rather than lorem ipsum, so layout reads true.", "realistic placeholder copy, not lorem ipsum", []),
  t("rationale", "Ask for rationale", "quality", "Requesting a short explanation of key decisions to learn from the output.", "briefly explain the key design and a11y decisions", []),
  t("constraints-first", "Constraints first", "quality", "Stating hard limits up front so the model does not wander.", "constraints: Tailwind only, under 100 lines, no new dependencies", []),

  // ---- motion (more) ----
  t("shared-layout", "Shared-layout / FLIP", "motion", "Animating an element smoothly between two positions/sizes by measuring first/last and inverting (framer-motion layout / layoutId).", "animate the active tab indicator with a shared layoutId", ["layout animation"]),
  t("exit-animation", "Exit animation", "motion", "Animating an element out before it unmounts, which React cannot do alone — needs AnimatePresence or similar.", "fade and scale the modal out via AnimatePresence before it unmounts", []),
  // ---- layout (more) ----
  t("above-the-fold", "Above the fold", "layout", "The content visible without scrolling; what must communicate value and load first.", "keep the value prop and primary CTA above the fold", []),
  t("reading-pattern", "Z / F reading pattern", "layout", "How eyes scan a page (Z for sparse marketing, F for text-dense); arrange emphasis along it.", "lay the hero out along a Z pattern, CTA at the bottom-right", ["z-pattern", "f-pattern"]),

  // ---- color-effects (more) ----
  t("color-ramp", "Color ramp / scale", "color-effects", "A numbered lightness scale per hue (50–950) so you pick steps, not arbitrary hexes.", "use a 50 to 950 color ramp; surfaces at 50/900, text at 700/100", ["50-950"]),

  // ---- typography (more) ----
  t("hanging-punctuation", "Optical alignment", "typography", "Nudging punctuation/bullets outside the text box so edges read as straight.", "optically align the quote marks outside the margin", []),

  // ---- interaction ----
  t("ui-states", "Hover / focus / active / disabled", "interaction", "The interactive states every control needs designed, not just the default look.", "design hover, focus-visible, active and disabled states for the button", ["states"]),
  t("optimistic-ui", "Optimistic UI", "interaction", "Updating the UI immediately on an action and rolling back if the server rejects it, so it feels instant.", "optimistically add the item, reconcile or roll back on the server response", []),
  t("drag-and-drop", "Drag and drop", "interaction", "Pointer-driven reordering/moving with a drag handle, drop targets and a drag preview.", "drag-to-reorder the list with a handle, keyboard-accessible fallback", []),
  t("gestures", "Touch gestures", "interaction", "Swipe, pinch, long-press and drag interactions for touch devices.", "swipe-to-dismiss the card, with a velocity threshold", ["swipe", "pinch"]),
  t("keyboard-shortcuts", "Keyboard shortcuts", "interaction", "Accelerators for power users (cmd-K palette, j/k navigation) with a discoverable hint.", "a cmd-K command palette plus a visible shortcut hint", []),
  t("inline-edit", "Inline editing", "interaction", "Editing a value in place (click to edit) instead of a separate form/modal.", "click-to-edit the title inline, Enter to save, Esc to cancel", []),
  t("infinite-scroll", "Infinite scroll vs pagination", "interaction", "Loading more on scroll vs paged navigation; the trade-off for findability and footers.", "paginate the results (infinite scroll buries the footer)", []),
  t("affordance", "Affordance", "interaction", "Visual cues that signal how something can be used (a raised button looks pressable).", "give the drop zone a dashed border affordance", []),
  t("perceived-performance", "Perceived performance", "interaction", "Making things feel fast with instant feedback, skeletons and optimistic updates even when work is slow.", "show a skeleton instantly so it feels fast while data loads", []),

  // ---- content & UX ----
  t("microcopy", "Microcopy", "content", "The tiny functional text — buttons, hints, errors, empty states — that guides and reassures.", "write microcopy for the empty state that suggests the next action", []),
  t("empty-state", "Empty state", "content", "What a zero-data view shows: an explanation plus a clear first action, not a blank box.", "design an empty state with an illustration and a Create button", []),
  t("error-state", "Error state", "content", "A human, specific error message that says what happened and how to recover.", "show a recoverable error state with a retry action, not a stack trace", []),
  t("progressive-disclosure", "Progressive disclosure", "content", "Revealing complexity gradually (advanced options behind a toggle) so the default stays simple.", "hide advanced settings behind a progressive-disclosure toggle", []),
  t("cta-clarity", "Actionable CTA labels", "content", "Buttons that name the action and outcome (Start free trial) instead of vague verbs (Submit).", "label the CTA Start free trial, not Submit", []),
  t("label-vs-placeholder", "Label vs placeholder", "content", "A persistent visible label for every field; placeholders are hints, never the only label.", "use a persistent label, not a placeholder, for every field", []),
  t("content-hierarchy", "Content hierarchy", "content", "Ordering and weighting content by importance so the eye lands on the right thing first.", "lead with the benefit, then features, then proof", []),
  t("scannability", "Scannability", "content", "Structuring text so it can be skimmed — short paragraphs, headings, lists, bolding.", "make it scannable: short paragraphs, descriptive subheads, key terms bolded", []),

  // ---- tech (more) ----
  t("suspense-boundary", "Suspense boundary", "tech", "A <Suspense> wrapper with a fallback that lets part of the tree stream while data loads.", "wrap the slow widget in a Suspense boundary with a skeleton fallback", []),
  t("progressive-enhancement", "Progressive enhancement", "tech", "Start with working HTML/CSS, layer JS on top, so the core works without JS.", "progressively enhance the form so it submits without JS", []),

  // ---- quality (more) ----
  t("graceful-degradation", "Graceful degradation", "quality", "Falling back sensibly when a feature is unsupported instead of breaking.", "if backdrop-filter is unsupported, fall back to a solid surface", []),
  t("i18n-ready", "Internationalization-ready", "quality", "Building so text length, direction (RTL) and locale formats can change without breaking layout.", "i18n-ready: no fixed widths on text, mirror for RTL", ["rtl"]),
];

const recipes = [
  {
    slug: "animated-hero",
    title: "Animated Hero",
    goal: "A landing hero that feels alive without being noisy.",
    surface: "Hero section",
    ingredients: ["split-hero", "text-split-reveal", "aurora-background", "magnetic-button"],
    terms: ["stagger", "easing", "transform-only", "reduced-motion"],
    modifiers: ["react-tailwind", "framer-motion", "responsive", "accessible", "reduced-motion", "production"],
    note: "Notice it names the motion precisely (staggered split-reveal, magnetic CTA) and pins a reduced-motion fallback — that is what separates it from 'make a cool animated hero'.",
  },
  {
    slug: "glass-pricing",
    title: "Glassmorphism Pricing",
    goal: "A three-tier pricing section with frosted glass cards.",
    surface: "Pricing section",
    ingredients: ["three-tier-pricing", "glassmorphism-card", "frosted-glass"],
    terms: ["glassmorphism", "contrast-ratio", "backdrop-filter", "elevation"],
    modifiers: ["react-tailwind", "responsive", "accessible", "dark-mode", "production"],
    note: "Glass over a flat background is invisible — the prompt should specify a colorful backdrop and check contrast on the translucent cards.",
  },
  {
    slug: "bento-features",
    title: "Bento Feature Grid",
    goal: "An asymmetric feature grid whose tiles reveal on scroll.",
    surface: "Feature section",
    ingredients: ["bento-features", "scroll-fade-cards", "soft-shadow"],
    terms: ["bento", "in-view", "stagger", "css-grid"],
    modifiers: ["react-tailwind", "framer-motion", "responsive", "reduced-motion"],
    note: "Asks for a bento layout (named) plus an in-view stagger, so the reveal is specific rather than 'animate the cards'.",
  },
  {
    slug: "scrollytelling",
    title: "Scrollytelling Section",
    goal: "A sticky visual that updates as narrative steps scroll past.",
    surface: "Scroll section",
    ingredients: ["sticky-scroll-narrative", "scroll-reveal", "parallax-scroll"],
    terms: ["scroll-driven", "sticky", "parallax", "reduced-motion"],
    modifiers: ["react-tailwind", "framer-motion", "responsive", "reduced-motion", "production"],
    note: "Scroll-linked work is easy to get wrong; the prompt names useScroll, the sticky range, and a reduced-motion fallback that just stacks the steps.",
  },
  {
    slug: "neon-cta",
    title: "Neon Gradient CTA",
    goal: "A bold call-to-action card with a glowing animated border.",
    surface: "CTA section",
    ingredients: ["gradient-cta", "neon-glow", "animated-gradient-border"],
    terms: ["glow-neon", "gradient", "css-vars", "contrast-ratio"],
    modifiers: ["react-tailwind", "responsive", "accessible", "dark-mode"],
    note: "Specifies the glow technique (layered shadows / animated conic border via a CSS variable) and reminds the model to keep text contrast on the bright background.",
  },
  {
    slug: "minimal-landing",
    title: "Minimal SaaS Landing",
    goal: "A restrained, type-led landing page that still converts.",
    surface: "Full landing page",
    ingredients: ["saas-landing-hero", "feature-grid", "logo-cloud", "three-tier-pricing"],
    terms: ["minimalism", "type-scale", "whitespace", "visual-hierarchy"],
    modifiers: ["react-tailwind", "responsive", "accessible", "dark-mode", "production"],
    note: "Leads with aesthetic and typographic terms (swiss-minimal, modular scale, hierarchy) instead of just listing sections.",
  },
  {
    slug: "dashboard-shell",
    title: "Dashboard Shell",
    goal: "An app shell with a sidebar, top bar and a stats grid.",
    surface: "Dashboard",
    ingredients: ["sticky-header", "stat-card", "metrics-section", "multi-column-footer"],
    terms: ["css-grid", "sticky", "ui-states", "responsive"],
    modifiers: ["react-tailwind", "responsive", "accessible", "dark-mode", "production"],
    note: "Names the shell structure (sidebar + sticky top bar + content grid) and the stat-card anatomy, instead of just asking for a dashboard.",
  },
  {
    slug: "auth-screen",
    title: "Auth Screen",
    goal: "A polished sign-in / sign-up screen with a real form.",
    surface: "Form",
    ingredients: ["signup-hero", "glass-card", "form-architecture"],
    terms: ["label-vs-placeholder", "ui-states", "error-state", "contrast-ratio"],
    modifiers: ["react-tailwind", "responsive", "accessible", "production"],
    note: "Pulls in form architecture so validation, error states and labels are specified — the parts a bare 'make a login form' always misses.",
  },
  {
    slug: "scroll-story",
    title: "Scrollytelling Story",
    goal: "A narrative section that animates as you scroll.",
    surface: "Scroll section",
    ingredients: ["sticky-scroll-narrative", "parallax-scroll", "reveal-on-scroll"],
    terms: ["scroll-driven", "parallax", "in-view", "reduced-motion"],
    modifiers: ["react-tailwind", "framer-motion", "responsive", "reduced-motion", "production"],
    note: "Distinguishes scroll-linked (useScroll) from in-view reveals and demands a reduced-motion fallback — the two things scroll prompts get wrong.",
  },
  {
    slug: "kinetic-headline",
    title: "Kinetic Headline Hero",
    goal: "A hero whose headline is the motion centerpiece.",
    surface: "Hero section",
    ingredients: ["centered-hero", "kinetic-typography", "text-scramble"],
    terms: ["stagger", "easing", "variable-font", "reduced-motion"],
    modifiers: ["react-tailwind", "framer-motion", "responsive", "reduced-motion"],
    note: "Specifies the type motion (per-character stagger, variable-font weight) instead of asking for 'animated text'.",
  },
  {
    slug: "social-proof-wall",
    title: "Social Proof Wall",
    goal: "Logos plus a testimonial wall that builds trust.",
    surface: "Social proof section",
    ingredients: ["logo-cloud", "testimonial-wall", "stats-band"],
    terms: ["visual-hierarchy", "whitespace", "content-hierarchy", "scannability"],
    modifiers: ["react-tailwind", "responsive", "accessible", "dark-mode"],
    note: "Frames it around hierarchy and scannability so the proof reads at a glance, not as a wall of text.",
  },
  {
    slug: "marketing-footer",
    title: "Marketing Footer",
    goal: "A multi-column footer with a newsletter capture.",
    surface: "Footer",
    ingredients: ["multi-column-footer", "newsletter-footer"],
    terms: ["css-grid", "semantic-html", "label-vs-placeholder", "contrast-ratio"],
    modifiers: ["react-tailwind", "responsive", "accessible"],
    note: "Asks for semantic landmarks and a properly labelled newsletter field, the bits a quick footer prompt skips.",
  },
];

const rewrites = [
  {
    slug: "animated-hero",
    title: "An animated hero",
    goal: "A hero section with motion.",
    vague: "Create me a great animated hero section.",
    precise:
      "Build a responsive hero section in React + Tailwind + framer-motion. Layout: split-screen, headline and two CTAs on the left, a product screenshot on the right (stacks to one column below md). Motion: the headline animates in as a split-character reveal — each word/character rises 16px with opacity 0 to 1, eased with cubic-bezier(0.16, 1, 0.3, 1), 40ms stagger; the primary CTA is magnetic, easing toward the cursor within a 40px radius. Background: a subtle aurora mesh-gradient. Constraints: animate transform/opacity only (60fps), wrap all motion in a prefers-reduced-motion: no-preference guard, semantic landmarks with one h1, 4.5:1 text contrast. Deliver one self-contained .tsx file with realistic placeholder copy.",
    notes: [
      "Names the layout (split-screen) and responsive behavior instead of leaving it to chance.",
      "Specifies the motion in real terms: split-character reveal, stagger value, easing curve, magnetic radius.",
      "Adds the constraints pros always include — transform-only, prefers-reduced-motion, contrast, single file.",
    ],
  },
  {
    slug: "card-hover",
    title: "A card hover effect",
    goal: "Make cards feel interactive on hover.",
    vague: "Add a nice hover effect to the cards.",
    precise:
      "Add a hover and focus-visible interaction to the cards (React + Tailwind). On hover: lift with translateY(-4px) and raise elevation (a softer, larger shadow), 200ms ease-out; a spotlight radial highlight follows the cursor across the card surface. Animate transform and box-shadow only. Mirror the same state on keyboard focus-visible, and disable the lift under prefers-reduced-motion. Keep the card a single focusable link with a visible focus ring.",
    notes: [
      "Turns 'nice' into specific properties: translateY lift, elevation change, spotlight, 200ms ease-out.",
      "Covers keyboard parity (focus-visible) and reduced motion — the parts 'nice' hides.",
      "Pins it to compositor-friendly properties so it stays smooth.",
    ],
  },
  {
    slug: "pricing-page",
    title: "A pricing section",
    goal: "A modern pricing layout.",
    vague: "Create a modern pricing page.",
    precise:
      "Build a responsive pricing section in React + Tailwind: three tiers (Free, Pro, Team) in a 3-column grid that stacks on mobile, with the middle plan highlighted as most-popular (raised, accent border). Each card has plan name, price with a /mo unit, a feature checklist with check icons, and a CTA. Add an accessible monthly/annual toggle (a real switch with aria-pressed) that updates the prices. Use semantic markup, ensure 4.5:1 contrast, and handle a long feature list gracefully. Production-ready with a typed Props interface for a plan.",
    notes: [
      "Defines the actual structure (tiers, highlighted plan, toggle) rather than the mood word 'modern'.",
      "Calls out the accessible toggle and contrast explicitly.",
      "Asks for a typed data shape and an edge case (long feature list).",
    ],
  },
  {
    slug: "background",
    title: "A section background",
    goal: "An eye-catching background.",
    vague: "Give the section an awesome background.",
    precise:
      "Create a decorative background for the section using only CSS/inline SVG (no images). Layer: an aurora mesh-gradient (indigo to fuchsia to cyan), a faint film-grain overlay at 6% opacity using mix-blend-mode: overlay, and a soft radial vignette mask at the edges. It must sit behind content with pointer-events: none, respect dark mode, and never reduce text contrast below 4.5:1. Keep it GPU-cheap — no per-frame JavaScript.",
    notes: [
      "Replaces 'awesome' with named techniques: mesh gradient, grain + blend mode, vignette mask.",
      "Adds the constraints that keep a background usable: behind content, pointer-events none, contrast, no JS.",
      "Bans external images so it is self-contained.",
    ],
  },
  {
    slug: "loader",
    title: "A loading animation",
    goal: "A loading state.",
    vague: "Add a loading animation.",
    precise:
      "Add a loading indicator in React + Tailwind for an async data area. Use a skeleton screen that mirrors the final layout (cards with shimmering placeholder bars), animated with a CSS @keyframes shimmer (transform/opacity only, ~1.5s loop). Expose it via role=status and aria-busy with a visually-hidden 'Loading' label, and replace it with the content on resolve. Provide a prefers-reduced-motion fallback that shows a static skeleton without the shimmer.",
    notes: [
      "Chooses a specific pattern (skeleton that mirrors layout) over a generic spinner.",
      "Adds the screen-reader semantics (role=status, aria-busy, visually-hidden label) that loaders usually miss.",
      "Specifies the keyframe technique and a reduced-motion fallback.",
    ],
  },
  {
    slug: "navbar",
    title: "A navbar",
    goal: "A site header.",
    vague: "Make a professional navbar.",
    precise:
      "Build a responsive site header in React + Tailwind inside a semantic <nav>. Desktop: logo left, centered links, a CTA right. Mobile: a hamburger that toggles a slide-in menu with aria-expanded/aria-controls, focus trapped while open and restored on close, closable with Esc. Make it sticky with a backdrop-blur and a subtle bottom border that appears once scrolled. Keyboard operable throughout, 44px touch targets, and a visible focus ring on every interactive element.",
    notes: [
      "Defines responsive behavior and the mobile menu mechanics instead of the word 'professional'.",
      "Specifies the full a11y contract: aria-expanded, focus trap/restore, Esc, focus ring, touch targets.",
      "Names the sticky + backdrop-blur-on-scroll detail that makes it feel polished.",
    ],
  },
  {
    slug: "dashboard",
    title: "A dashboard",
    goal: "An admin/app dashboard.",
    vague: "Build me a dashboard.",
    precise:
      "Build a responsive dashboard shell in React + Tailwind. Layout: a fixed left sidebar (collapsible on mobile into a drawer), a sticky top bar with search and an avatar menu, and a main content area. The content is a responsive CSS grid of stat cards (label, big value, trend delta with an up/down arrow and color) above a larger chart placeholder and a recent-activity table. Use semantic landmarks (nav, main), keyboard-operable nav with visible focus, 4.5:1 contrast, and class-based dark mode. Type the data shapes (Stat, Activity). Handle loading (skeletons) and empty states. One self-contained file with realistic placeholder data.",
    notes: [
      "Defines the shell (sidebar + sticky top bar + grid) instead of leaving 'dashboard' open to interpretation.",
      "Specifies the stat-card anatomy and asks for typed data shapes.",
      "Calls for loading skeletons and empty states — the states a demo dashboard always omits.",
    ],
  },
  {
    slug: "testimonials",
    title: "A testimonials section",
    goal: "Show customer quotes.",
    vague: "Add some testimonials.",
    precise:
      "Build a testimonial wall in React + Tailwind: a responsive multi-column masonry of quote cards (3 columns at lg, 1 on mobile). Each card has a 5-star row, the quote, and an author block with avatar, name and role. Lead the section with a short eyebrow and headline for content hierarchy. Keep quotes scannable (short, varied lengths). Semantic markup with blockquote and cite, meaningful alt text on avatars, 4.5:1 contrast, dark-mode friendly. Type a Testimonial interface and map over realistic placeholder data.",
    notes: [
      "Names the layout (masonry, column counts) and the card anatomy rather than 'some testimonials'.",
      "Adds content terms — hierarchy, scannability — so it reads at a glance.",
      "Specifies semantic blockquote/cite and avatar alt text for accessibility.",
    ],
  },
  {
    slug: "signup-form",
    title: "A signup form",
    goal: "Collect account details.",
    vague: "Create a signup form.",
    precise:
      "Build an accessible signup form in React + Tailwind with TypeScript. Fields: name, email, password (with a show/hide toggle and a strength hint). Every field has a persistent visible label (not a placeholder-as-label), associated via htmlFor/id, with inline validation messages tied by aria-describedby and aria-invalid on error. Validate with a Zod schema; show field-level errors on blur and a form-level error on submit failure. Handle submitting (disabled button + spinner) and success states. Keyboard operable, visible focus rings, 44px targets. One self-contained component.",
    notes: [
      "Turns 'a form' into a real field list with validation, error wiring and submission states.",
      "Specifies the label-vs-placeholder rule and the ARIA error associations.",
      "Names a schema (Zod) so validation is structured, not ad-hoc.",
    ],
  },
  {
    slug: "empty-state",
    title: "An empty state",
    goal: "What to show with no data.",
    vague: "Show something when there's no data.",
    precise:
      "Design an empty state for a list view in React + Tailwind. Center a simple inline-SVG illustration, a short headline naming what's missing, one line of microcopy explaining how to get started, and a single primary CTA for the first action (e.g. Create your first project). Keep it calm and reassuring, not an error. Make it responsive, dark-mode friendly, with the CTA keyboard-focusable and 4.5:1 contrast. Distinguish it clearly from the loading and error states.",
    notes: [
      "Treats the empty state as designed content (illustration + microcopy + first-action CTA), not a blank div.",
      "Specifies tone (reassuring, not an error) and distinguishes it from loading/error.",
      "Self-contained inline SVG keeps it dependency-free.",
    ],
  },
  {
    slug: "dark-mode",
    title: "Dark mode",
    goal: "Add a light/dark theme.",
    vague: "Add dark mode.",
    precise:
      "Add class-based dark mode to a React + Tailwind app. Define semantic CSS custom properties (--bg, --fg, --muted, --border, --accent) with light values on :root and overrides under .dark, and reference them through Tailwind. Add a toggle that persists the choice to localStorage and respects prefers-color-scheme on first visit. Prevent the flash of wrong theme with a tiny inline script in the head that sets the class before paint. Re-check that text keeps 4.5:1 contrast in both themes, and that elevation/shadows are tuned for dark (lighter surfaces, softer shadows).",
    notes: [
      "Specifies the mechanism — semantic tokens reassigned under .dark — instead of hardcoding two color sets.",
      "Calls out the no-flash inline script and system-preference default, the parts that are easy to forget.",
      "Reminds the model to re-verify contrast and tune elevation for dark, not just invert colors.",
    ],
  },
  {
    slug: "responsive",
    title: "Make it responsive",
    goal: "Work on phones and desktop.",
    vague: "Make it responsive.",
    precise:
      "Make this component responsive, mobile-first. Author the base styles for ~360px, then layer Tailwind breakpoints: single column below md, two at md, three at lg, with a 16–24px gap. Collapse the horizontal nav into a hamburger + drawer below md. Use fluid type (clamp) for the headline, cap body measure at ~65ch, and set explicit aspect-ratio on media to avoid layout shift. Ensure 44px touch targets and no horizontal overflow at any width from 320px up.",
    notes: [
      "Names the exact breakpoint behavior per region instead of the word 'responsive'.",
      "Adds mobile-first ordering, fluid type, measure cap and CLS-safe media.",
      "Specifies the nav collapse and touch targets — concrete, testable requirements.",
    ],
  },
];

fs.writeFileSync(path.join(DIR, "vocabulary.json"), JSON.stringify({ terms }, null, 2) + "\n");
fs.writeFileSync(path.join(DIR, "recipes.json"), JSON.stringify({ recipes }, null, 2) + "\n");
fs.writeFileSync(path.join(DIR, "rewrites.json"), JSON.stringify({ rewrites }, null, 2) + "\n");
console.log(`Wrote ${terms.length} terms, ${recipes.length} recipes, ${rewrites.length} rewrites to content/learn/`);
