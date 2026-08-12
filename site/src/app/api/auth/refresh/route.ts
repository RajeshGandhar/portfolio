import { NextRequest, NextResponse } from "next/server";
import {
  signToken,
  verifyToken,
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  ACCESS_COOKIE_PATH,
  ACCESS_TOKEN_MAX_AGE,
  authCookieOptions,
} from "@/lib/auth";
import { RateLimiter, getClientKey } from "@/lib/rate-limit";

// Exchanges a valid refresh token for a fresh access token.
//
// The login route has always issued a refresh token, but the endpoint
// it was scoped to did not exist — so a 15-minute access token had no
// renewal path and the admin was silently signed out mid-edit.
//
// DELIBERATELY NOT ROTATING the refresh token. Rotation without
// server-side revocation buys little: the old token stays valid until
// it expires either way, and re-issuing on every call turns a 7-day
// session into a sliding one that never ends. Keeping the original
// refresh token means the session has a hard ceiling of 7 days from
// login, which is the behaviour that is easiest to reason about and
// bound. Real rotation belongs with a server-side token store.

const refreshLimiter = new RateLimiter({
  max: 30,
  windowMs: 15 * 60 * 1000,
});

function unauthorized(): NextResponse {
  // Always clear the access cookie so a client holding a stale token
  // is not left believing it still has a session.
  const response = NextResponse.json(
    { error: "Session expired. Please sign in again.", code: "UNAUTHENTICATED" },
    { status: 401 }
  );
  response.cookies.set(ACCESS_COOKIE, "", authCookieOptions(ACCESS_COOKIE_PATH, 0));
  return response;
}

export async function POST(req: NextRequest) {
  const key = getClientKey(req.headers);

  // A refresh endpoint is an oracle for guessing tokens if left
  // unmetered, so it gets the same treatment as login.
  const gate = refreshLimiter.check(key);
  if (!gate.allowed) {
    const retryAfterSec = gate.retryAfterSec ?? 900;
    return NextResponse.json(
      { error: "Too many refresh attempts.", code: "RATE_LIMITED" },
      { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
    );
  }

  const token = req.cookies.get(REFRESH_COOKIE)?.value;
  if (!token) {
    refreshLimiter.recordFailure(key);
    return unauthorized();
  }

  // verifyToken checks the signature and expiry.
  const payload = await verifyToken(token);

  // An access token must never be usable to mint another access
  // token, and only an admin may refresh into an admin session.
  if (!payload || payload.type !== "refresh" || payload.role !== "admin") {
    refreshLimiter.recordFailure(key);
    return unauthorized();
  }

  const accessToken = await signToken(
    { sub: payload.sub, email: payload.email, role: payload.role },
    "access"
  );

  const response = NextResponse.json({ message: "Session refreshed." }, { status: 200 });

  // The new token is set as an httpOnly cookie and never returned in
  // the body, so client JavaScript cannot read it.
  response.cookies.set(
    ACCESS_COOKIE,
    accessToken,
    authCookieOptions(ACCESS_COOKIE_PATH, ACCESS_TOKEN_MAX_AGE)
  );

  return response;
}
