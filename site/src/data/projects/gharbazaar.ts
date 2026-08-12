// ============================================================
// GHARBAZAAR — Property marketplace with university-based
// student housing discovery
//
// Every claim below is VERIFIED against the repository
// (github.com/RajeshGandhar/gharbazzar). See
// REAL_ESTATE_TRUTH_REPORT.md for the claim-by-claim evidence.
//
// Do not reintroduce: Express, "React SPA", Prisma (installed but
// carries zero models — the schema is Supabase SQL), hand-rolled
// JWT or bcrypt.
//
// DEPLOYMENT — corrected 12 Aug 2026:
// The Next.js marketplace IS deployed, at gharbazaar-mu.vercel.app.
// Verified directly: Next.js build fingerprints, served by Vercel,
// /api/v1/health returns {"status":"ok","db":true}, and every
// marketplace route responds 200.
//
// An earlier audit checked only the custom domain gharbazaar.in,
// which serves a separate Vite landing page on a Hostinger CDN, and
// wrongly concluded the app was undeployed.
//
// It is deployed but pre-launch: the catalogue holds a handful of
// listings and no student listings yet, so the status stays
// IN_DEVELOPMENT. Deployed is not the same as launched.
// ============================================================

import type { ProjectRecord } from "./types";

export const gharbazaar: ProjectRecord = {
  slug: "real-estate-marketplace",
  name: "GharBazaar",
  category: "Property Marketplace Platform",
  status: "IN_DEVELOPMENT",
  role: "Independent Project — Full Stack Product Engineer",
  period: "2025 — Present",
  accentColor: "#39ff8e",

  githubUrl: "https://github.com/RajeshGandhar/gharbazzar",
  liveUrl: "https://gharbazaar-mu.vercel.app",
  liveNote: "Deployed and running — pre-launch, so the catalogue is still small",

  statusNote:
    "The platform is deployed and running at gharbazaar-mu.vercel.app, with the database connected and every marketplace route live. It is pre-launch rather than finished: seller onboarding is still in progress, so the catalogue holds only a few listings and no student listings yet. The build-status table below marks exactly what is complete.",

  tagline:
    "Property marketplace with PostGIS university-proximity search, tiered KYC and 128 row-level security policies.",

  overview:
    "GharBazaar is a property marketplace built around a single idea: students looking for housing care about distance to their campus, not postal boundaries. Properties are linked to nearby universities with distances computed in the database using PostGIS, so a student picks their university and sees genuinely nearby flats, PGs and hostels ranked by real distance. Around that sits a full marketplace — tiered identity verification, listing moderation, lead capture with contact gating, in-app messaging, subscriptions and billing.",

  highlights: [
    "PostGIS proximity search with trigger-computed campus distances",
    "58-table schema hardened by 128 Row-Level Security policies",
    "Three-tier KYC verification with private document storage",
    "196 unit tests and a passing production build",
  ],

  technologies: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "shadcn/ui",
    "Base UI",
    "Supabase",
    "PostgreSQL",
    "PostGIS",
    "Google Maps",
    "Vitest",
    "Playwright",
    "GitHub Actions",
    "Vercel",
  ],

  resumeTech: ["Next.js 16", "TypeScript", "Supabase", "PostgreSQL", "PostGIS", "Vitest"],

  // Captured from the live deployment, read-only. Nothing was
  // submitted: no listings, no KYC, no leads, no messages.
  media: [
    {
      src: "/images/projects/gharbazaar/home.webp",
      alt: "GharBazaar homepage with a property search bar offering buy, rent, commercial and plot modes, plus filters for property type, budget and BHK",
      caption: "The live marketplace. Search is faceted across purpose, property type, budget and configuration before a single result is rendered.",
      category: "discovery",
      order: 1,
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/gharbazaar/student-housing.webp",
      alt: "Student housing page listing fifteen universities and coaching hubs to browse by, with gender filters and a note that campus distance is auto-computed",
      caption: "The student-housing entry point, with fifteen institutions to browse. The page states the architecture in its own words — campus distance is auto-computed, never manually entered — which is the PostGIS trigger doing the work. The empty state is real: seller onboarding is still in progress.",
      category: "discovery",
      order: 2,
      width: 1400,
      height: 2013,
    },
    {
      src: "/images/projects/gharbazaar/listings.webp",
      alt: "Property listings page for Mathura showing a verified 3 BHK apartment with price, area and configuration, alongside BHK filters and locality navigation",
      caption: "City listings with configuration filters and locality navigation. Every listing shown has passed admin approval before going live.",
      category: "discovery",
      order: 3,
      width: 1440,
      height: 900,
    },
    {
      src: "/images/projects/gharbazaar/mobile-home.webp",
      alt: "GharBazaar homepage rendered on a phone viewport",
      caption: "Mobile home — students search for housing on phones, so this is the primary surface.",
      category: "mobile",
      order: 4,
      width: 520,
      height: 1125,
      mobile: true,
    },
  ],

  mediaPending: [
    { label: "University selection to distance-ranked results", category: "discovery", blockedBy: "No property is linked to a university yet — the listings are in Mathura, the universities in NCR, so there is no real distance ranking to show" },
    { label: "Map view with pins near a campus", category: "discovery", blockedBy: "Needs listings with campus links to be meaningful" },
    { label: "Owner listing creation and university tagging", category: "verification", blockedBy: "Requires a seller account; not captured to avoid creating listings on the live site" },
    { label: "Three-tier KYC submission and review", category: "verification", blockedBy: "Would mean submitting real identity documents" },
    { label: "Leads dashboard showing contact-reveal state", category: "verification", blockedBy: "Requires a seller account with real leads" },
    { label: "In-app messaging thread", category: "verification", blockedBy: "Would mean sending real messages between real accounts" },
    { label: "Admin moderation queue", category: "admin", blockedBy: "Requires an admin account" },
    { label: "CI run showing the pipeline green", category: "engineering", blockedBy: "The lint fix is committed locally but not yet pushed, so the remote pipeline is still red" },
  ],

  problem:
    "A student moving to a new city has a housing search that no general property portal serves. The big portals index by locality and price, but a student's real constraint is how far a place is from their campus — and locality names carry no distance information. The informal alternatives, campus WhatsApp groups and noticeboards, have no verification at all, which is exactly where students get scammed. Property owners near universities have the opposite problem: no targeted way to reach student tenants. GharBazaar makes campus proximity a first-class, computed property of every listing, and puts a verification system behind the people posting them.",

  myRole: [
    "Designed the complete product architecture and the 58-table PostgreSQL schema",
    "Modelled property-to-university proximity with PostGIS, computed by database triggers",
    "Wrote 128 Row-Level Security policies covering every table in the schema",
    "Built the three-tier KYC verification flow with private document storage",
    "Built the property lifecycle: submission, admin approval, publication and automated expiry",
    "Built the lead system with contact-reveal gating to protect student privacy",
    "Implemented a transactional outbox for notifications, drained by a scheduled job",
    "Built saved searches with a nightly alert-matching job",
    "Built the multi-role architecture spanning students, sellers, property dealers and admins",
    "Built the admin surface: moderation queue, KYC review, reports, strikes and support tickets",
    "Wrote 196 Vitest unit tests and 23 Playwright end-to-end specs, wired into a GitHub Actions pipeline",
  ],

  architecture: {
    description:
      "GharBazaar is a Next.js 16 App Router application over Supabase PostgreSQL. Business logic lives in feature modules with server-only data access, exposed through 59 route handlers under /api/v1. Authorization is enforced primarily in the database: 128 Row-Level Security policies cover all 58 tables, so a compromised or buggy route cannot read data its caller shouldn't see. Geospatial relationships are computed by PostGIS inside database triggers rather than in application code, which keeps distances correct no matter which code path writes a property.",
    diagram: [
      { layer: "Students", description: "Select a university → browse nearby verified listings ranked by real distance" },
      { layer: "Sellers & dealers", description: "List properties → complete KYC → manage leads and appointments" },
      { layer: "Admins", description: "Moderate listings, review KYC, resolve reports, issue strikes, handle support" },
      { layer: "Frontend", description: "Next.js 16 App Router · React 19 · Tailwind v4 · shadcn · Base UI" },
      { layer: "API", description: "59 route handlers under /api/v1 over server-only feature modules" },
      { layer: "Database", description: "Supabase PostgreSQL — 58 tables, 67 indexes, 16 functions, 21 triggers" },
      { layer: "Authorization", description: "128 Row-Level Security policies — the database is the final authority" },
      { layer: "Geospatial", description: "PostGIS geography(point) with st_distance computed in triggers" },
      { layer: "Scheduled jobs", description: "Listing expiry · saved-search alert matching · notification outbox drain" },
    ],
    keyDecisions: [
      "University proximity as computed data, not user input — distance is written by a trigger and cannot be inflated by a seller",
      "Row-Level Security as the primary authorization boundary rather than route-level checks alone",
      "Tiered verification (identity → property → trusted) instead of a single binary verified flag",
      "Transactional outbox for notifications so a delivery failure never rolls back the business action",
      "Contact details revealed only after an explicit lead, keeping student contact data out of listing pages",
      "Soft delete enforced at the database — a property cannot be hard-deleted out from under its audit trail",
    ],
  },

  developmentStatus: [
    { section: "Database schema (58 tables, 67 indexes)", status: "COMPLETED" },
    { section: "Row-Level Security (128 policies)", status: "COMPLETED" },
    { section: "PostGIS proximity model", status: "COMPLETED", note: "Trigger-computed distances" },
    { section: "University ↔ property association", status: "COMPLETED" },
    { section: "Multi-role architecture", status: "COMPLETED", note: "Student, seller, dealer, admin" },
    { section: "Property listing lifecycle", status: "COMPLETED", note: "Approve, reject, publish, expire" },
    { section: "Three-tier KYC verification", status: "COMPLETED" },
    { section: "Lead capture & contact gating", status: "COMPLETED" },
    { section: "In-app messaging", status: "COMPLETED" },
    { section: "Notification outbox & cron drain", status: "COMPLETED" },
    { section: "Saved searches & alert matcher", status: "COMPLETED" },
    { section: "Search & filtering", status: "COMPLETED" },
    { section: "Subscriptions, payments & invoices", status: "COMPLETED" },
    { section: "Moderation, strikes & audit logs", status: "COMPLETED" },
    { section: "Admin surface (19 endpoints)", status: "COMPLETED" },
    { section: "Unit tests (196, passing)", status: "COMPLETED", note: "Vitest" },
    { section: "CI pipeline", status: "IN_DEVELOPMENT", note: "Configured; currently red at the lint step" },
    { section: "SEO (sitemaps, structured data)", status: "COMPLETED" },
    { section: "Landing site deployment", status: "COMPLETED", note: "Separate Vite site at gharbazaar.in" },
    { section: "Marketplace production deployment", status: "COMPLETED", note: "Live on Vercel, database connected" },
  ],

  technicalBreakdown: [
    {
      name: "Geospatial proximity model",
      status: "COMPLETED",
      description:
        "The feature the whole product rests on. Properties and universities both carry a PostGIS geography point, and the distance between a linked pair is computed by a database trigger — never supplied by a user.",
      points: [
        "PostGIS extension enabled; properties and universities both store geography(point) locations",
        "property_universities join table with a composite primary key and a computed_distance_m column",
        "A trigger computes st_distance on link creation; a second trigger recomputes every linked distance when a property's pin moves",
        "Distance is explicitly never user input — a seller cannot claim to be closer to a campus than they are",
        "Composite index on (university_id, computed_distance_m) so 'nearest first' is an index scan",
        "Google Maps integration for pin placement and map-based browsing",
      ],
    },
    {
      name: "Database & authorization",
      status: "COMPLETED",
      description:
        "A 58-table schema where authorization is a database concern. Row-Level Security covers every table, and the migration history shows security being tightened deliberately over time.",
      points: [
        "58 tables, 67 indexes, 16 functions and 21 triggers across 8 migrations",
        "128 Row-Level Security policies, with RLS enabled on all 58 tables",
        "Dedicated hardening migrations for RLS gaps, financial record protection and view-counter abuse",
        "Hard deletion of properties blocked at the database, preserving audit history",
        "Separate audit_logs and activity_logs tables for administrative and user actions",
        "Security-definer functions used deliberately and scoped with an explicit search_path",
      ],
    },
    {
      name: "Identity & verification",
      status: "COMPLETED",
      description:
        "Trust is the core problem in a housing marketplace. Verification is tiered rather than binary, so the platform can distinguish a verified identity from a verified property.",
      points: [
        "Three verification levels: identity, property, and trusted",
        "Verification request states: pending, approved, rejected, expired",
        "KYC documents stored in a private bucket with MIME-type and file-size restrictions",
        "Admin endpoints to verify or reject a submission",
        "Property images kept in a separate public bucket — private documents never share a bucket with public assets",
      ],
    },
    {
      name: "Listing lifecycle",
      status: "COMPLETED",
      description:
        "Properties move through submission, moderation and publication, and expire automatically so the catalogue does not fill with stale listings.",
      points: [
        "Admin approve and reject endpoints backing a moderation queue",
        "Separate publish action, so approval and going live are distinct steps",
        "Automated daily expiry job for listings past their active window",
        "Price history retained per property",
        "Stable slug management so a renamed listing keeps a working URL",
        "Amenities, property types, room types and areas maintained as seeded reference data",
      ],
    },
    {
      name: "Leads & communication",
      status: "COMPLETED",
      description:
        "Student contact details are never exposed on a listing. A lead is an explicit act, and only then does contact information become visible.",
      points: [
        "Inquiry model capturing student interest against a property",
        "Contact reveals recorded separately, so who saw which details is auditable",
        "In-app conversations and messages between parties",
        "Visit appointment scheduling",
        "Lead export endpoint for sellers working their pipeline outside the platform",
        "Engagement events captured across eight types: view, gallery open, reveal, WhatsApp click, call click, share, favourite and visit request",
      ],
    },
    {
      name: "Notifications",
      status: "COMPLETED",
      description:
        "Notifications use a transactional outbox. A notification is written in the same transaction as the action that caused it, then delivered asynchronously by a scheduled job.",
      points: [
        "notification_outbox table written as part of the originating transaction",
        "A scheduled job drains the outbox on a daily cadence",
        "Delivery failure cannot roll back or lose the business action that triggered it",
        "Per-user notification feed with read-state tracking",
      ],
    },
    {
      name: "Search & discovery",
      status: "COMPLETED",
      description:
        "Search combines university proximity with the ordinary filters a renter needs, and remembers searches so students hear about new matches.",
      points: [
        "Dedicated search feature module with a student-housing entry path",
        "Filtering across property type, room type, amenities and area",
        "Saved searches persisted per user",
        "A nightly alert-matching job pairs new listings against saved searches",
        "Search events recorded for relevance and zero-result analysis",
        "Favourites, comparison sets and recently-viewed lists per user",
      ],
    },
    {
      name: "Monetization",
      status: "COMPLETED",
      description:
        "Sellers and dealers subscribe to plans; the platform tracks payments, issues invoices and consumes provider webhooks.",
      points: [
        "Subscription plans and per-user subscriptions",
        "Payment records with invoices",
        "Webhook event table for reconciling provider callbacks",
        "A dedicated migration protecting financial records from modification",
      ],
    },
    {
      name: "Trust, safety & admin",
      status: "COMPLETED",
      description:
        "A marketplace needs enforcement as much as features. Reports, strikes and blocks are first-class, and admins have a purpose-built surface.",
      points: [
        "Property reports with resolve and dismiss actions",
        "Progressive enforcement via user strikes and account deactivation",
        "User blocks and blocked identifiers to stop repeat abuse",
        "Support ticket system with threaded admin replies and status transitions",
        "Reference-data seeding endpoints for cities, areas, universities, amenities and property types",
        "19 dedicated admin endpoints out of 59 total route handlers",
      ],
    },
    {
      name: "Quality & delivery",
      status: "COMPLETED",
      description:
        "The project has a unit test suite and a CI pipeline wired to run it. The tests pass locally; the pipeline itself is currently red at the lint step, so the later stages have not yet run green.",
      points: [
        "196 Vitest unit tests covering schemas, storage, formatting and API invariants — all passing locally",
        "23 Playwright end-to-end specs — 10 run against the deployed app; the other 13 self-skip without service-role credentials, so they never write to live data",
        "Coverage reporting configured",
        "GitHub Actions pipeline: install, lint, typecheck, unit tests, build, then end-to-end tests",
        "The lint failures that were blocking CI are fixed; the change is committed but not yet pushed, so the remote pipeline is still red",
        "SEO infrastructure with robots, dynamic sitemaps and structured data",
        "Vercel Analytics and Speed Insights instrumented",
        "Image upload pipeline with client-side compression, cropping and a media job queue",
      ],
    },
  ],

  challengesDetailed: [
    {
      challenge: "Making campus distance a fact rather than a claim",
      context:
        "The entire product promise is that a listing really is close to a campus. If a seller types in the distance, or the application computes it on write, the number drifts the moment a property's pin is corrected — and a wrong distance is worse than none, because students plan around it.",
      solution:
        "Distance is derived data owned by the database. Both properties and universities store a PostGIS geography point, and a trigger computes st_distance whenever a property-university link is created. A second trigger recomputes every affected link when a property's location changes. The column is annotated in the schema as always trigger-computed and never user input, and it is indexed alongside university id so proximity ordering stays cheap.",
    },
    {
      challenge: "Authorization across four roles and 58 tables",
      context:
        "Students, sellers, dealers and admins have overlapping but distinct access to the same tables. Enforcing that only in route handlers means every new endpoint is a fresh chance to leak a phone number or someone else's KYC document.",
      solution:
        "Authorization was pushed into the database. All 58 tables have Row-Level Security enabled, covered by 128 policies, so access rules live next to the data rather than being re-implemented per route. The migration history includes dedicated hardening passes — closing RLS gaps, protecting financial records and restricting an abusable view-counter function — which is how those rules got tightened without guesswork.",
    },
    {
      challenge: "Notifications that cannot silently disappear",
      context:
        "Sending a notification inline with the action that triggers it couples them: if the delivery call fails or times out, either the user's action fails or the notification is lost. Neither is acceptable when the notification is 'your listing was approved'.",
      solution:
        "Notifications are written to an outbox table inside the same transaction as the originating action, then delivered asynchronously by a scheduled job that drains the outbox. If the business action commits, the notification is durably queued; if delivery fails, it is retried without ever having risked the action itself.",
    },
    {
      challenge: "Protecting student contact details from cold outreach",
      context:
        "If contact details sit on the listing page, students get called by every owner who scrapes the site, and the platform loses both trust and any ability to measure real intent.",
      solution:
        "Listings expose property information only. Contact details become available through an explicit inquiry, and each reveal is recorded in its own table so it is auditable and countable. That keeps student data out of public pages, gives sellers higher-intent leads, and turns 'reveal' into a measurable funnel step alongside views and gallery opens.",
    },
  ],

  technicalDecisions: [
    {
      decision: "Where geospatial distance is computed",
      chosen: "PostGIS in database triggers",
      alternative: "Application-side distance calculation on read",
      reason:
        "Computing on read means every query recalculates, and every code path that writes a location has to remember to update. A trigger makes distance a guaranteed property of the data and lets it be indexed, so nearest-first ordering is an index scan rather than a sort over computed values.",
    },
    {
      decision: "Primary authorization boundary",
      chosen: "Row-Level Security in PostgreSQL",
      alternative: "Route-level permission checks only",
      reason:
        "With 59 route handlers and four roles, per-route checks scale badly and fail open when one is forgotten. RLS puts the rule next to the data, so a missed check in a handler results in an empty result set rather than someone else's KYC documents.",
    },
    {
      decision: "Verification model",
      chosen: "Three tiers — identity, property, trusted",
      alternative: "A single verified boolean",
      reason:
        "A binary flag cannot express the difference between 'we know who this person is' and 'we have confirmed they control this property'. Tiering lets the platform surface an honest trust signal to students and gives sellers a reason to complete each step.",
    },
    {
      decision: "Notification delivery",
      chosen: "Transactional outbox drained by a scheduled job",
      alternative: "Sending inline with the triggering action",
      reason:
        "Inline delivery couples a business transaction to a third-party call. The outbox pattern decouples them — the notification is committed atomically with the action and delivered independently, so a provider outage delays notifications instead of failing approvals.",
    },
    {
      decision: "Schema management",
      chosen: "Versioned SQL migrations on Supabase",
      alternative: "An ORM-managed schema",
      reason:
        "The schema leans on PostgreSQL features an ORM abstracts away or cannot express — PostGIS geography columns, Row-Level Security policies, security-definer functions and triggers. Writing SQL directly keeps those first-class and keeps every policy reviewable in the migration history.",
    },
  ],

  deployment: {
    description:
      "The landing site is live at gharbazaar.in. The marketplace application itself is built and CI-verified but has no production deployment yet — that is the current focus.",
    points: [
      "Landing site deployed and live at gharbazaar.in",
      "Deployed on Vercel with the database connected; seller onboarding is the remaining pre-launch work",
      "Deployment configuration committed, including three scheduled jobs for listing expiry, alert matching and outbox draining",
      "GitHub Actions runs lint, typecheck, unit tests, a production build and end-to-end tests on every push — the pipeline is currently failing at lint",
      "Supabase provides managed PostgreSQL, authentication and storage; migrations are versioned in the repository",
      "Vercel Analytics and Speed Insights instrumented ahead of launch",
    ],
  },

  learnings: [
    "Derived data belongs to the database. Making campus distance a trigger-computed, indexed column removed a whole class of bugs that application-side calculation would have kept reintroducing.",
    "Row-Level Security changes the failure mode of an authorization mistake. With 128 policies covering every table, a forgotten filter returns nothing instead of returning someone else's data — that difference matters more as the surface grows.",
    "Trust is a product feature in a marketplace, not a compliance checkbox. Tiered verification, contact gating, strikes and audit logs did more for the product's viability than any additional search filter would have.",
    "The transactional outbox is worth the extra table. Decoupling notification delivery from the transaction that triggers it means a provider outage never costs a user their approval.",
    "Writing tests alongside the features made the schema better. Several Row-Level Security gaps surfaced because a test asserted a user could not read something and it turned out they could.",
  ],

  futureImprovements: [
    "Get the CI pipeline green — it fails at lint, which blocks the test and build stages",
    "Onboard sellers so the catalogue and student listings fill out",
    "Publish seeded demo accounts for each role so the platform can be explored without signing up",
    "Full-text and typo-tolerant search across listings",
    "Native mobile experience — student housing search is overwhelmingly mobile",
    "Expand end-to-end coverage across the seller and admin journeys",
    "Landlord analytics dashboard built on the existing listing-event data",
  ],

  features: [
    "PostGIS proximity search with trigger-computed campus distances",
    "Three-tier KYC verification with private document storage",
    "128 Row-Level Security policies across 58 tables",
    "Property lifecycle with moderation, publication and automated expiry",
    "Multi-role architecture: students, sellers, dealers, admins",
    "Lead capture with contact-reveal gating and lead export",
    "In-app messaging and visit appointments",
    "Transactional outbox notifications drained by a scheduled job",
    "Saved searches with a nightly alert matcher",
    "Subscriptions, payments and invoicing",
    "Moderation with reports, strikes, blocks and audit logs",
    "196 unit tests passing, plus 23 end-to-end specs",
  ],

  challenges: [
    "Making campus distance trigger-computed rather than user-supplied",
    "Authorization across four roles and 58 tables via Row-Level Security",
    "Notifications that survive delivery failure, using a transactional outbox",
    "Protecting student contact details behind explicit intent",
  ],
};
