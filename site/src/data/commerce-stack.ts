// ============================================================
// Commerce Stack — Data definitions for /engineering/commerce-stack
// ============================================================

export type ModuleStatus = "BUILT" | "IN_DEVELOPMENT" | "LEARNING" | "PLANNED";

export interface CommerceModule {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  icon: string; // Lucide icon name
  responsibilities: string[];
  engineeringConsiderations: string[];
  connectedTo: string[]; // module IDs
  status: ModuleStatus;
  builtIn?: string; // project name if applicable
  technologies?: string[];
}

export interface CustomerJourneyStep {
  label: string;
  description: string;
  relatedModules: string[]; // module IDs
}

export interface EngineeringChallenge {
  title: string;
  description: string;
  relatedModules: string[];
}

export interface ArchitectureLayer {
  label: string;
  description: string;
  items: string[];
  color: string;
}

export interface EngineeringPrinciple {
  title: string;
  description: string;
}

// ── Commerce Modules ────────────────────────────────────────

export const COMMERCE_MODULES: CommerceModule[] = [
  {
    id: "product-catalog",
    name: "Product Catalog",
    shortDescription: "Source of truth for products, variants, attributes and availability.",
    description:
      "The product catalog is the foundation of any commerce system. It manages the complete product data model — from simple items to complex variant hierarchies with attributes, pricing tiers, and availability rules. Every downstream system depends on catalog data integrity.",
    icon: "Package",
    responsibilities: [
      "Products & categories",
      "Variants / SKUs",
      "Attributes & specifications",
      "Pricing & price lists",
      "Availability & visibility rules",
      "Media & assets",
    ],
    engineeringConsiderations: [
      "Flexible data modeling for diverse product types",
      "Search indexing strategy",
      "Cache invalidation on product updates",
      "Variant combination explosion management",
    ],
    connectedTo: ["search-discovery", "cart-engine", "pricing-engine", "inventory-system", "admin-operations"],
    status: "BUILT",
    builtIn: "VedaGlow",
    technologies: ["Supabase PostgreSQL", "TanStack server functions"],
  },
  {
    id: "search-discovery",
    name: "Search & Discovery",
    shortDescription: "How customers find what they need — search, filters, and recommendations.",
    description:
      "Search and discovery connects customers with the right products. This includes full-text search, faceted filtering, category navigation, and recommendation engines. Poor search directly kills conversion rates.",
    icon: "Search",
    responsibilities: [
      "Full-text product search",
      "Faceted filtering",
      "Category navigation",
      "Sort & relevance ranking",
      "Search suggestions & autocomplete",
    ],
    engineeringConsiderations: [
      "Search indexing and relevance tuning",
      "Filter performance on large catalogs",
      "Typo tolerance and synonym handling",
      "Search analytics for optimization",
    ],
    connectedTo: ["product-catalog", "cart-engine", "analytics"],
    status: "BUILT",
    builtIn: "GharBazaar",
    technologies: ["PostGIS proximity", "Saved searches", "Server-side filtering"],
  },
  {
    id: "cart-engine",
    name: "Cart Engine",
    shortDescription: "Manages shopping sessions — items, quantities, pricing, and state.",
    description:
      "The cart engine maintains the customer's shopping session. It handles item management, quantity validation against inventory, real-time pricing calculations, and coupon application. Cart state must be consistent across tabs and resilient to edge cases.",
    icon: "ShoppingCart",
    responsibilities: [
      "Add / remove / update items",
      "Quantity validation",
      "Real-time price calculation",
      "Coupon application",
      "Cart persistence & recovery",
      "Guest vs. authenticated carts",
    ],
    engineeringConsiderations: [
      "Cart-inventory consistency",
      "Price recalculation on every mutation",
      "Session management and cart merging",
      "Race conditions on concurrent updates",
    ],
    connectedTo: ["product-catalog", "pricing-engine", "checkout-flow", "inventory-system"],
    status: "BUILT",
    builtIn: "VedaGlow",
    technologies: ["Zustand + persist", "Server-side validation"],
  },
  {
    id: "checkout-flow",
    name: "Checkout Flow",
    shortDescription: "Guides the customer from cart to confirmed order.",
    description:
      "Checkout orchestrates the transition from shopping to purchasing. It collects shipping information, validates addresses, applies final pricing, and coordinates with the payment gateway. Every unnecessary step in checkout costs conversions.",
    icon: "CreditCard",
    responsibilities: [
      "Address collection & validation",
      "Shipping method selection",
      "Order summary & confirmation",
      "Final price calculation",
      "Payment method selection",
      "Order placement",
    ],
    engineeringConsiderations: [
      "Minimize checkout steps for conversion",
      "Server-side price verification",
      "Idempotent order creation",
      "Error recovery without losing customer data",
    ],
    connectedTo: ["cart-engine", "payment-gateway", "order-management", "pricing-engine", "auth"],
    status: "BUILT",
    builtIn: "VedaGlow",
    technologies: ["TanStack Start", "Zod validation", "PIN-code lookup"],
  },
  {
    id: "payment-gateway",
    name: "Payment Gateway",
    shortDescription: "Processes payments securely — charges, refunds, and reconciliation.",
    description:
      "The payment gateway handles the most sensitive part of the commerce flow. It processes charges, manages payment intents, handles refunds, and ensures financial reconciliation. Security and idempotency are non-negotiable.",
    icon: "Wallet",
    responsibilities: [
      "Payment processing",
      "Multiple payment methods",
      "Refund handling",
      "Payment status tracking",
      "Webhook processing",
      "Financial reconciliation",
    ],
    engineeringConsiderations: [
      "Payment idempotency (never double-charge)",
      "Webhook verification and replay",
      "PCI compliance considerations",
      "Graceful failure handling",
    ],
    connectedTo: ["checkout-flow", "order-management", "returns-refunds"],
    status: "BUILT",
    builtIn: "VedaGlow",
    technologies: ["Razorpay", "Server-side signature verification", "COD + split advance"],
  },
  {
    id: "order-management",
    name: "Order Management",
    shortDescription: "Tracks orders from placement through fulfillment to completion.",
    description:
      "Order management is the operational backbone. It tracks every order through its lifecycle — from placement to processing, shipping, delivery, and potential returns. Order state management must handle complex transitions and edge cases.",
    icon: "ClipboardList",
    responsibilities: [
      "Order creation & confirmation",
      "Order status tracking",
      "Fulfillment coordination",
      "Order history",
      "Status notifications",
      "Admin order management",
    ],
    engineeringConsiderations: [
      "Order state machine design",
      "Concurrent state transitions",
      "Audit trail and logging",
      "Notification triggers on state changes",
    ],
    connectedTo: ["checkout-flow", "payment-gateway", "inventory-system", "notifications", "returns-refunds", "admin-operations"],
    status: "BUILT",
    builtIn: "VedaGlow",
    technologies: ["Supabase PostgreSQL", "Six-state lifecycle", "WhatsApp notifications"],
  },
  {
    id: "inventory-system",
    name: "Inventory System",
    shortDescription: "Tracks stock levels, reservations, and availability in real time.",
    description:
      "The inventory system maintains accurate stock counts across the commerce lifecycle. It handles reservations during checkout, decrements on purchase, and restocks on cancellation or return. Inventory accuracy prevents overselling — one of the hardest problems in commerce.",
    icon: "Warehouse",
    responsibilities: [
      "Stock level tracking",
      "Inventory reservations",
      "Low stock alerts",
      "Stock adjustments",
      "Multi-location inventory",
      "Restock management",
    ],
    engineeringConsiderations: [
      "Preventing overselling under concurrency",
      "Reservation timeout and release",
      "Atomic stock operations",
      "Inventory consistency across systems",
    ],
    connectedTo: ["product-catalog", "cart-engine", "order-management", "admin-operations"],
    status: "LEARNING",
  },
  {
    id: "pricing-engine",
    name: "Pricing & Coupons",
    shortDescription: "Calculates prices, applies discounts, and enforces promotion rules.",
    description:
      "The pricing engine owns all price calculations. It applies base pricing, bulk discounts, coupon codes, and promotional rules. Pricing consistency across catalog, cart, and checkout is critical — price mismatches destroy trust.",
    icon: "Tag",
    responsibilities: [
      "Base price management",
      "Discount rules & tiers",
      "Coupon code validation",
      "Promotion scheduling",
      "Tax calculation",
      "Price consistency enforcement",
    ],
    engineeringConsiderations: [
      "Coupon race conditions and single-use enforcement",
      "Price consistency across cart → checkout → order",
      "Discount stacking rules",
      "Server-side price authority (never trust client)",
    ],
    connectedTo: ["product-catalog", "cart-engine", "checkout-flow", "order-management"],
    status: "BUILT",
    builtIn: "VedaGlow",
    technologies: ["Server-side calculation", "Usage-capped coupons"],
  },
  {
    id: "admin-operations",
    name: "Admin & Operations",
    shortDescription: "Back-office tools for managing the entire commerce system.",
    description:
      "The admin panel provides operational control over the entire commerce system. Product management, order processing, inventory adjustments, customer support, and analytics — all accessible through a secure internal interface.",
    icon: "Settings",
    responsibilities: [
      "Product CRUD",
      "Order processing & management",
      "Inventory adjustments",
      "Customer management",
      "Coupon management",
      "System configuration",
    ],
    engineeringConsiderations: [
      "Role-based access control",
      "Audit logging for all operations",
      "Bulk operations performance",
      "Real-time dashboard data",
    ],
    connectedTo: ["product-catalog", "order-management", "inventory-system", "pricing-engine", "analytics"],
    status: "BUILT",
    builtIn: "VedaGlow + GharBazaar",
    technologies: ["Role-guarded server functions", "Row-Level Security"],
  },
  {
    id: "auth",
    name: "Authentication",
    shortDescription: "Identity management — login, registration, sessions, and access control.",
    description:
      "Authentication secures the commerce platform. It handles customer registration, login, session management, and role-based access control for admin operations. Security must be airtight without creating friction for customers.",
    icon: "Shield",
    responsibilities: [
      "User registration & login",
      "Session management",
      "Password security (bcrypt)",
      "JWT token handling",
      "Role-based access control",
      "Protected route middleware",
    ],
    engineeringConsiderations: [
      "Secure token storage and rotation",
      "Password hashing best practices",
      "Session invalidation",
      "CSRF protection",
    ],
    connectedTo: ["checkout-flow", "admin-operations", "customer-accounts"],
    status: "BUILT",
    builtIn: "VedaGlow + GharBazaar",
    technologies: ["Supabase Auth", "Row-Level Security", "Role tables"],
  },
  {
    id: "customer-accounts",
    name: "Customer Accounts",
    shortDescription: "Profile management, order history, saved addresses, and preferences.",
    description:
      "Customer accounts provide a personalized experience. They store order history, saved addresses, wishlists, and communication preferences. Account data feeds personalization across the commerce experience.",
    icon: "User",
    responsibilities: [
      "Profile management",
      "Order history",
      "Saved addresses",
      "Wishlist / favorites",
      "Communication preferences",
    ],
    engineeringConsiderations: [
      "Data privacy and GDPR considerations",
      "Account data portability",
      "Profile-cart association",
      "Guest-to-account conversion",
    ],
    connectedTo: ["auth", "order-management", "checkout-flow"],
    status: "BUILT",
    builtIn: "VedaGlow",
    technologies: ["Supabase Auth", "Guest checkout preserved"],
  },
  {
    id: "notifications",
    name: "Notifications",
    shortDescription: "Transactional emails, order updates, and system alerts.",
    description:
      "The notification system sends transactional communications — order confirmations, shipping updates, password resets, and admin alerts. Reliable delivery and proper templating are essential for customer trust.",
    icon: "Bell",
    responsibilities: [
      "Order confirmation emails",
      "Shipping & delivery updates",
      "Password reset flows",
      "Admin alerts",
      "Low stock notifications",
    ],
    engineeringConsiderations: [
      "Email delivery reliability",
      "Template management",
      "Notification queuing",
      "Unsubscribe handling",
    ],
    connectedTo: ["order-management", "inventory-system", "auth"],
    status: "BUILT",
    builtIn: "VedaGlow + GharBazaar",
    technologies: ["WhatsApp deep links", "Transactional outbox", "Cron drain"],
  },
  {
    id: "returns-refunds",
    name: "Returns & Refunds",
    shortDescription: "Handles return requests, refund processing, and inventory restocking.",
    description:
      "Returns and refunds close the commerce loop. They handle return authorization, refund processing through the payment gateway, and inventory restocking. Clear policies and reliable processing build long-term customer trust.",
    icon: "RotateCcw",
    responsibilities: [
      "Return request management",
      "Refund processing",
      "Inventory restocking",
      "Return reason tracking",
      "Refund status communication",
    ],
    engineeringConsiderations: [
      "Partial refund handling",
      "Refund-payment gateway coordination",
      "Inventory restock on return",
      "Return fraud prevention",
    ],
    connectedTo: ["order-management", "payment-gateway", "inventory-system"],
    status: "LEARNING",
  },
  {
    id: "analytics",
    name: "Analytics",
    shortDescription: "Business intelligence — sales, conversion, and operational metrics.",
    description:
      "Analytics transforms raw commerce data into actionable insights. Sales reports, conversion funnels, product performance, and operational dashboards help drive informed business decisions.",
    icon: "BarChart3",
    responsibilities: [
      "Sales reporting",
      "Conversion funnel tracking",
      "Product performance metrics",
      "Revenue dashboards",
      "Inventory reports",
    ],
    engineeringConsiderations: [
      "Efficient aggregation queries",
      "Real-time vs. batch processing",
      "Dashboard performance",
      "Data visualization strategy",
    ],
    connectedTo: ["order-management", "admin-operations", "search-discovery"],
    status: "BUILT",
    builtIn: "GharBazaar",
    technologies: ["Listing events", "Search events", "Vercel Analytics"],
  },
];

