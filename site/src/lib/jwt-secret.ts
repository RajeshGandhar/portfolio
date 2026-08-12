// Single source for the JWT signing key.
//
// This module deliberately imports nothing else: it is used from the
// Edge runtime (proxy.ts) as well as Node route handlers, so it must
// stay free of `next/headers` and other Node-only APIs.
//
// It exists because the three modules that touch JWTs each declared
// their own fallback, and two of them disagreed:
//
//   lib/auth.ts      → "dev-only-insecure-secret-do-not-use-in-production"
//   lib/api-auth.ts  → "change-this-secret-in-production"
//   proxy.ts         → "change-this-secret-in-production"
//
// With JWT_SECRET set they happen to agree, which is why nothing
// broke. With it unset, login would sign tokens that the admin API
// could never verify — every authenticated request would 401 with no
// obvious cause.

const rawSecret = process.env.JWT_SECRET;

if (!rawSecret && process.env.NODE_ENV === "production") {
  throw new Error("JWT_SECRET environment variable is required in production.");
}

/** Shared HMAC key. Never export the raw string. */
export const JWT_SECRET = new TextEncoder().encode(
  rawSecret || "dev-only-insecure-secret-do-not-use-in-production"
);
