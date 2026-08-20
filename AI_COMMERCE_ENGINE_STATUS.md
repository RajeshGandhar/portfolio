# AI Commerce Engine — Repository Status

**Date:** 12 August 2026
**Repository:** `/home/john/ai-commerce-engine` → `github.com/RajeshGandhar/ai-commerce-engine`
**Purpose:** decide whether the portfolio's `PLANNED` status is still accurate.
**Outcome:** **the roadmap was not changed.** This is an assessment only.

---

## 1. Repository status

| | |
|---|---|
| Commits | **2** (`ac9d25a` Initial commit from Create Next App, `db33ccc` "change") |
| Uncommitted changes | **19 files** |
| Branch | `main` |
| Source files | 278 (`.ts`/`.tsx`) |
| README | **unmodified create-next-app boilerplate** |
| Tests | **0** |

The commit history is the weakest signal here: two commits, one of them the scaffold, with 19 files of work sitting uncommitted. Whatever was built has essentially never been recorded in version control.

---

## 2. Tech stack — verified from `package.json`

| Layer | Technology |
|---|---|
| Framework | Next.js 16.3.0, React 19.2.8, TypeScript |
| AI | **`@anthropic-ai/sdk` ^0.116.0** and **`openai` ^7.4.0** |
| Data | Supabase (`@supabase/ssr`, `supabase-js`), **pgvector** |
| State / data | Zustand, TanStack Query |
| Validation | Zod 4 |
| Styling | Tailwind, `clsx`, `tailwind-merge`, lucide-react |

**Models referenced in source:** `claude-haiku-4-5-20251001`, `claude-sonnet-4-6`, `text-embedding-3-small`.

---

## 3. Implemented features

**This is a real implementation, not a scaffold.** Verified by inspection:

### Semantic search (pgvector)
`002_semantic_search.sql` defines a similarity function over `product_embeddings`:
- `VECTOR(1536)` embeddings from `text-embedding-3-small`
- cosine distance via the pgvector `<=>` operator, inverted to similarity
- a `min_similarity` threshold and distance-ordered ranking

This is a genuine vector search implementation, not a keyword search wearing the label.

### Services layer — 11 modules
| Module | What it is |
|---|---|
| `embedding.service.ts` | Embedding generation |
| `hybrid-search.service.ts` | Hybrid keyword + vector retrieval |
| `indexing.service.ts`, `chunking.service.ts` | Content chunking and an indexing pipeline |
| `query-understanding.service.ts` | Natural-language query interpretation |
| `review-summary.service.ts` | LLM review summarisation |
| `conversation.service.ts` | Multi-turn chat state |
| `tool-registry.ts` | Tool definitions for tool-calling |
| `guardrail.service.ts` | Input/output guardrails |
| `prompt-manager.ts` | Centralised prompt management |
| `ai.service.ts` | Provider wrapper |

`guardrail.service.ts`, `prompt-manager.ts` and `tool-registry.ts` are the notable ones — those are things people add when they have actually run an LLM feature in anger, not tutorial artefacts.

### Schema — 13 tables
`products`, `product_variants`, `product_images`, `product_embeddings`, `categories`, `brands`, `reviews`, `review_summaries`, `search_queries`, `indexing_jobs`, `evaluation_cases`, `ai_usage`.

Two deserve attention:
- **`evaluation_cases`** — an evals table. Testing LLM output quality is a step past "call the API".
- **`ai_usage`** — token/cost tracking, which is an operational concern.

### API — 13 routes
`ai/chat` · `ai/search` · `search` · `products` · `products/[slug]` · `products/[slug]/reviews` · `products/[slug]/summary` · `categories` · plus an admin indexing surface (`admin/index/all`, `/process`, `/product/[id]`, `/status`).

### Pages — 4
`/` · `/products` · `/products/[slug]` · `/search` · `/assistant`

---

## 4. Architecture

Next.js App Router with a clean services layer separating AI concerns (`services/ai`) from retrieval (`services/search`), ingestion (`services/indexing`) and commerce (`services/commerce`). Data access is isolated in `lib/supabase`. The layering is better than most side projects.

---

## 5. Tests

**None.** Zero test files. No test runner configured; `package.json` scripts are `dev`, `build`, `start`, `lint`, `type-check`, `seed`, `index-products`.

For a project whose entire value proposition is output quality, having an `evaluation_cases` table but no executable tests is a notable gap.

---

## 6. Deployment — **not deployed**

`ai-commerce-engine.vercel.app` returns HTTP 200, but it is **not this application**:

| Check | Result |
|---|---|
| `<title>` | `Lovable App` |
| `_next/static` references | **0** — not a Next.js build |
| `/products`, `/search`, `/assistant` | **404** |
| `/api/products`, `/api/search` | `NOT_FOUND` |

An unrelated placeholder occupies that subdomain. **No verified deployment of this project exists.**

*(This check was run precisely because an earlier audit wrongly concluded GharBazaar was undeployed by testing the wrong URL. Here the error would have run the other way — a 200 that means nothing.)*

---

## 7. Engineering depth

**Genuinely high for the parts that exist.** Vector search with a real similarity function, hybrid retrieval, an indexing pipeline with job tracking, guardrails, prompt management, tool registry, evals and cost tracking — that is a considered AI-commerce architecture, and it maps directly onto the "AI Commerce" strand of the target positioning.

The weakness is not the engineering. It is that **almost none of it is committed, none of it is tested, and none of it is running anywhere.**

---

## 8. Portfolio readiness — **not ready**

| Criterion | Status |
|---|---|
| Real implementation | ✅ Yes — substantial |
| Relevant to positioning | ✅ Strongly — AI + commerce is the stated 2027 direction |
| Committed to version control | ❌ 2 commits, 19 files uncommitted |
| Tested | ❌ Zero tests |
| Deployed | ❌ Not deployed |
| Documented | ❌ Boilerplate README |
| Verifiable by a recruiter | ❌ Nothing to open, run or read |

A recruiter sent to this repository today would find a scaffold commit, a vague "change" commit, and a create-next-app README. The actual work is invisible.

---

## 9. Recommended status

### Keep `PLANNED` for now — but it is closer to `IN_DEVELOPMENT` than the roadmap implies.

The honest label for what exists is **IN DEVELOPMENT, unreleased**: real code, no history, no tests, no deployment.

I have **not** changed the roadmap, per instruction. Three things would justify promoting it, in order of cost:

1. **Commit the 19 files.** Cheapest and most valuable — it converts invisible work into reviewable work.
2. **Write the README.** What it does, how the retrieval pipeline works, how to run it. The architecture deserves an explanation.
3. **Deploy it,** or add evals that actually execute against `evaluation_cases`.

After (1) and (2) alone, this becomes defensible as a third portfolio project — and it would be the only one demonstrating vector search, RAG-adjacent retrieval and LLM guardrails, which is exactly the gap the current portfolio marks as `PLANNED`.

**Do not claim semantic search, RAG or AI commerce as BUILT until at least the work is committed and something is runnable.** The code existing on one laptop is not evidence a recruiter can act on.