// ── Module status config ────────────────────────────────────

export const MODULE_STATUS_CONFIG: Record<
  ModuleStatus,
  { label: string; color: string; bg: string; border: string }
> = {
  BUILT: {
    label: "Built",
    color: "#a8ff3e",
    bg: "rgba(168,255,62,0.06)",
    border: "rgba(168,255,62,0.15)",
  },
  IN_DEVELOPMENT: {
    label: "In Development",
    color: "#39ff8e",
    bg: "rgba(57,255,142,0.06)",
    border: "rgba(57,255,142,0.15)",
  },
  LEARNING: {
    label: "Learning",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.06)",
    border: "rgba(245,158,11,0.15)",
  },
  PLANNED: {
    label: "Planned",
    color: "#4a5568",
    bg: "rgba(74,85,104,0.04)",
    border: "rgba(74,85,104,0.12)",
  },
};

// ── Customer Journey ────────────────────────────────────────

export const CUSTOMER_JOURNEY: CustomerJourneyStep[] = [
  {
    label: "Discover",
    description: "Customer finds the store through search, ads, or direct visit.",
    relatedModules: ["search-discovery", "product-catalog"],
  },
  {
    label: "Evaluate",
    description: "Browses products, reads details, compares options.",
    relatedModules: ["product-catalog", "search-discovery"],
  },
  {
    label: "Add to Cart",
    description: "Selects products, chooses variants, adds to shopping cart.",
    relatedModules: ["cart-engine", "inventory-system", "pricing-engine"],
  },
  {
    label: "Checkout",
    description: "Provides shipping info, selects payment, reviews order.",
    relatedModules: ["checkout-flow", "pricing-engine", "auth"],
  },
  {
    label: "Payment",
    description: "Completes payment securely through the payment gateway.",
    relatedModules: ["payment-gateway", "checkout-flow"],
  },
  {
    label: "Order",
    description: "Order is confirmed, tracked, and prepared for fulfillment.",
    relatedModules: ["order-management", "notifications", "inventory-system"],
  },
  {
    label: "Fulfillment",
    description: "Order is picked, packed, shipped, and delivered.",
    relatedModules: ["order-management", "inventory-system", "notifications"],
  },
  {
    label: "Returns",
    description: "Customer initiates return, refund is processed.",
    relatedModules: ["returns-refunds", "payment-gateway", "inventory-system"],
  },
];

