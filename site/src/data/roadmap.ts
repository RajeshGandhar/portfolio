import type { ProjectStatus } from "@/types";

// ============================================================
// ENGINEERING ROADMAP DATA
// These are PLANNED projects — not yet built.
// Listed to communicate direction, not inflate claims.
// ============================================================

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  status: Extract<ProjectStatus, "PLANNED" | "IN_DEVELOPMENT">;
  tags: string[];
  features: string[];
  systemAreas?: string[];
  targetYear?: string;
}

export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    id: "multi-vendor",
    title: "Multi-Vendor Commerce Platform",
    description:
      "A production-grade multi-vendor marketplace with vendor onboarding, dashboards, product catalog, SKU management, inventory, orders, commissions, and analytics. The goal is to understand and implement the full complexity of a real marketplace architecture.",
    status: "PLANNED",
    tags: ["Marketplace", "Multi-Vendor", "Commerce", "System Design"],
    features: [
      "Vendor onboarding, KYC, and dashboard",
      "Product variants and SKU management per vendor",
      "Order routing and vendor-level fulfillment",
      "Commission calculation and payout system",
      "Admin controls: approval, moderation, analytics",
      "Vendor isolation at the data and API layer",
    ],
    systemAreas: [
      "Vendor data isolation",
      "Inventory management",
      "Order routing",
      "Commission engine",
      "Returns & refunds",
      "Marketplace admin",
    ],
    targetYear: "2026–2027",
  },
  {
    id: "ai-commerce",
    title: "AI Commerce Engine",
    description:
      "An AI-powered commerce layer with natural-language product search, personalized recommendations, review summarization, and RAG-based product knowledge. Exploring how LLMs and vector search can improve commerce discovery and conversion.",
    status: "PLANNED",
    tags: ["AI", "Commerce", "RAG", "LLM", "Vector Search", "Semantic Search"],
    features: [
      "Natural language product search (semantic + hybrid)",
      "AI-powered product recommendations",
      "Review summarization via LLM",
      "RAG-based product knowledge base",
      "AI shopping assistant",
      "Product comparison engine",
    ],
    systemAreas: [
      "Semantic search",
      "Vector embeddings",
      "RAG pipeline",
      "LLM integration",
      "Recommendation engine",
      "Review intelligence",
    ],
    targetYear: "2027",
  },
];
