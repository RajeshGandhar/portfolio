// ============================================================
// IN-MEMORY RATE LIMITER
//
// Extracted from the login route so the logic is testable in
// isolation. The previous inline implementation was inert: new
// entries were stored with `lockedUntil: 0`, and the guard
// `entry.lockedUntil <= now` was therefore true on every request,
// so the counter reset each time and the lockout branch was
// unreachable. Login was effectively unthrottled.
//
// SCOPE — this is a per-instance, in-memory limiter. On a
// serverless platform each cold start gets a fresh map and
// concurrent instances do not share state, so the effective limit
// is "N per instance". That is a meaningful mitigation against
// naive brute force, not a distributed guarantee. Moving to a
// shared store (Redis/Upstash) is the upgrade path; the interface
// below is deliberately small enough to swap behind.
// ============================================================

export interface RateLimitOptions {
  /** Failed attempts permitted before the key is locked. */
  max: number;
  /** Window in which failures accumulate, in ms. */
  windowMs: number;
  /** How long a key stays locked once tripped. Defaults to windowMs. */
  lockMs?: number;
}

export interface RateLimitResult {
  allowed: boolean;
  /** Seconds until the caller may retry. Only set when blocked. */
  retryAfterSec?: number;
  /** Failures recorded in the current window. */
  attempts: number;
}

interface Entry {
  count: number;
  windowStart: number;
  lockedUntil: number;
}

/** Entries idle for longer than this are evicted on sweep. */
const SWEEP_IDLE_MS = 60 * 60 * 1000;
const SWEEP_EVERY = 500;

export class RateLimiter {
  private readonly entries = new Map<string, Entry>();
  private readonly max: number;
  private readonly windowMs: number;
  private readonly lockMs: number;
  private opsSinceSweep = 0;

  constructor({ max, windowMs, lockMs }: RateLimitOptions) {
    this.max = Math.max(1, max);
    this.windowMs = Math.max(1, windowMs);
    this.lockMs = Math.max(1, lockMs ?? windowMs);
  }

  /**
   * Whether `key` may attempt right now. Read-only: this does not
   * consume budget, so a successful login never costs an attempt.
   */
  check(key: string, now: number = Date.now()): RateLimitResult {
    const entry = this.entries.get(key);
    if (!entry) return { allowed: true, attempts: 0 };

    if (entry.lockedUntil > now) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((entry.lockedUntil - now) / 1000)),
        attempts: entry.count,
      };
    }

    // Lock expired, or the window rolled over — the key is clean again.
    if (entry.lockedUntil !== 0 || now - entry.windowStart >= this.windowMs) {
      this.entries.delete(key);
      return { allowed: true, attempts: 0 };
    }

    return { allowed: true, attempts: entry.count };
  }

  /**
   * Records one failed attempt against `key`. Returns the state
   * *after* recording, so the caller can surface a lockout that
   * this very attempt triggered.
   */
  recordFailure(key: string, now: number = Date.now()): RateLimitResult {
    this.maybeSweep(now);
    const entry = this.entries.get(key);

    // Fresh key, expired lock, or expired window: start a new window.
    if (
      !entry ||
      (entry.lockedUntil !== 0 && entry.lockedUntil <= now) ||
      now - entry.windowStart >= this.windowMs
    ) {
      const fresh: Entry = { count: 1, windowStart: now, lockedUntil: 0 };
      if (fresh.count >= this.max) {
        fresh.lockedUntil = now + this.lockMs;
        this.entries.set(key, fresh);
        return {
          allowed: false,
          retryAfterSec: Math.ceil(this.lockMs / 1000),
          attempts: fresh.count,
        };
      }
      this.entries.set(key, fresh);
      return { allowed: true, attempts: fresh.count };
    }

    // Still locked — do not extend the lock, so a client hammering
    // the endpoint cannot lock itself out indefinitely.
    if (entry.lockedUntil > now) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((entry.lockedUntil - now) / 1000)),
        attempts: entry.count,
      };
    }

    entry.count += 1;
    if (entry.count >= this.max) {
      entry.lockedUntil = now + this.lockMs;
      return {
        allowed: false,
        retryAfterSec: Math.ceil(this.lockMs / 1000),
        attempts: entry.count,
      };
    }
    return { allowed: true, attempts: entry.count };
  }

  /** Clears a key. Called on successful authentication. */
  reset(key: string): void {
    this.entries.delete(key);
  }

  /** Test/diagnostic helper. */
  size(): number {
    return this.entries.size;
  }

  /** Evict stale entries so the map cannot grow without bound. */
  private maybeSweep(now: number): void {
    if (++this.opsSinceSweep < SWEEP_EVERY) return;
    this.opsSinceSweep = 0;
    for (const [key, entry] of this.entries) {
      const idle = now - entry.windowStart;
      if (entry.lockedUntil <= now && idle > SWEEP_IDLE_MS) {
        this.entries.delete(key);
      }
    }
  }
}

/**
 * Derives the rate-limit key from connection metadata only.
 *
 * `x-forwarded-for` is client-controllable when the app is reached
 * directly, so this is trusted only because Vercel overwrites it at
 * the edge. Nothing from the request *body* — email, username —
 * is ever used as a key: that would let an attacker rotate the
 * value to sidestep the limit, and would leak whether an account
 * exists by producing different lockout behaviour per identity.
 */
export function getClientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}