// ── Engineering Challenges ──────────────────────────────────

export const ENGINEERING_CHALLENGES: EngineeringChallenge[] = [
  {
    title: "Inventory Overselling",
    description: "Multiple customers buying the last item simultaneously. Requires atomic operations and pessimistic locking strategies.",
    relatedModules: ["inventory-system", "cart-engine", "checkout-flow"],
  },
  {
    title: "Payment Idempotency",
    description: "Network failures during payment must never result in double charges. Every payment operation needs idempotency keys.",
    relatedModules: ["payment-gateway", "checkout-flow"],
  },
  {
    title: "Pricing Consistency",
    description: "Price shown in catalog must match cart, checkout, and the final charge. Server-side price authority is essential.",
    relatedModules: ["pricing-engine", "product-catalog", "cart-engine", "checkout-flow"],
  },
  {
    title: "Coupon Race Conditions",
    description: "Single-use coupons redeemed simultaneously by multiple users. Requires atomic validation and redemption.",
    relatedModules: ["pricing-engine", "cart-engine"],
  },
  {
    title: "Order State Management",
    description: "Orders move through complex state transitions. Invalid transitions must be prevented and every change audited.",
    relatedModules: ["order-management"],
  },
  {
    title: "Refund Handling",
    description: "Partial refunds, inventory restocking, and payment gateway coordination must all succeed or fail together.",
    relatedModules: ["returns-refunds", "payment-gateway", "inventory-system"],
  },
  {
    title: "Database Consistency",
    description: "Cross-collection operations (order + inventory + payment) need transaction guarantees to prevent data corruption.",
    relatedModules: ["order-management", "inventory-system", "payment-gateway"],
  },
  {
    title: "Search Scalability",
    description: "Full-text search with faceted filtering must remain fast as the catalog grows. Indexing strategy is critical.",
    relatedModules: ["search-discovery", "product-catalog"],
  },
  {
    title: "Authentication Security",
    description: "Session management, token rotation, CSRF protection, and secure password storage across customer and admin contexts.",
    relatedModules: ["auth", "admin-operations"],
  },
  {
    title: "Cache Invalidation",
    description: "Product and pricing caches must invalidate correctly on updates. Stale prices in cart or checkout break trust.",
    relatedModules: ["product-catalog", "pricing-engine"],
  },
];

