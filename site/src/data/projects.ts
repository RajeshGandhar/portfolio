import type { ProjectStatus } from "@/types";

// ============================================================
// TYPES
// ============================================================

export interface ArchitectureDiagramNode {
  layer: string;
  description: string;
}

export interface TechnicalSection {
  name: string;
  description: string;
  points: string[];
  status?: "COMPLETED" | "IN_DEVELOPMENT" | "PLANNED"; // for in-progress projects
}

export interface ChallengeEntry {
  challenge: string;
  context: string;
  solution: string;
}

export interface TechnicalDecision {
  decision: string;
  chosen: string;
  alternative: string;
  reason: string;
}

export interface DevelopmentStatusItem {
  section: string;
  status: "COMPLETED" | "IN_DEVELOPMENT" | "PLANNED";
  note?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  role: string;
  period: string;
  liveUrl?: string;
  githubUrl?: string;
  overview: string;
  technologies: string[];
  highlights: string[];
  accentColor?: string;

  // Story
  problem: string;
  myRole: string[];

  // Architecture
  architecture: {
    description: string;
    diagram: ArchitectureDiagramNode[];
    keyDecisions?: string[];
  };

  // Deep technical breakdown — one section per system
  technicalBreakdown: TechnicalSection[];

  // Challenges and solutions — structured pairs
  challengesDetailed: ChallengeEntry[];

  // Technical decisions with alternatives
  technicalDecisions: TechnicalDecision[];

  // Deployment
  deployment: {
    description: string;
    points: string[];
  };

  // Learnings
  learnings: string[];

  // Future improvements
  futureImprovements: string[];

  // For IN_DEVELOPMENT projects: per-section status
  developmentStatus?: DevelopmentStatusItem[];

  // Warning/note shown at top
  statusNote?: string;

  // Legacy — kept for listing pages
  features: string[];
  challenges: string[];
}

export interface ExperimentProject {
  title: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  githubUrl: string;
}

// ============================================================
// VEDAGLOW — D2C eCOMMERCE PLATFORM
// ============================================================

