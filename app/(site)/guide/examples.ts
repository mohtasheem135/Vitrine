/**
 * Data for the Guide page's "worked builds" — each is a COMPLETE, end-to-end
 * website build: a foundation prompt plus one prompt per page, in build order.
 * Rendered by app/(site)/guide/page.tsx. Plain data (no JSX) so it stays easy to
 * extend. `template` slugs link to the matching catalog detail page when present.
 */

export type BuildPage = { name: string; template?: string; prompt: string };
export type Build = {
  id: string;
  icon: string; // key into the icon map in page.tsx
  title: string;
  goal: string;
  look: string;
  sitemap: { name: string; slug?: string }[];
  foundation: string;
  pages: BuildPage[];
  reasons: [string, string][];
};

export const BUILDS: Build[] = [
  /* 1 ───────────────────────────── E-COMMERCE ───────────────────────────── */
  {
    id: "ecommerce",
    icon: "cart",
    title: "E-commerce store",
    goal: "Storefront → listing → product → cart → checkout → account",
    look: "Clean, trustworthy, image-forward — a minimal style, neutral zinc palette with one emerald accent.",
    sitemap: [
      { name: "Home", slug: "storefront-home" },
      { name: "Listing", slug: "product-listing" },
      { name: "Product", slug: "product-detail" },
      { name: "Cart", slug: "shopping-cart" },
      { name: "Checkout", slug: "checkout" },
      { name: "Confirmation", slug: "order-confirmation" },
      { name: "Auth", slug: "login" },
      { name: "Account", slug: "user-profile" },
    ],
    foundation: `You are building an e-commerce storefront in React + Tailwind + TypeScript. Design system for ALL pages: neutral zinc palette with one emerald accent; Inter font; 8pt spacing scale; rounded-xl cards; soft layered shadows; light + dark mode via a class on html. Build the shared shell first as reusable components: a sticky transparent-on-hero navbar (logo, category links, a search field, account menu, and a cart button with an item-count badge) and a multi-column footer (shop, company, support, newsletter). WCAG AA contrast, visible focus rings, prefers-reduced-motion respected. Set up the routes and a mock product data module so every page can import the same products.`,
    pages: [
      { name: "1 · Home / storefront", template: "storefront-home", prompt: `Inside the shell, build the storefront home: a full-width hero banner with a seasonal headline and a "Shop now" CTA over a product image; a row of category tiles; a "Featured" product grid (4→2 columns) using a reusable ProductCard (image, title, price, quick-add); a promo strip (free shipping / returns); and a newsletter signup band before the footer. Lazy-load below-the-fold imagery; one h1.` },
      { name: "2 · Product listing (PLP)", template: "product-listing", prompt: `Build the category/listing page: a filter sidebar (category, price range as a dual slider, size, color swatches, in-stock toggle), a top bar with result count and a sort select, and a responsive product-card grid with pagination. On mobile the filter sidebar becomes a bottom-sheet "Filters" drawer and the grid goes to one column. Provide a loading skeleton grid and a no-results empty state with a clear-filters action.` },
      { name: "3 · Product detail (PDP)", template: "product-detail", prompt: `Build the product detail page: two-column responsive layout — left an image gallery with a thumbnail strip, right the info (breadcrumb, title, price, rating, a variant selector with size as a segmented control and color as swatches, a quantity stepper, and a sticky add-to-cart on mobile). Below: a tabbed description and a reviews section. Out-of-stock disables the option with a back-in-stock notify; adding shows a spinner then a toast; use aria-live. Collapse to one column under 768px.` },
      { name: "4 · Cart", template: "shopping-cart", prompt: `Build the cart page: a list of line items (thumbnail, title, variant, a quantity stepper, line total, remove) beside a sticky order-summary panel (subtotal, shipping estimate, a promo-code field, total, and a "Checkout" button). Update totals optimistically as quantities change. Provide a friendly empty-cart state (icon, message, "Browse products") and a loading skeleton for the items.` },
      { name: "5 · Checkout", template: "checkout", prompt: `Build a single-page checkout: stacked sections for contact, shipping address, delivery method (radio cards), and payment, beside a sticky order summary with editable quantities. Validate each field inline with aria-describedby; show a submitting spinner and disable the pay button to prevent double-submit. Real form with associated labels and autoComplete tokens. Responsive: the summary moves below the form and becomes a collapsible bar on mobile.` },
      { name: "6 · Order confirmation", template: "order-confirmation", prompt: `Build the order confirmation page: a success checkmark, "Thank you" headline, the order number, an itemized summary, shipping address and estimated delivery, and "Track order" + "Continue shopping" buttons. Calm, reassuring tone; this returns a 200, not an error style.` },
      { name: "7 · Auth (login + signup)", template: "login", prompt: `Build centered login and signup pages on a plain background: a card with the logo, heading, email + password fields (show/hide toggle), a primary button, an "or" divider, and Google + Apple SSO buttons. Signup adds a name field, a password-strength meter, and a terms checkbox. Real forms with labels, autoComplete (email, current-password / new-password), inline validation, and a switch link between the two.` },
      { name: "8 · Account", template: "user-profile", prompt: `Build the account area: a profile header (avatar, name, email) with tabs for Orders, Addresses, Payment methods, and Settings. The Orders tab lists past orders (number, date, status badge, total, "View") with an empty state for new customers. Settings groups editable fields with a sticky save bar. Reuse the app's form and table components.` },
    ],
    reasons: [
      ["segmented control / swatches", "the right control per variant type, not generic dropdowns."],
      ["sticky add-to-cart / sticky order summary", "the conversion details a real store lives or dies on."],
      ["loading skeleton / empty state / out-of-stock", "name every state on every page, not just the happy path."],
    ],
  },

  /* 2 ───────────────────────────── CLINIC ───────────────────────────────── */
  {
    id: "clinic",
    icon: "stethoscope",
    title: "Doctor / clinic website",
    goal: "Home → services → doctors → booking → articles → contact",
    look: "Calm, reassuring, accessible — Scandinavian / minimal, muted teal and warm neutrals, large legible type.",
    sitemap: [
      { name: "Home", slug: "product-landing" },
      { name: "Services", slug: "feature-grid" },
      { name: "About", slug: "about-company" },
      { name: "Doctors", slug: "team-page" },
      { name: "Book", slug: "contact-page" },
      { name: "Articles", slug: "blog-index" },
      { name: "Article", slug: "blog-article" },
      { name: "Contact", slug: "contact-page" },
    ],
    foundation: `You are building a clinic website in React + Tailwind. Tone: calm, reassuring, trustworthy. Design system: muted teal with warm neutrals; generous whitespace; large legible type (min 16px body, comfortable line-height); rounded-2xl cards; gentle shadows; WCAG AA contrast and 44px tap targets. Build the shared shell first: a sticky header (clinic name, primary nav, a phone number, and a prominent "Book appointment" button) and a footer with hours, address, a map link and emergency info. Friendly, human imagery placeholders. prefers-reduced-motion respected.`,
    pages: [
      { name: "1 · Home", template: "product-landing", prompt: `Build the home page: a warm hero (headline, reassuring subhead, "Book appointment" + "Call us" buttons, a doctor/clinic photo); a services preview grid (4 cards linking out); a "Why choose us" trust row with stats; an insurance/partner logo cloud; a short testimonials section; and a closing CTA band. One h1; gentle fade-and-rise on scroll.` },
      { name: "2 · Services", template: "feature-grid", prompt: `Build the services page: an intro header, then a responsive grid of service cards (icon, name, one-line description, "Learn more"). Below, an alternating detail section (image + text) for the top services, and a CTA to book. Stack to one column on mobile.` },
      { name: "3 · About", template: "about-company", prompt: `Build the about page: a mission statement hero, the clinic's story, a values list, a small stats band (years, patients, doctors), and a team teaser linking to the Doctors page. Readable measure; clear heading hierarchy.` },
      { name: "4 · Doctors", template: "team-page", prompt: `Build the doctors page: a filterable grid of doctor cards (photo, name, specialty, languages, "Book"). A simple specialty filter row at the top. Each card links to a profile. Provide a loading skeleton and a no-results state. Responsive 3→2→1 columns.` },
      { name: "5 · Book appointment", template: "contact-page", prompt: `Build the booking page: a centered single-column form on a calm background — full name, phone, email, department (select), preferred doctor (select), date (date picker), time (a grid of selectable time-slot chips), and a notes textarea, plus a clear "Request appointment" button. Validate inline with friendly messages; show a submitting spinner; on success show a confirmation card with next steps. Associated labels, autoComplete, aria-describedby; reassure that this is a request, not a charge.` },
      { name: "6 · Articles index", template: "blog-index", prompt: `Build the health-articles index: a featured article, a category filter, and a responsive grid of article cards (image, category, title, reading time). Pagination at the bottom; empty state if a category has no posts.` },
      { name: "7 · Article", template: "blog-article", prompt: `Build the article page: a centered ~68ch column — category eyebrow, headline, author row (avatar, name, date, reading time), a hero image, then prose with clear hierarchy, blockquotes, figures with captions, and a "Book an appointment" CTA at the end. One h1; print-friendly.` },
      { name: "8 · Contact", template: "contact-page", prompt: `Build the contact page: a two-column layout — a contact form (name, email, message) on the left, and on the right the address, hours table, phone, an embedded map placeholder, and emergency information. Inline validation and a success state.` },
    ],
    reasons: [
      ["calm, reassuring, trustworthy", "the tone the model turns into color, spacing, and copy across every page."],
      ["time-slot chips / date picker", "the correct booking controls, not free-text fields."],
      ["WCAG AA / 44px tap targets", "healthcare skews older and accessibility-sensitive — bake it into the foundation."],
    ],
  },

  /* 3 ───────────────────────────── HOSPITAL ─────────────────────────────── */
  {
    id: "hospital",
    icon: "building",
    title: "Hospital website",
    goal: "Big-site IA: home → departments → find-a-doctor → portal → locations → careers → news",
    look: "Institutional and trustworthy — clean blue + neutrals, strong typographic hierarchy, IA-first.",
    sitemap: [
      { name: "Home", slug: "product-landing" },
      { name: "Departments", slug: "bento-features" },
      { name: "Find a doctor", slug: "data-table-view" },
      { name: "Portal login", slug: "login" },
      { name: "Patient dashboard", slug: "analytics-dashboard" },
      { name: "Locations", slug: "contact-page" },
      { name: "Careers", slug: "careers" },
      { name: "News", slug: "blog-index" },
    ],
    foundation: `You are building a large hospital website in React + Tailwind. Priorities: clear information architecture and wayfinding, plus an always-visible emergency path. Design system: trustworthy blue with clean neutrals; strong typographic hierarchy; AA+ contrast; generous spacing. Build the shell first: a slim top utility bar (locations, find a doctor, patient login, language switcher) above a main nav with a mega-menu organizing departments and services, plus a persistent high-contrast "Emergency / ER wait times" button that never scrolls away. A comprehensive sitemap footer. Keyboard-navigable with skip links.`,
    pages: [
      { name: "1 · Home", template: "product-landing", prompt: `Build the home page: a dismissible announcement banner for urgent notices at the very top; a hero with three primary tasks (Find a doctor, Book appointment, Pay a bill) as large cards; a departments preview; a "Patient resources" section; stats (beds, doctors, locations); recent news; and the emergency strip. Clear, scannable, high-contrast.` },
      { name: "2 · Departments", template: "bento-features", prompt: `Build the departments overview as a bento grid of department tiles (icon, name, short blurb), with the most-used departments larger. Each links to a department detail page. Above, a search/filter for departments. Responsive bento that reflows to one column on mobile.` },
      { name: "3 · Department detail", prompt: `Build a department detail page: a header (name, overview, "Book in this department"), a conditions-treated list, a doctors-in-this-department grid, location/hours, and FAQs as an accordion. Sticky in-page sub-nav linking to each section.` },
      { name: "4 · Find a doctor", template: "data-table-view", prompt: `Build the doctor directory: a filter sidebar (specialty, location, language, accepting-new-patients toggle) plus a search input with debounced results, a responsive card grid (photo, name, specialty, location, rating, "Book"), a result count + sort control, and pagination. No-results empty state with clear-filters; loading skeleton grid; on mobile filters open in a bottom-sheet drawer. Semantic landmarks and keyboard-operable filters.` },
      { name: "5 · Patient portal — login", template: "login", prompt: `Build a secure patient-portal login: a centered card with email + password (show/hide), "Remember me", "Forgot password", and a clear note about privacy/HIPAA. Strong inline validation and an error region with aria-live. Link to "Create account" and "Pay as guest".` },
      { name: "6 · Patient dashboard", template: "analytics-dashboard", prompt: `Build the patient dashboard inside an app shell with a sidebar (Overview, Appointments, Records, Messages, Billing). Overview shows upcoming-appointment cards, recent test results, unread messages, and a balance-due card. Each data region defines loading (skeleton), empty, and error states. Accessible tables for records.` },
      { name: "7 · Locations", template: "contact-page", prompt: `Build the locations page: a searchable list of facilities beside a map with synced pins; each location card shows address, hours, phone, services, and "Get directions". Filter by service. Responsive: list above map on mobile with a "Map/List" toggle.` },
      { name: "8 · Careers", template: "careers", prompt: `Build the careers page: a culture hero, a benefits/perks grid, and a filterable open-roles list (department, location, type) with each role expanding to details and an "Apply" CTA. Empty state when filters match nothing.` },
      { name: "9 · News", template: "blog-index", prompt: `Build the news/press index: a lead story, a grid of news cards (date, category, title), and category filters with pagination. Link each to an article page reusing the editorial article layout.` },
    ],
    reasons: [
      ["mega-menu / utility bar / comprehensive sitemap", "how a many-section institutional site stays navigable."],
      ["always-visible emergency path", "the hospital-specific rule that overrides aesthetics."],
      ["loading / empty / error on the portal", "the portal is an app — every data view needs all three states."],
    ],
  },

  /* 4 ───────────────────────────── DASHBOARD APP ────────────────────────── */
  {
    id: "dashboard",
    icon: "chart",
    title: "Analytics dashboard (web app)",
    goal: "Auth → dashboard → reports → detail → settings → billing → profile",
    look: "Dense, calm, dark-mode-first — monochrome slate with one cyan accent, numbers-optimized type.",
    sitemap: [
      { name: "Login", slug: "login" },
      { name: "Dashboard", slug: "analytics-dashboard" },
      { name: "Reports", slug: "data-table-view" },
      { name: "Settings", slug: "settings" },
      { name: "Billing", slug: "billing" },
      { name: "Profile", slug: "user-profile" },
    ],
    foundation: `You are building a data analytics web app in React + Tailwind + TypeScript, dark-mode-first. Design system: monochrome slate palette with one cyan accent; information-dense spacing; a type scale optimized for numbers (tabular-nums); 1px hairline borders over heavy shadows. Build the app shell once: a collapsible left sidebar (sections + icons), a top bar (breadcrumb, global search, notifications, avatar menu), and a main content region. EVERY data view must define loading (skeleton), empty, and error states. Keyboard navigable; AA contrast on charts and text; reduced-motion respected.`,
    pages: [
      { name: "1 · Login", template: "login", prompt: `Build a centered login on the dark base: a card with logo, email + password (show/hide), SSO (Google + SAML), "Remember me", and an inline error region (aria-live). Validate before submit; show a submitting spinner.` },
      { name: "2 · Dashboard home", template: "analytics-dashboard", prompt: `Inside the shell, build the dashboard: a row of four KPI stat cards (label, big tabular number, delta vs last period with up/down color, sparkline); a two-thirds main chart card with a time-range segmented control beside a one-third breakdown list; and a recent-activity table (sortable columns, status badges, pagination). Cards go 4→2→1; the chart row stacks under 1024px. Placeholder chart components with clear props; skeletons while loading; empty state for new workspaces.` },
      { name: "3 · Reports (data table)", template: "data-table-view", prompt: `Build the reports table page: a toolbar (search, column filters, a date-range picker, export, and bulk-action buttons enabled on selection), then a dense data table with sticky header, sortable columns, row checkboxes, status badges, row actions, and pagination (or virtualized rows for large sets). Loading skeleton rows, an empty state, and an error retry state.` },
      { name: "4 · Entity detail", prompt: `Build a detail/drill-down page for a single record: a header with title, status, and primary actions; a tabbed body (Overview, Activity, Settings); summary stat cards; and a related-items table. Back-to-list breadcrumb. Define loading/empty/error per tab.` },
      { name: "5 · Settings", template: "settings", prompt: `Build the settings page: a left section nav (General, Members, Notifications, API keys, Danger zone) beside grouped forms with toggles and a sticky save bar that appears when the form is dirty. Notifications is a channel-by-event matrix of toggles; API keys lists keys with a create flow showing the secret once and a revoke confirm. Destructive actions use a confirm dialog.` },
      { name: "6 · Billing", template: "billing", prompt: `Build the billing page: a current-plan card with usage meters, a payment-method card, and an invoices table (date, amount, status badge, download). An "Upgrade" path opens a plan-comparison. Empty state before the first invoice.` },
      { name: "7 · Profile", template: "user-profile", prompt: `Build the profile page: avatar upload, name/email fields, password change, connected accounts, and session management (active sessions list with "Sign out"). Sticky save bar; inline validation; success toast.` },
    ],
    reasons: [
      ["app shell / collapsible sidebar", "the persistent chrome every app page lives in — built once."],
      ["tabular-nums / sparkline / delta", "the vocabulary that makes numbers read like a real analytics tool."],
      ["loading / empty / error everywhere", "non-negotiable for data UIs; the foundation prompt mandates all three."],
    ],
  },

  /* 5 ───────────────────────────── SAAS ─────────────────────────────────── */
  {
    id: "saas",
    icon: "sparkles",
    title: "SaaS startup",
    goal: "Landing → pricing → product → blog → auth → app",
    look: "Confident and modern — near-black on white with one vivid indigo→violet gradient accent used sparingly.",
    sitemap: [
      { name: "Landing", slug: "saas-landing-hero" },
      { name: "Pricing", slug: "pricing-page" },
      { name: "Product", slug: "feature-grid" },
      { name: "Blog", slug: "blog-index" },
      { name: "Signup", slug: "signup" },
      { name: "App", slug: "analytics-dashboard" },
    ],
    foundation: `You are building a SaaS marketing site + app in React + Tailwind + TypeScript. Design system: near-black-on-white base with one vivid indigo→violet gradient accent used sparingly; tight tracking on large headings; 8pt spacing scale; rounded-2xl; soft shadows; subtle dot-grid background sections; light + dark mode. Shared marketing shell: a sticky navbar that turns translucent with backdrop-blur on scroll (logo, product, pricing, blog, "Sign in", a gradient "Start free" button) and a multi-column footer. One reused primary CTA style ("Start free"). WCAG AA, focus rings, reduced-motion.`,
    pages: [
      { name: "1 · Landing", template: "saas-landing-hero", prompt: `Build the landing page from sections: a centered hero (eyebrow pill, big headline with one gradient word, subhead, primary + ghost CTA, "no credit card" note) over a subtle gradient mesh; a grayscale logo cloud; a 3-column feature grid with icons; an alternating feature-with-screenshot section; a testimonial wall; a 3-tier pricing preview with a monthly/annual toggle; an accordion FAQ; and a gradient CTA band before the footer. Restrained fade-and-rise on scroll; one h1, sections as h2.` },
      { name: "2 · Pricing", template: "pricing-page", prompt: `Build the pricing page: a heading, a monthly/annual toggle (annual shows savings), three tier cards with the recommended one highlighted (price, feature list with checks, CTA), a detailed feature-comparison table below, and an FAQ accordion. Responsive: tier cards stack on mobile; the comparison table becomes horizontally scrollable.` },
      { name: "3 · Product / features", template: "feature-grid", prompt: `Build a product page: a focused hero for the core capability, then alternating feature-with-screenshot rows, a bento grid of secondary features, an integrations logo grid, and a closing CTA. Each feature leads with the benefit.` },
      { name: "4 · Blog (index + article)", template: "blog-index", prompt: `Build the blog index (featured post + card grid + category filter + pagination) and an article page (centered ~68ch column, author row, hero image, prose hierarchy, sticky table of contents on wide screens, reading-progress bar, related posts, newsletter CTA).` },
      { name: "5 · Auth (signup + login)", template: "signup", prompt: `Build centered signup and login: signup has name, email, password with a strength meter, a terms checkbox, SSO, and a switch to login; login has email + password (show/hide), "Forgot password", SSO, and "Remember me". Real forms, autoComplete, inline validation, aria-live errors; redirect to the app on success.` },
      { name: "6 · App dashboard", template: "analytics-dashboard", prompt: `Build the post-signup app inside an app shell (sidebar + top bar): an onboarding empty state for brand-new accounts (a checklist of first steps), and once there's data, KPI stat cards, a chart, and a recent-activity table. Define loading/empty/error states. This reuses the design tokens from the marketing site so the product feels continuous.` },
    ],
    reasons: [
      ["one gradient word / used sparingly", "keeps the gradient a highlight, not noise — across every page."],
      ["monthly/annual toggle / comparison table", "the expected pricing interactions, named."],
      ["onboarding empty state", "the first-run experience most teams forget — specified up front."],
    ],
  },

  /* 6 ───────────────────────────── RESTAURANT ───────────────────────────── */
  {
    id: "restaurant",
    icon: "utensils",
    title: "Restaurant / café",
    goal: "Home → menu → gallery → reservations → about → contact",
    look: "Warm, editorial, photography-led — warm paper background, a deep accent, an elegant serif display face.",
    sitemap: [
      { name: "Home", slug: "product-landing" },
      { name: "Menu" },
      { name: "Gallery", slug: "photo-gallery" },
      { name: "Reserve", slug: "contact-page" },
      { name: "About", slug: "about-company" },
      { name: "Contact", slug: "contact-page" },
    ],
    foundation: `You are building a restaurant website in React + Tailwind. Look: warm, appetizing, editorial, photography-led. Design system: warm neutral paper background; a deep accent (burgundy or forest); an elegant serif for display headings paired with a clean sans for body; generous whitespace; large full-bleed food imagery; a subtle grain texture. Shared shell: a transparent-on-hero header (logo, nav, a prominent "Reserve a table" button) and a footer with hours, address, a map, and social links. WCAG AA, focus rings, reduced-motion.`,
    pages: [
      { name: "1 · Home", template: "product-landing", prompt: `Build the home page: a full-bleed hero (restaurant name, tagline, "Reserve" + "View menu" buttons) over an ambient food/interior photo; a signature-dishes section (3 large cards); a short story teaser with a chef photo; hours & location with a map; a gallery teaser; and a reservation CTA. One h1; gentle parallax on the hero image (respecting reduced-motion).` },
      { name: "2 · Menu", prompt: `Build the menu page: a sticky category tab bar (Starters, Mains, Desserts, Drinks) that scroll-spies the sections below. Each category is a two-column list of items — name + short description left, price (tabular-nums) right-aligned — with small badges for vegan/spicy/gluten-free and optional photos for featured dishes. Readable measure, generous line-height. On mobile the tabs become a horizontally scrollable row and items stack to one column.` },
      { name: "3 · Gallery", template: "photo-gallery", prompt: `Build the gallery: a filterable masonry grid (Food, Interior, Events) with lazy-loaded images and an accessible lightbox (arrow-key navigation, focus trap, Esc to close, captions). Loading shimmer while images load.` },
      { name: "4 · Reservations", template: "contact-page", prompt: `Build the reservations page: a centered form — date (date picker), time (time-slot chips), party size (stepper), name, phone, email, and an occasion/notes field — with a clear "Request reservation" button. Inline validation, a submitting spinner, and a confirmation card. Note that large parties should call. Associated labels and autoComplete.` },
      { name: "5 · About", template: "about-company", prompt: `Build the about/story page: an editorial layout — a chef/owner portrait, the origin story in a readable measure, a values/sourcing section, a small team row, and a press/awards strip. Pull-quotes styled distinctively.` },
      { name: "6 · Contact", template: "contact-page", prompt: `Build the contact page: address, hours table, phone, email, an embedded map, directions/parking notes, and a short message form. Clear, scannable; success state on submit.` },
    ],
    reasons: [
      ["serif display + clean sans body", "the pairing that reads 'restaurant', specified concretely."],
      ["scroll-spy tab bar / badges", "the right menu navigation and real dietary metadata."],
      ["accessible lightbox", "a gallery that's keyboard- and screen-reader-friendly, not just pretty."],
    ],
  },

  /* 7 ───────────────────────────── REAL ESTATE ──────────────────────────── */
  {
    id: "realestate",
    icon: "home",
    title: "Real-estate listings",
    goal: "Home → listings → property → agents → agent → contact",
    look: "Premium, photo-forward, trustworthy — generous imagery, a refined neutral palette with one confident accent.",
    sitemap: [
      { name: "Home", slug: "product-landing" },
      { name: "Listings", slug: "product-listing" },
      { name: "Property", slug: "product-detail" },
      { name: "Agents", slug: "team-page" },
      { name: "Agent" },
      { name: "Contact", slug: "contact-page" },
    ],
    foundation: `You are building a real-estate site in React + Tailwind + TypeScript. Look: premium, photo-forward, trustworthy. Design system: refined neutrals with one confident accent (deep navy or emerald); large imagery; rounded-xl cards; soft shadows; clear typographic hierarchy; light + dark mode. Shared shell: a sticky header (logo, Buy/Rent/Sell nav, "Saved" with a count, agent login) and a footer. A mock listings data module shared across pages. WCAG AA, focus rings, reduced-motion.`,
    pages: [
      { name: "1 · Home", template: "product-landing", prompt: `Build the home page: a hero with a prominent search bar (location, buy/rent toggle, price range, beds) over a city/home image; a "Featured listings" carousel of property cards; browse-by-city tiles; a "Why us" trust section; and an agent CTA. One h1.` },
      { name: "2 · Listings (search results)", template: "product-listing", prompt: `Build the listings page: a sticky search/filter bar (location, price as a dual slider, beds/baths steppers, property-type select, more-filters). A split view — a scrollable responsive card grid on the left (photo carousel, price, beds/baths/sqft, address, save-heart) and a sticky map on the right with synced pins that highlight the hovered card. Result count + sort above; infinite scroll or pagination below. No-results empty state, skeleton cards. On mobile a "Map/List" toggle and filters in a bottom-sheet.` },
      { name: "3 · Property detail", template: "product-detail", prompt: `Build the property detail page: a full-width photo gallery with a lightbox; a two-column body — left the key facts (price, beds/baths/sqft, description, features list, a map, a mortgage-estimator widget), right a sticky agent-contact card ("Request a tour" form, phone, save). A similar-listings carousel below. Responsive: the agent card moves below on mobile.` },
      { name: "4 · Agents", template: "team-page", prompt: `Build the agents directory: a searchable grid of agent cards (photo, name, areas served, listings count, rating, "Contact"). Filter by area/specialty. Each links to an agent profile. Loading skeleton and empty state.` },
      { name: "5 · Agent profile", prompt: `Build an agent profile: a header (photo, name, bio, contact buttons, stats), a grid of their active listings, reviews from clients, and a contact form. Reuse the property card and form components.` },
      { name: "6 · Contact / book a viewing", template: "contact-page", prompt: `Build the contact page: a form (name, email, phone, message, preferred contact time) beside office details and a map. Inline validation, success state. Also reusable as the "Request a tour" form on property pages.` },
    ],
    reasons: [
      ["split view + synced map pins", "the defining real-estate UX, specified exactly."],
      ["dual slider / steppers", "the right filter controls for ranges and counts."],
      ["sticky agent-contact card", "the lead-capture element that should never scroll away on a PDP."],
    ],
  },

  /* 8 ───────────────────────────── LMS ──────────────────────────────────── */
  {
    id: "lms",
    icon: "graduation",
    title: "Online course platform (LMS)",
    goal: "Marketing → catalog → course → auth → dashboard → lesson player",
    look: "Friendly and focused — an approachable accent, clear hierarchy, generous reading space.",
    sitemap: [
      { name: "Home", slug: "saas-landing-hero" },
      { name: "Catalog", slug: "product-listing" },
      { name: "Course", slug: "product-detail" },
      { name: "Auth", slug: "signup" },
      { name: "Dashboard", slug: "analytics-dashboard" },
      { name: "Lesson player" },
    ],
    foundation: `You are building an online course platform in React + Tailwind + TypeScript. Look: friendly, focused, encouraging. Design system: an approachable indigo accent, clear typographic hierarchy, rounded-2xl cards, generous reading space, light + dark mode. Two shells: a marketing shell (navbar + footer) and an authenticated app shell (sidebar: Home, My courses, Browse, Certificates; top bar with search + avatar). WCAG AA, focus rings, reduced-motion. Shared mock data for courses, modules, and progress.`,
    pages: [
      { name: "1 · Marketing home", template: "saas-landing-hero", prompt: `Build the marketing home: a hero ("Learn X by building" + search + "Browse courses"); category tiles; a featured-courses grid; instructor highlights; learner testimonials; stats (learners, courses, hours); and a CTA. One h1.` },
      { name: "2 · Catalog", template: "product-listing", prompt: `Build the course catalog: a filter sidebar (category, level, duration, price, rating) and a responsive course-card grid (thumbnail, title, instructor, rating, duration, price/Free badge) with a sort bar and pagination. Search with debounced results; loading skeletons; no-results empty state; mobile filters in a bottom-sheet.` },
      { name: "3 · Course detail", template: "product-detail", prompt: `Build the course detail page: a hero (title, short description, rating, enrollment count, an intro-video thumbnail) with a sticky enroll card (price, "Enroll", what's included). Below: "What you'll learn" checklist, a collapsible curriculum (modules with lesson counts and durations), instructor bio, and reviews. Responsive: enroll card moves below on mobile.` },
      { name: "4 · Auth", template: "signup", prompt: `Build signup + login (centered cards) with email/password, SSO, password strength on signup, inline validation, and a switch link. Redirect to the dashboard on success.` },
      { name: "5 · Student dashboard", template: "analytics-dashboard", prompt: `Build the student dashboard inside the app shell: "Continue learning" cards with progress bars, a stats row (streak, hours, certificates), a deadlines/assignments list, and recommended courses. Empty state for brand-new learners with a "Browse courses" CTA. Loading skeletons.` },
      { name: "6 · Lesson player", prompt: `Build the lesson player: a three-pane layout — a left curriculum sidebar (modules as collapsible groups, lessons with completion checkmarks, a course progress bar on top), a center column (16:9 video placeholder, lesson title, tabs for Overview/Resources/Transcript, prev/next buttons, a "Mark complete" that updates the sidebar optimistically), and a right notes panel. Responsive: sidebar collapses to an off-canvas drawer; notes move below. Keyboard-navigable; captions toggle.` },
    ],
    reasons: [
      ["two shells (marketing + app)", "courseware has a public site AND an authed product — model both."],
      ["three-pane lesson player / progress bars", "the canonical learning UX and its motivation mechanics."],
      ["optimistic mark-complete", "makes progress feel instant — a named, specific behavior."],
    ],
  },

  /* 9 ───────────────────────────── PORTFOLIO ────────────────────────────── */
  {
    id: "portfolio",
    icon: "briefcase",
    title: "Creative portfolio",
    goal: "Home → work → case study → about → résumé → contact",
    look: "Distinctive and expressive — commit to a strong style (editorial or brutalist), one accent, expressive-but-legible type.",
    sitemap: [
      { name: "Home", slug: "portfolio-home" },
      { name: "Work" },
      { name: "Case study", slug: "case-study" },
      { name: "About", slug: "about-page" },
      { name: "Résumé", slug: "resume-cv" },
      { name: "Contact", slug: "contact-page" },
    ],
    foundation: `You are building a personal creative portfolio in React + Tailwind. Look: distinctive and expressive — commit to one strong style (e.g. editorial with an oversized serif, or brutalist) and one accent color; expressive but legible type; generous whitespace; light + dark mode. Shared shell: a minimal header (name/logo, nav: Work, About, Résumé, Contact) and a simple footer with social links. Tasteful, restrained motion. WCAG AA, focus rings, prefers-reduced-motion.`,
    pages: [
      { name: "1 · Home", template: "portfolio-home", prompt: `Build the home page: a bold full-height intro (oversized headline stating what you do, a one-line positioning subhead, a subtle scroll cue); a selected-work grid of large project cards (cover, title, role, year) with a hover-reveal (image zoom + caption rise) and a fade-and-rise as each enters view; a short about teaser; and a contact CTA. Responsive 2→1 columns; one h1.` },
      { name: "2 · Work index", prompt: `Build the work index: a filterable grid of all projects (by discipline/year), each card linking to its case study. Keep the same hover-reveal. Provide an empty state if a filter matches nothing.` },
      { name: "3 · Case study", template: "case-study", prompt: `Build a case-study page: a hero (project title, client, role, year, a cover image); an overview (the brief, your role, the outcome with metrics); a process narrative interleaving full-bleed images and captioned figures; a results section; and prev/next project navigation. Readable measure for text blocks.` },
      { name: "4 · About", template: "about-page", prompt: `Build the about page: a portrait, a personal narrative in a readable measure, a skills/tools list, a timeline of experience, and a clear contact CTA.` },
      { name: "5 · Résumé / CV", template: "resume-cv", prompt: `Build a web résumé: a header (name, title, contact, "Download PDF"), then experience, skills, education, and awards in a clean print-friendly layout. Ensure it prints to one or two tidy pages.` },
      { name: "6 · Contact", template: "contact-page", prompt: `Build the contact page: a short, friendly form (name, email, message) with inline validation and a success state, plus direct email and social links. Keep it on-brand with the chosen style.` },
    ],
    reasons: [
      ["commit to one strong style + one accent", "personality is the point; coherence keeps it from being noise."],
      ["hover-reveal / image zoom", "the signature portfolio interaction, specified."],
      ["print-friendly résumé", "a real requirement people forget until they hit print."],
    ],
  },

  /* 10 ──────────────────────────── BLOG / PUBLICATION ───────────────────── */
  {
    id: "blog",
    icon: "news",
    title: "Blog / publication",
    goal: "Home → article → archive → author → search → about",
    look: "Editorial and reading-first — a comfortable measure, a refined type pairing, restrained color.",
    sitemap: [
      { name: "Home", slug: "blog-index" },
      { name: "Article", slug: "blog-article" },
      { name: "Archive" },
      { name: "Author" },
      { name: "Search", slug: "search-results" },
      { name: "About", slug: "about-page" },
    ],
    foundation: `You are building a blog/publication in React + Tailwind. Look: editorial, reading-first — a comfortable ~68ch measure, a refined serif/sans pairing, restrained color with one accent, light + dark mode. Shared shell: a header (masthead/logo, primary sections, a search icon that opens a search field, subscribe button) and a footer (sections, newsletter, social). Strong typographic hierarchy and excellent readability throughout. WCAG AA, focus rings, reduced-motion.`,
    pages: [
      { name: "1 · Home / index", template: "blog-index", prompt: `Build the homepage: a lead/featured story (large), then section blocks (e.g. Latest, Popular, by category) each a small grid of article cards (image, category, title, author, reading time); a sidebar with trending posts and a newsletter signup; and pagination/"load more". Mixed densities for editorial rhythm; one h1.` },
      { name: "2 · Article", template: "blog-article", prompt: `Build the article page: a centered ~68ch column — category eyebrow, headline, deck/standfirst, author row (avatar, name, date, reading time), full-bleed hero image, then prose with clear hierarchy, blockquotes, inline code, figures with captions, a sticky table of contents on wide screens, and a reading-progress bar. Related articles and a newsletter CTA at the end. Print-friendly; one h1.` },
      { name: "3 · Category / tag archive", prompt: `Build a category/tag archive: a header (category name + description + follower count), a grid of article cards with pagination, and a sort (newest/popular). Empty state for sparse categories.` },
      { name: "4 · Author page", prompt: `Build an author page: a header (avatar, name, bio, social links, article count), then a grid of their articles with pagination, and a "Follow" / newsletter CTA.` },
      { name: "5 · Search", template: "search-results", prompt: `Build search results: a query bar echoing the term, optional facets (category, date, author), result rows with title and a highlighted snippet, and pagination. A clear no-results empty state suggesting popular posts. Debounced live results.` },
      { name: "6 · About", template: "about-page", prompt: `Build the about page: the publication's mission, the team/contributors, an editorial-standards section, and contact + subscribe CTAs. Readable measure and clear hierarchy.` },
    ],
    reasons: [
      ["~68ch measure", "the single biggest readability lever, stated as a number, set in the foundation."],
      ["sticky table of contents / reading-progress bar", "the wayfinding long reads need."],
      ["highlighted snippet / no-results state", "the search details that make a publication usable."],
    ],
  },
];