// ── Architecture Layers ─────────────────────────────────────

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    label: "Frontend",
    description: "Server-rendered React with client interactivity where needed.",
    items: ["Next.js 16", "TanStack Start", "React 19", "TypeScript", "Tailwind CSS v4"],
    color: "#a8ff3e",
  },
  {
    label: "API Layer",
    description: "RESTful API routes with validation, rate limiting, and auth middleware.",
    items: ["Route Handlers", "Server Functions", "Zod Validation", "Auth Middleware"],
    color: "#39ff8e",
  },
  {
    label: "Business Logic",
    description: "Domain-specific logic for pricing, inventory, orders, and payments.",
    items: ["Pricing Engine", "Inventory Management", "Order State Machine", "Payment Processing"],
    color: "#60a5fa",
  },
  {
    label: "Data Layer",
    description: "Database access with ORM, transactions, and query optimization.",
    items: ["PostgreSQL", "Supabase", "Row-Level Security", "PostGIS", "SQL Migrations"],
    color: "#f59e0b",
  },
  {
    label: "External Services",
    description: "Third-party integrations for payments, media, and delivery.",
    items: ["Razorpay", "Supabase Storage", "WhatsApp", "Google Maps"],
    color: "#ef4444",
  },
];

// ── Engineering Principles ──────────────────────────────────

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    title: "Server-Side Source of Truth",
    description: "All critical calculations — pricing, inventory, discounts — happen server-side. The client displays, the server decides.",
  },
  {
    title: "Secure Payments",
    description: "Payment processing follows gateway best practices. No raw card data touches the server. Webhooks are verified.",
  },
  {
    title: "Idempotent Operations",
    description: "Every write operation can be safely retried. Network failures never cause duplicate charges or orders.",
  },
  {
    title: "Consistent Inventory",
    description: "Stock operations use atomic updates. Reservations have timeouts. Overselling is prevented at the database level.",
  },
  {
    title: "Validated Inputs",
    description: "Every API endpoint validates input with Zod schemas. Invalid data is rejected before it reaches business logic.",
  },
  {
    title: "Proper Authorization",
    description: "Role-based access control on every protected route. Admin operations require elevated permissions.",
  },
  {
    title: "Observable Systems",
    description: "Structured logging, error tracking, and audit trails make debugging production issues possible.",
  },
  {
    title: "Performance-First UX",
    description: "Server-side rendering, optimistic updates, and strategic caching keep the experience fast for customers.",
  },
  {
    title: "Maintainable Architecture",
    description: "Clear separation of concerns. Business logic isolated from framework code. Easy to test, easy to change.",
  },
];