const vedaglows: ProjectCaseStudy = {
  slug: "vedaglows",
  title: "VedaGlow",
  category: "D2C eCommerce Platform",
  status: "COMPLETED",
  role: "Founder & Full Stack Commerce Engineer",
  period: "March 2026 — Present",
  liveUrl: "https://vedaglows.com",
  accentColor: "#a8ff3e",

  highlights: [
    "End-to-end product development",
    "UPI + WhatsApp payment flow",
    "Admin panel for order & product management",
    "Full checkout and order lifecycle",
  ],

  technologies: [
    "React",
    "Vite",
    "TanStack Router",
    "Node.js",
    "Express",
    "MongoDB",
    "Supabase",
    "Vercel",
    "JavaScript",
    "CSS",
  ],

  overview:
    "VedaGlow is a real-world D2C skincare brand and eCommerce platform that I built end-to-end — from product concept through frontend, backend, database, payment workflow, admin panel, and production deployment. The platform sells the VedaGlow 28-Day Skin Reset Kit, a herbal skincare bundle, directly to consumers in India.",

  problem:
    "VedaGlow needed a complete eCommerce presence without the constraints of a generic SaaS platform like Shopify — where every customization is limited by the platform's rules, and monthly fees begin from day one. The goal was a fully custom-built product that could be iterated quickly, owned completely, and designed specifically for the Indian D2C market with its unique payment behavior (UPI-primary, not card-primary).",

  myRole: [
    "Designed and built the complete frontend application in React + Vite with TanStack Router",
    "Built the backend REST API in Node.js + Express — products, orders, cart, coupons, auth",
    "Designed the MongoDB schema for products, orders, users, and coupons",
    "Implemented the product catalog, cart engine, multi-step checkout, and order flow",
    "Built a full admin panel for managing products, orders, and coupons without developer involvement",
    "Integrated UPI + WhatsApp as the primary payment confirmation workflow",
    "Managed product image optimization and delivery via Supabase Storage",
    "Deployed frontend and API to Vercel, connected MongoDB Atlas as the cloud database",
    "Handled ongoing product iteration based on real usage",
  ],

  architecture: {
    description:
      "VedaGlow follows a decoupled SPA + REST API architecture. The React frontend (built with Vite) handles all rendering and user interactions. It communicates with a Node.js/Express backend via a REST API. MongoDB Atlas stores all domain data. Supabase Storage handles product images. Vercel hosts both the frontend and API functions. This separation keeps each layer independently deployable and maintainable.",
    diagram: [
      { layer: "Browser", description: "React SPA — all UI, state, and routing handled client-side" },
      { layer: "Routing", description: "TanStack Router — file-based client-side routing" },
      { layer: "Frontend Host", description: "Vercel CDN — global edge deployment, automatic HTTPS" },
      { layer: "API", description: "Node.js + Express REST API — products, orders, cart, coupons, auth" },
      { layer: "Database", description: "MongoDB Atlas — products, orders, users, coupons" },
      { layer: "Storage", description: "Supabase Storage — product images served as WebP" },
      { layer: "Payments", description: "UPI QR code generation → WhatsApp confirmation → admin verification" },
    ],
    keyDecisions: [
      "SPA over SSR — customer-facing is a product catalog SPA; SEO handled via structured data",
      "MongoDB over PostgreSQL — flexible document schema suits an evolving product catalog",
      "UPI + WhatsApp over payment gateway — zero transaction fee, works with any UPI app, practical for D2C India",
      "Supabase Storage for images — managed CDN without building image infrastructure",
      "Vercel for hosting — zero-config CI/CD from GitHub pushes",
    ],
  },

  technicalBreakdown: [
    {
      name: "Frontend",
      status: "COMPLETED",
      description:
        "Single-page application built in React with Vite as the build tool and TanStack Router for client-side routing. Component-based architecture with clearly separated UI, page, and logic layers.",
      points: [
        "React + Vite — fast development server, optimized production bundles with code splitting",
        "TanStack Router — file-based routing with type-safe route params and loaders",
        "Component architecture — reusable UI components (ProductCard, CartItem, CheckoutStep, OrderSummary)",
        "Responsive design — mobile-first layout, tested on iOS and Android",
        "WebP product images — served from Supabase Storage with appropriate sizing",
        "Cart state managed in React context + localStorage for session persistence",
        "Form validation on checkout and contact forms",
        "Lazy loading for non-critical routes and components",
      ],
    },
    {
      name: "Backend API",
      status: "COMPLETED",
      description:
        "REST API built with Node.js and Express. Handles all business logic: product fetching, cart operations, order placement, coupon validation, and admin operations.",
      points: [
        "Express REST API with organized route modules: /products, /orders, /cart, /coupons, /admin",
        "Middleware chain: CORS, JSON body parsing, request logging, error handling",
        "Auth middleware guards all admin routes — JWT verification on every request",
        "Input validation on all POST/PATCH endpoints — prevents malformed data from reaching the DB",
        "Coupon validation logic: code lookup → active check → minimum order check → single-use check",
        "Order creation: validates cart items, applies coupon if present, calculates totals, persists to DB",
        "Consistent API response shape: { data, message } for success, { error, details } for errors",
      ],
    },
    {
      name: "Database",
      status: "COMPLETED",
      description:
        "MongoDB Atlas used as the cloud database. Collections designed for the D2C product catalog and order model, with indexes on frequently queried fields.",
      points: [
        "Products collection: name, description, price, images[], variants[], stock, isActive, slug",
        "Orders collection: orderId, lineItems[], customerInfo, shippingAddress, total, couponApplied, status, paymentStatus, timestamps",
        "Users collection: email (admin only), passwordHash, role",
        "Coupons collection: code, discountType (percent/flat), discountValue, minOrderValue, maxUses, usedCount, expiresAt, isActive",
        "Indexes on order status, product slug, and coupon code for query performance",
        "MongoDB Atlas free tier — appropriate for current volume, scalable when needed",
      ],
    },
    {
      name: "Authentication",
      status: "COMPLETED",
      description:
        "JWT-based authentication protecting the admin panel. Customer-facing checkout uses a guest model — no account creation required for placing an order.",
      points: [
        "Admin login with email + bcrypt-hashed password comparison",
        "JWT issued on successful login — stored in httpOnly cookie",
        "Token verification middleware applied to all /admin/* API routes",
        "Guest checkout — customers do not create accounts; contact info collected at checkout",
        "Admin panel inaccessible without a valid token — 401 returned on all protected routes",
        "No customer auth complexity — removes friction in the purchase flow",
      ],
    },
    {
      name: "Product Management",
      status: "COMPLETED",
      description:
        "Admin-managed product catalog with image upload, pricing control, and inventory visibility. Designed for a non-technical product owner to manage without developer involvement.",
      points: [
        "Admin product list: view all products, toggle active/inactive status",
        "Product create/edit form: name, description, price, images, stock level, variants",
        "Image upload via Supabase Storage — returned URL stored in MongoDB",
        "Product images optimized to WebP format before storage",
        "Slug-based product URLs for SEO-friendly product pages",
        "Schema.org Product structured data on product pages",
        "Product active/inactive flag — allows hiding products without deleting them",
      ],
    },
    {
      name: "Cart Engine",
      status: "COMPLETED",
      description:
        "Client-side cart state with localStorage persistence. Handles add, update, remove, coupon application, and total calculations. Validated server-side at order placement.",
      points: [
        "Cart stored in React context — available across all pages without prop drilling",
        "Persisted to localStorage — survives page refresh and tab closure",
        "Add item: checks if already in cart, increments quantity if so",
        "Update quantity: recalculates subtotal on every change",
        "Remove item: filters item from cart array, updates totals",
        "Coupon application: sends code to API → validates → returns discount → applies to cart total",
        "Cart cleared after successful order placement",
        "Server-side re-validation of cart items at order creation time",
      ],
    },
    {
      name: "Checkout Flow",
      status: "COMPLETED",
      description:
        "Multi-step checkout guiding the customer from cart review to order confirmation. Collects shipping address and customer info before presenting payment instructions.",
      points: [
        "Step 1 — Cart review: line items, quantities, subtotal, coupon field",
        "Step 2 — Customer & address: name, phone, email, full shipping address",
        "Step 3 — Payment: UPI QR code displayed, instructions for WhatsApp confirmation",
        "Step 4 — Order confirmation: order ID, summary, next steps",
        "Form validation at each step before advancing — required fields enforced",
        "Order submitted to API on payment step — order created with 'payment_pending' status",
        "Admin manually confirms payment via WhatsApp message and updates order status",
      ],
    },
    {
      name: "Order Management",
      status: "COMPLETED",
      description:
        "Full order lifecycle managed through the admin panel. Orders move through defined statuses from placement to delivery.",
      points: [
        "Order statuses: payment_pending → confirmed → processing → shipped → delivered",
        "Admin order list: all orders, filterable by status, searchable by order ID or customer",
        "Order detail view: all customer info, line items, totals, coupon applied, shipping address",
        "Status update: admin can move order through lifecycle from the detail view",
        "Order notes: admin can add internal notes to an order",
        "Order ID generated at placement — shared with customer for tracking",
      ],
    },
    {
      name: "Coupon & Discount Engine",
      status: "COMPLETED",
      description:
        "Flexible discount system supporting percentage and flat-amount coupons with rule-based validation.",
      points: [
        "Two discount types: PERCENT (e.g., 15% off) and FLAT (e.g., ₹100 off)",
        "Minimum order value rule: coupon only applies if cart exceeds threshold",
        "Single-use enforcement: usedCount tracked, rejected if maxUses exceeded",
        "Expiry date: coupons rejected after expiresAt timestamp",
        "isActive flag: admin can disable a coupon without deleting it",
        "Validation response: returns discount amount and final cart total on success",
        "Admin coupon management: create, edit, view all coupons and usage counts",
      ],
    },
    {
      name: "Payment Workflow",
      status: "COMPLETED",
      description:
        "Custom UPI + WhatsApp payment flow designed for the Indian D2C market. No payment gateway — intentional for zero transaction fees at low volume.",
      points: [
        "UPI QR code displayed at checkout with the exact order amount",
        "Customer scans with any UPI app (GPay, PhonePe, Paytm, BHIM, etc.)",
        "After payment, customer sends WhatsApp message with order ID as confirmation",
        "Admin receives WhatsApp notification, verifies payment, and updates order to 'confirmed'",
        "Customer receives order confirmation via their contact details",
        "This flow works without a payment gateway license and has zero per-transaction fees",
        "Tradeoff: requires manual admin action per order — acceptable at current volume",
      ],
    },
    {
      name: "Admin Panel",
      status: "COMPLETED",
      description:
        "Full-featured admin interface for managing all aspects of the store. Designed for a non-technical business owner — minimal complexity, maximum operational control.",
      points: [
        "Secure login — JWT auth, no access without valid credentials",
        "Dashboard: order overview, product counts, recent activity",
        "Product management: full CRUD with image upload",
        "Order management: list, detail view, status updates, notes",
        "Coupon management: create/edit/deactivate discount codes",
        "All forms validated client-side and server-side",
        "Responsive — usable on mobile for on-the-go order management",
      ],
    },
  ],

  challengesDetailed: [
    {
      challenge: "Building a payment flow without a payment gateway",
      context:
        "Getting a Razorpay or PayU merchant account requires business registration and takes time. VedaGlow needed to accept payments from day one. Indian consumers are UPI-native — most D2C purchases in India are paid via UPI apps.",
      solution:
        "Built a custom UPI QR code + WhatsApp confirmation flow. At checkout, the customer sees a UPI QR code with the exact order amount. After paying, they send a WhatsApp message with their order ID. The admin verifies and confirms the order manually. This required zero gateway setup, works with any UPI app, and has no per-transaction fees. The tradeoff is manual admin verification — acceptable at low volume.",
    },
    {
      challenge: "Cart persistence without a backend cart session",
      context:
        "A full backend cart session (like Shopify's cart API) requires a user account or session token, adding complexity. But the cart needs to survive page refreshes and tab closures.",
      solution:
        "Stored cart state in React context with a localStorage sync layer. On mount, the cart is hydrated from localStorage. Every mutation (add/update/remove) writes back to localStorage. Server-side validation of cart items and prices happens at order creation time — preventing stale prices or deleted products from reaching the order.",
    },
    {
      challenge: "Keeping the frontend bundle lean with React + Vite",
      context:
        "A React SPA can become heavy quickly — every library added bloats the initial load. The product catalog needs to load fast on mobile connections, which are the primary access method for Indian D2C customers.",
      solution:
        "Used Vite's code splitting to lazy-load route components. Kept dependencies minimal — no heavy UI library, no unnecessary state management library beyond React context. Product images served as WebP from Supabase CDN with appropriate dimensions. Avoided client-side rendering of content that could be pre-computed.",
    },
    {
      challenge: "Admin panel usability for a non-technical user",
      context:
        "The person managing orders and products is not a developer. Overly technical UI, cryptic errors, or complex workflows create support burden and errors.",
      solution:
        "Designed the admin UI with explicit affordances — clear labels, visible status options, confirmation dialogs before destructive actions. Form errors appear inline next to the field, not as a generic alert. Status transitions are presented as simple buttons with human-readable labels. Tested the workflows with the actual business user before finalizing.",
    },
  ],

  technicalDecisions: [
    {
      decision: "React SPA (Vite) vs Next.js",
      chosen: "React SPA with Vite",
      alternative: "Next.js (SSR/SSG)",
      reason:
        "VedaGlow has a small product catalog that doesn't change frequently. A SPA with structured data markup is sufficient for SEO at this scale. Vite gives a faster dev experience and simpler deployment without the complexity of Next.js server components for what is essentially a product landing + checkout flow.",
    },
    {
      decision: "MongoDB vs PostgreSQL",
      chosen: "MongoDB Atlas",
      alternative: "PostgreSQL",
      reason:
        "The product catalog schema is flexible — product attributes, variants, and images vary. MongoDB's document model allows schema evolution without migrations. For a single-brand D2C store with a small catalog, there are no complex relational joins that would benefit from PostgreSQL.",
    },
    {
      decision: "UPI + WhatsApp vs formal payment gateway",
      chosen: "UPI + WhatsApp manual confirmation",
      alternative: "Razorpay or PayU integration",
      reason:
        "Gateway onboarding requires business registration documents and 3–7 days of review. VedaGlow needed to test market demand immediately. UPI is the dominant payment method in India. The manual confirmation tradeoff is acceptable at low order volumes. Razorpay is the planned upgrade once order volume justifies the per-transaction fee.",
    },
    {
      decision: "Supabase Storage vs self-hosted images",
      chosen: "Supabase Storage",
      alternative: "Storing images in MongoDB or on Vercel",
      reason:
        "Binary assets don't belong in a document database. Vercel has storage limits and no CDN for media files. Supabase Storage provides a managed CDN with a generous free tier and simple upload API — a clean separation of concerns between data and media.",
    },
    {
      decision: "Guest checkout vs required account creation",
      chosen: "Guest checkout",
      alternative: "Mandatory customer accounts",
      reason:
        "Every extra step in the checkout flow reduces conversion. For a D2C brand with a single product, there's no 'order history' or 'saved addresses' feature that would justify forcing account creation. Guest checkout collects only what's needed — name, phone, email, address — and creates the order directly.",
    },
  ],

  deployment: {
    description:
      "Frontend and API both deployed on Vercel. MongoDB Atlas serves as the managed cloud database. Supabase handles product image storage and delivery.",
    points: [
      "Vercel — frontend SPA deployed as static output, API routes as serverless functions",
      "Automatic deployments on every push to the main branch via GitHub integration",
      "Custom domain connected to Vercel with automatic HTTPS and SSL",
      "MongoDB Atlas M0 free tier — sufficient for current data volume",
      "Supabase Storage — product images served from Supabase CDN",
      "Environment variables managed via Vercel project settings — no secrets in source code",
      "No separate staging environment — main branch deploys directly to production",
    ],
  },

  learnings: [
    "Real-world product decisions are often different from what tutorials teach. Speed to market and simplicity beat architectural perfection when you're validating demand.",
    "Payment flows in India are UPI-first. Designing for UPI from the beginning (not as a fallback to cards) produces a better experience for Indian customers.",
    "Admin panels need to be designed for the person who will actually use them — in this case, a non-technical business owner. Developer-friendly is not the same as user-friendly.",
    "Cart state is one of the most edge-case-heavy parts of an eCommerce system. Handling quantity limits, removed products, price changes, and coupon edge cases requires careful thought.",
    "Deployment and production monitoring matter as much as feature development. A bug in production that prevents checkout is more critical than any new feature.",
  ],

  futureImprovements: [
    "Integrate Razorpay for automated payment confirmation and better customer experience",
    "Add customer accounts with order history, saved addresses, and re-order functionality",
    "Implement variant-level inventory tracking with low-stock alerts",
    "Add product reviews and ratings system",
    "Build analytics dashboard with conversion funnel — add to cart → checkout → order placed",
    "Move to Next.js for better SEO with server-rendered product pages",
    "Implement email notifications for order status updates",
  ],

  // Legacy fields for listing pages
  features: [
    "Product catalog with the 28-Day Skin Reset Kit",
    "Shopping cart with quantity management and persistence",
    "Multi-step checkout with address and payment steps",
    "UPI + WhatsApp payment workflow",
    "Full order lifecycle management",
    "Coupon and discount engine",
    "Admin panel for products, orders, and coupons",
    "WebP-optimized product images",
    "Schema.org structured data for SEO",
  ],
  challenges: [
    "Building a payment flow without a formal gateway — solved with UPI + WhatsApp",
    "Cart persistence across sessions without backend sessions",
    "Bundle size management with React + Vite",
    "Admin UX for non-technical users",
  ],
};

