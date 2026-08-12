import { describe, it, expect } from "vitest";
import { RateLimiter, getClientKey } from "./rate-limit";

// Time is injected rather than mocked globally, so these tests are
// deterministic and do not depend on wall-clock behaviour.
const T0 = 1_700_000_000_000;

function limiter(max = 5, windowMs = 900_000, lockMs?: number) {
  return new RateLimiter({ max, windowMs, lockMs });
}

describe("RateLimiter", () => {
  it("CASE 1 — first attempt is allowed", () => {
    const rl = limiter();
    expect(rl.check("1.1.1.1", T0)).toMatchObject({ allowed: true, attempts: 0 });
  });

  it("CASE 2 — attempts below the threshold stay allowed", () => {
    const rl = limiter(5);
    // max = 5, so failures 1..4 must not lock.
    for (let i = 1; i <= 4; i++) {
      const res = rl.recordFailure("1.1.1.1", T0 + i);
      expect(res.allowed, `failure #${i} should be allowed`).toBe(true);
      expect(res.attempts).toBe(i);
    }
    expect(rl.check("1.1.1.1", T0 + 5).allowed).toBe(true);
  });

  it("CASE 3 — reaching the threshold locks the key", () => {
    const rl = limiter(5);
    for (let i = 1; i <= 4; i++) rl.recordFailure("1.1.1.1", T0 + i);

    const tripping = rl.recordFailure("1.1.1.1", T0 + 5);
    expect(tripping.allowed).toBe(false);
    expect(tripping.attempts).toBe(5);
    expect(tripping.retryAfterSec).toBe(900);
  });

  it("CASE 4 — requests during the lock are refused", () => {
    const rl = limiter(3, 900_000);
    for (let i = 1; i <= 3; i++) rl.recordFailure("1.1.1.1", T0 + i);

    const midLock = rl.check("1.1.1.1", T0 + 60_000);
    expect(midLock.allowed).toBe(false);
    // ~840s of the 900s lock remain.
    expect(midLock.retryAfterSec).toBeGreaterThan(830);
    expect(midLock.retryAfterSec).toBeLessThanOrEqual(900);
  });

  it("CASE 4b — hammering during a lock does not extend it", () => {
    const rl = limiter(3, 900_000);
    for (let i = 1; i <= 3; i++) rl.recordFailure("1.1.1.1", T0 + i);
    const firstRetry = rl.check("1.1.1.1", T0 + 1_000).retryAfterSec!;

    // 50 more attempts while locked must not push the deadline out.
    for (let i = 0; i < 50; i++) rl.recordFailure("1.1.1.1", T0 + 1_000);

    expect(rl.check("1.1.1.1", T0 + 1_000).retryAfterSec).toBe(firstRetry);
  });

  it("CASE 5 — after the lock expires the key is allowed and the counter resets", () => {
    const rl = limiter(3, 900_000);
    let trippedAt = T0;
    for (let i = 1; i <= 3; i++) {
      trippedAt = T0 + i;
      rl.recordFailure("1.1.1.1", trippedAt);
    }
    expect(rl.check("1.1.1.1", T0 + 1_000).allowed).toBe(false);

    // The lock runs from the failure that tripped it, not from T0.
    const afterLock = trippedAt + 900_000 + 1;
    const res = rl.check("1.1.1.1", afterLock);
    expect(res.allowed).toBe(true);
    expect(res.attempts).toBe(0);

    // And the budget is genuinely full again, not one-from-locked.
    expect(rl.recordFailure("1.1.1.1", afterLock).attempts).toBe(1);
  });

  it("CASE 6 — different keys have independent budgets", () => {
    const rl = limiter(3);
    for (let i = 1; i <= 3; i++) rl.recordFailure("1.1.1.1", T0 + i);

    expect(rl.check("1.1.1.1", T0 + 10).allowed).toBe(false);
    expect(rl.check("2.2.2.2", T0 + 10).allowed).toBe(true);
    expect(rl.check("2.2.2.2", T0 + 10).attempts).toBe(0);
  });

  it("does not lock out permanently — a locked key always recovers", () => {
    const rl = limiter(3, 60_000);
    let now = T0;
    for (let round = 0; round < 3; round++) {
      let trippedAt = now;
      for (let i = 0; i < 3; i++) {
        trippedAt = now + i;
        rl.recordFailure("1.1.1.1", trippedAt);
      }
      expect(rl.check("1.1.1.1", now + 10).allowed).toBe(false);
      now = trippedAt + 60_000 + 1;
      expect(rl.check("1.1.1.1", now).allowed).toBe(true);
    }
  });

  it("the window rolls over — sparse failures never accumulate to a lock", () => {
    const rl = limiter(3, 10_000);
    // One failure per window, repeated: must never trip.
    for (let i = 0; i < 10; i++) {
      const res = rl.recordFailure("1.1.1.1", T0 + i * 10_001);
      expect(res.allowed).toBe(true);
      expect(res.attempts).toBe(1);
    }
  });

  it("reset() clears the budget on successful authentication", () => {
    const rl = limiter(3);
    rl.recordFailure("1.1.1.1", T0);
    rl.recordFailure("1.1.1.1", T0 + 1);
    rl.reset("1.1.1.1");
    expect(rl.check("1.1.1.1", T0 + 2)).toMatchObject({ allowed: true, attempts: 0 });
  });

  it("REGRESSION — the original bug: counter must not reset on every call", () => {
    // The previous implementation stored lockedUntil: 0 and treated
    // `0 <= now` as "expired", resetting count to 1 each request and
    // making the lockout branch unreachable. 100 failures stayed
    // allowed. This asserts that can never silently return.
    const rl = limiter(5);
    let blocked = false;
    for (let i = 1; i <= 100; i++) {
      if (!rl.recordFailure("1.1.1.1", T0 + i).allowed) {
        blocked = true;
        break;
      }
    }
    expect(blocked, "limiter must block within 100 attempts").toBe(true);
  });
});

describe("getClientKey", () => {
  it("prefers the first x-forwarded-for hop", () => {
    const h = new Headers({ "x-forwarded-for": "9.9.9.9, 10.0.0.1, 10.0.0.2" });
    expect(getClientKey(h)).toBe("9.9.9.9");
  });

  it("falls back to x-real-ip", () => {
    expect(getClientKey(new Headers({ "x-real-ip": "8.8.8.8" }))).toBe("8.8.8.8");
  });

  it("returns 'unknown' when no client hint is present", () => {
    expect(getClientKey(new Headers())).toBe("unknown");
  });

  it("never derives the key from request identity fields", () => {
    // Two different users behind one IP share a budget by design;
    // keying on email would let an attacker rotate it to evade the
    // limit and would leak whether an account exists.
    const h = new Headers({ "x-forwarded-for": "5.5.5.5" });
    expect(getClientKey(h)).toBe("5.5.5.5");
  });
});