// ============================================================
// REAL ESTATE MARKETPLACE
// ============================================================

const realEstateMarketplace: ProjectCaseStudy = {
  slug: "real-estate-marketplace",
  title: "Real Estate Marketplace",
  category: "Property Marketplace Platform",
  status: "IN_DEVELOPMENT",
  role: "Full Stack Product Engineer",
  period: "2025 — Present",
  liveUrl: undefined,
  accentColor: "#39ff8e",

  statusNote:
    "This project is in active development. The case study reflects the architecture, design decisions, and engineering work completed so far. Each section is clearly marked COMPLETED, IN DEVELOPMENT, or PLANNED.",

  highlights: [
    "University-based student housing discovery",
    "Location-aware property search",
    "Multi-role: owners, students, admins",
    "Listing lifecycle management",
  ],

  technologies: [
    "React",
    "Node.js",
    "Express",
    "PostgreSQL",
    "REST API",
    "JWT",
    "JavaScript",
  ],

  overview:
    "A full-featured property marketplace designed for multiple user types — property owners and PG/hostel providers who list properties, students who find housing near their university, and admins who moderate the platform. The defining feature is university-based discovery: students select their university and instantly see nearby flats, PGs, and hostels. This project is currently in active development.",

  problem:
    "Students relocating to a new city for university face a fragmented housing search: generic real estate portals (MagicBricks, 99acres) don't understand the university context, and informal channels (Facebook groups, word of mouth) lack verification and structure. Property owners near universities have no targeted way to reach student tenants. This platform solves both sides by making university proximity a first-class feature in both listing creation and tenant discovery.",

  myRole: [
    "Designed the complete product architecture and multi-role data model",
    "Designed the PostgreSQL schema covering listings, universities, users, and leads",
    "Building the React frontend with separate flows for students, owners, and admins",
    "Building the Node.js + Express REST API for listings, search, auth, and leads",
    "Designing the university-property association model and discovery algorithm",
    "Building the listing lifecycle system: draft → submitted → approved → live",
    "Building the admin moderation and approval workflow",
    "Designing the lead management system for student-owner communication",
  ],

  architecture: {
    description:
      "The marketplace uses a multi-role architecture with clearly separated user types. Each role has distinct API access permissions and frontend views. Property listings are associated with nearby universities at creation time, enabling student-facing search to filter by university. The backend enforces role-based access at the API level — no frontend-only access control.",
    diagram: [
      { layer: "Students", description: "Select university → browse nearby flats, PGs, hostels → submit lead" },
      { layer: "Property Owners", description: "Create listing → tag universities → manage leads → track status" },
      { layer: "Admins", description: "Review submissions → approve/reject → manage users → view analytics" },
      { layer: "Frontend", description: "React SPA — role-aware views, separate dashboards per user type" },
      { layer: "API", description: "Node.js + Express — listings, universities, search, leads, auth, admin" },
      { layer: "Database", description: "PostgreSQL — listings, universities, users, listing_universities (join), leads" },
      { layer: "Auth", description: "JWT per user type — scoped tokens with role claims for access control" },
    ],
    keyDecisions: [
      "PostgreSQL over MongoDB — relational data (university-listing joins, user-role relationships) benefits from SQL",
      "University as a first-class entity — not a tag or free-text field, but a proper table with a join",
      "Listing approval workflow — quality control over open publishing; prevents spam listings",
      "Lead model over direct messaging — keeps contact info private until intent is established",
      "Role-scoped JWT tokens — each user type gets tokens with explicit role claims",
    ],
  },

  developmentStatus: [
    { section: "Database Schema & Models", status: "COMPLETED", note: "All tables designed and migrated" },
    { section: "JWT Authentication (multi-role)", status: "COMPLETED" },
    { section: "Property Listing CRUD", status: "COMPLETED" },
    { section: "University-Property Association", status: "COMPLETED" },
    { section: "Listing Lifecycle (draft → approved → live)", status: "COMPLETED" },
    { section: "Student Housing Discovery", status: "IN_DEVELOPMENT" },
    { section: "Location & Category Filters", status: "IN_DEVELOPMENT" },
    { section: "Lead Management System", status: "IN_DEVELOPMENT" },
    { section: "Admin Moderation Panel", status: "IN_DEVELOPMENT" },
    { section: "React Frontend — Owner Flow", status: "IN_DEVELOPMENT" },
    { section: "React Frontend — Student Flow", status: "PLANNED" },
    { section: "React Frontend — Admin Panel", status: "PLANNED" },
    { section: "Notification System", status: "PLANNED" },
    { section: "Map-based Discovery", status: "PLANNED" },
  ],

  technicalBreakdown: [
    {
      name: "Database Design",
      status: "COMPLETED",
      description:
        "PostgreSQL schema with clean relational modeling. The university-property many-to-many relationship is the central design decision — properties can be near multiple universities, and universities can have many associated properties.",
      points: [
        "users table: id, email, passwordHash, role (STUDENT | OWNER | ADMIN), name, phone, createdAt",
        "universities table: id, name, city, state, lat, lng, slug",
        "listings table: id, ownerId, title, type (FLAT | PG | HOSTEL), description, rent, address, city, lat, lng, amenities[], images[], status (DRAFT | SUBMITTED | APPROVED | LIVE | REJECTED), createdAt",
        "listing_universities join table: listingId, universityId — many-to-many relationship",
        "leads table: id, listingId, studentId, message, status (OPEN | CONTACTED | CLOSED), createdAt",
        "Indexes: listings(status), listings(ownerId), listing_universities(universityId), leads(listingId)",
      ],
    },
    {
      name: "University-Property Relationship",
      status: "COMPLETED",
      description:
        "The core data model innovation. A property can be tagged with multiple nearby universities during listing creation. Students search by university and see all approved properties tagged with that university.",
      points: [
        "Owner selects one or more nearby universities when creating a listing",
        "Each selection creates a row in listing_universities (listingId, universityId)",
        "Student discovery query: SELECT listings JOIN listing_universities WHERE universityId = ? AND status = LIVE",
        "University selection presented as a searchable multi-select in the listing form",
        "Admin can add or remove university associations from the moderation panel",
        "Allows one property to appear in searches for multiple universities (e.g., a flat equidistant from two campuses)",
      ],
    },
    {
      name: "Listing Lifecycle",
      status: "COMPLETED",
      description:
        "Properties move through a defined approval workflow before becoming discoverable by students. This controls listing quality and prevents spam or misleading entries.",
      points: [
        "DRAFT — owner is still filling in details; not submitted for review",
        "SUBMITTED — owner has submitted; pending admin review",
        "APPROVED — admin has reviewed; owner notified, listing goes live",
        "LIVE — visible to students in search results",
        "REJECTED — admin has rejected; reason provided to owner for correction",
        "Owner can edit a REJECTED listing and resubmit",
        "Listing can be taken offline (back to DRAFT) by owner at any time",
        "Admin dashboard shows all SUBMITTED listings as the moderation queue",
      ],
    },
    {
      name: "Multi-Role Authentication",
      status: "COMPLETED",
      description:
        "Each user type has a separate JWT with a role claim. API routes use middleware to enforce the required role — students cannot access owner routes, owners cannot access admin routes.",
      points: [
        "Shared /auth/register and /auth/login endpoints — role specified at registration",
        "JWT payload includes: { sub, email, role, iat, exp }",
        "requireRole middleware: decodes token → checks role claim → 403 if wrong role",
        "Student token: access to property search, listing detail, lead submission",
        "Owner token: access to own listing CRUD, own leads view, profile management",
        "Admin token: access to all listings (any status), all users, all leads, moderation actions",
        "Passwords hashed with bcrypt — no plaintext ever stored",
      ],
    },
    {
      name: "Property Listings & Search",
      status: "IN_DEVELOPMENT",
      description:
        "Student-facing property discovery with filtering by university, property type, rent range, and amenities. Location-aware ordering puts closer properties first.",
      points: [
        "Search endpoint: GET /listings?universityId=&type=&minRent=&maxRent=&amenities=",
        "Filter by property type: FLAT, PG, HOSTEL",
        "Filter by rent range: min and max per month",
        "Filter by amenities: furnished, AC, wifi, meals, parking (stored as array on listing)",
        "Results ordered by distance to university (using stored lat/lng coordinates)",
        "Pagination: page and pageSize query params, total count returned for frontend",
        "Only LIVE listings returned in student-facing search",
      ],
    },
    {
      name: "Lead Management",
      status: "IN_DEVELOPMENT",
      description:
        "When a student expresses interest in a property, a lead is created. The owner sees the lead and can follow up. Student contact info is only revealed when a lead is created — not exposed in listing cards.",
      points: [
        "Student submits a lead: listing ID, optional message, their contact details",
        "Lead created with status OPEN, associated to both the listing and student",
        "Owner sees all leads for their listings in their dashboard",
        "Owner can mark a lead as CONTACTED or CLOSED",
        "Student receives a notification (planned) when their lead is viewed",
        "Admin can see all leads in the platform — for analytics and abuse detection",
      ],
    },
    {
      name: "Admin Moderation",
      status: "IN_DEVELOPMENT",
      description:
        "Admin panel for reviewing submitted listings, managing users, and maintaining platform quality. Speed of review is a key design goal — slow moderation reduces owner trust.",
      points: [
        "Moderation queue: all SUBMITTED listings ordered by submission date",
        "Listing detail view: all property info, images, university tags, owner profile",
        "Approve action: moves listing to LIVE, notifies owner",
        "Reject action: moves to REJECTED, admin provides reason, notifies owner",
        "User management: view all users, deactivate accounts if needed",
        "Platform metrics: total listings by status, total leads, new registrations",
      ],
    },
  ],

  challengesDetailed: [
    {
      challenge: "Designing the university-property data model",
      context:
        "The first instinct was to store nearby universities as a simple string array on the listing document. But this makes querying ('show me all properties near University X') slow and imprecise. A proper relational model was needed.",
      solution:
        "Created a universities table as a proper entity with a listing_universities join table. This makes the discovery query a standard SQL join — fast, indexable, and type-safe. The university multi-select in the listing form maps to rows in the join table. This also allows the university list to be curated and canonical, preventing typos and duplicates.",
    },
    {
      challenge: "Listing quality without high moderation friction",
      context:
        "An open marketplace (anyone can publish immediately) fills up with spam, incorrect listings, and misleading descriptions. But a slow approval process frustrates legitimate owners who need to reach students quickly.",
      solution:
        "Designed a lightweight moderation queue with clear criteria for approval/rejection. Admin can approve or reject with one click. Rejection includes a reason so owners know exactly what to fix and can resubmit immediately. The goal is same-day review turnaround, keeping the queue manageable.",
    },
    {
      challenge: "Multi-role access control without a complex permission framework",
      context:
        "Three user types with overlapping but distinct access needs. Using a flat permission list risks inconsistency. Using a heavy RBAC library adds complexity for a project at this scale.",
      solution:
        "Implemented lightweight role-scoped middleware: requireRole('STUDENT'), requireRole('OWNER'), requireRole('ADMIN'). Each route explicitly declares its required role. The role is embedded in the JWT — no database lookup needed per request. Simple, readable, and easy to audit.",
    },
    {
      challenge: "Protecting student contact information before intent is established",
      context:
        "If student contact details were visible on every listing inquiry, it would invite cold calling and spam. Students need confidence that their info isn't exposed to random property owners.",
      solution:
        "Student contact details are only included in the lead payload — visible to the owner only after the student explicitly submits a lead. Listing cards and search results show property info only. Owners cannot see who viewed their listing, only who submitted a lead.",
    },
  ],

  technicalDecisions: [
    {
      decision: "PostgreSQL vs MongoDB",
      chosen: "PostgreSQL",
      alternative: "MongoDB",
      reason:
        "The university-property relationship is inherently relational — many listings belong to many universities, and this join is the core of the discovery query. SQL joins are more natural and performant for this access pattern than manual reference handling in MongoDB. User-role relationships and lead tracking also benefit from relational modeling.",
    },
    {
      decision: "Listing approval workflow vs open publishing",
      chosen: "Approval workflow (SUBMITTED → APPROVED → LIVE)",
      alternative: "Immediate publishing (owner publishes directly)",
      reason:
        "Open publishing leads to low-quality listings, spam, and misleading information — common problems on platforms like OLX. Approval adds a quality gate. The tradeoff is admin overhead, which is acceptable at this stage and justified by the trust it builds with students.",
    },
    {
      decision: "University as a proper DB entity vs a free-text tag",
      chosen: "universities table with listing_universities join",
      alternative: "Free-text university name stored on listing",
      reason:
        "Free-text allows typos, variations, and duplicates ('Delhi University' vs 'DU' vs 'University of Delhi'). A canonical table with a curated list makes search reliable and prevents fragmentation. The join table makes discovery queries straightforward and indexable.",
    },
    {
      decision: "Lead model vs direct contact display",
      chosen: "Lead submission with contact revealed post-intent",
      alternative: "Show owner contact info on listing directly",
      reason:
        "Showing contact info publicly invites cold calling and reduces the platform's ability to track and improve conversion. A lead model keeps the interaction within the platform, enables analytics, and protects student privacy.",
    },
  ],

  deployment: {
    description:
      "Deployment is planned for Vercel (frontend) and a managed PostgreSQL instance (Supabase). Currently running in local development.",
    points: [
      "Frontend: React SPA — target deployment on Vercel",
      "Backend API: Node.js + Express — target deployment as Vercel serverless functions or a separate service",
      "Database: PostgreSQL — target Supabase managed Postgres",
      "Auth secrets and DB credentials managed via environment variables",
      "No production deployment yet — focus is completing core features first",
    ],
  },

  learnings: [
    "Marketplace products need clear role separation from day one — ambiguous role boundaries create confusing UX and security holes.",
    "The data model is the most important decision in a marketplace. The university-property join table design unlocks the entire product's core feature. Getting this wrong early is expensive to fix.",
    "Listing approval workflows need to be fast. If admin review takes days, property owners lose confidence and list elsewhere. Speed of moderation is a product quality metric.",
    "Protecting user data (student contact info) builds platform trust on both sides — students share their info because they trust it won't be misused, and owners get higher-quality leads as a result.",
  ],

  futureImprovements: [
    "Map-based property discovery showing pins near a selected university on an interactive map",
    "Verified listing badges for property owners who complete KYC",
    "Student ratings and reviews for properties after a stay",
    "In-app messaging between students and owners (removing WhatsApp dependency)",
    "Push/email notifications for lead updates and listing approvals",
    "Geospatial radius queries using PostGIS for precise proximity-based filtering",
    "Mobile app — the primary use case for students is mobile-first",
  ],

  // Legacy fields for listing pages
  features: [
    "Property listings (flats, PGs, hostels)",
    "University-based student housing discovery",
    "Property search with filters",
    "Multi-role system: owners, students, admins",
    "Listing lifecycle: draft → submitted → approved → live",
    "Lead management for property inquiries",
    "Admin moderation workflow",
  ],
  challenges: [
    "University-property relational data model",
    "Listing quality without excessive moderation friction",
    "Multi-role access control",
    "Student contact privacy until intent is established",
  ],
};

// ============================================================
// EXPORTS
// ============================================================

export const PROJECTS: Record<string, ProjectCaseStudy> = {
  vedaglows,
  "real-estate-marketplace": realEstateMarketplace,
};

export const ALL_PROJECTS = Object.values(PROJECTS).map(
  ({ slug, title, category, status, overview, technologies, liveUrl, highlights }) => ({
    slug,
    title,
    category,
    status,
    overview,
    technologies,
    liveUrl,
    highlights,
  })
);

export const FEATURED_PROJECTS = ALL_PROJECTS;

// ============================================================
// EXPERIMENTS & EARLY WORK
// ============================================================

export const EXPERIMENTS: ExperimentProject[] = [
  {
    title: "Early Web Experiments",
    description:
      "HTML, CSS, and JavaScript experiments from early in my learning path. Resume pages, portfolio iterations, and frontend explorations.",
    status: "ARCHIVED",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/RajeshGandhar",
  },
];
