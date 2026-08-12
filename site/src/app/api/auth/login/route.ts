import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { signToken, isAdminEmail, getAdminPasswordHash } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";
import { RateLimiter, getClientKey } from "@/lib/rate-limit";

// Keyed on client IP only — never on the submitted email. Keying
// on identity would let an attacker rotate the email to reset the
// limit, and would leak account existence through differing
// lockout behaviour.
const loginLimiter = new RateLimiter({
  max: Number(process.env.LOGIN_RATE_LIMIT_MAX || "5"),
  windowMs: Number(process.env.LOGIN_RATE_LIMIT_WINDOW_MS || "900000"),
});

function lockedResponse(retryAfterSec: number): NextResponse {
  return NextResponse.json(
    {
      error: `Too many login attempts. Try again in ${retryAfterSec} seconds.`,
      code: "RATE_LIMITED",
    },
    { status: 429, headers: { "Retry-After": String(retryAfterSec) } }
  );
}

/** Uniform failure — never distinguishes unknown email from wrong password. */
function invalidCredentials(): NextResponse {
  return NextResponse.json(
    { error: "Invalid credentials.", code: "INVALID_CREDENTIALS" },
    { status: 401 }
  );
}

export async function POST(req: NextRequest) {
  const key = getClientKey(req.headers);

  // Check before doing any work — a locked client gets no signal
  // about whether its credentials would have been valid.
  const gate = loginLimiter.check(key);
  if (!gate.allowed) return lockedResponse(gate.retryAfterSec ?? 60);

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);

    if (!parsed.success) {
      // A malformed payload still counts as an attempt, so the
      // endpoint cannot be probed for free with junk bodies.
      const after = loginLimiter.recordFailure(key);
      if (!after.allowed) return lockedResponse(after.retryAfterSec ?? 60);
      return invalidCredentials();
    }

    const { email, password } = parsed.data;
    // Validated, not just present — see getAdminPasswordHash().
    const passwordHash = getAdminPasswordHash();

    if (!passwordHash) {
      return NextResponse.json(
        { error: "Authentication is not configured.", code: "SERVER_ERROR" },
        { status: 500 }
      );
    }

    // Always run the bcrypt comparison, even for a non-admin email,
    // so response timing does not reveal whether the email matched.
    const emailMatches = isAdminEmail(email);
    const passwordMatches = await bcrypt.compare(password, passwordHash);

    if (!emailMatches || !passwordMatches) {
      const after = loginLimiter.recordFailure(key);
      if (!after.allowed) return lockedResponse(after.retryAfterSec ?? 60);
      return invalidCredentials();
    }

    // Success clears the budget, so a legitimate admin who mistypes
    // a few times is never locked out once they get it right.
    loginLimiter.reset(key);

    const payload = { sub: "admin", email, role: "admin" };
    const [accessToken, refreshToken] = await Promise.all([
      signToken(payload, "access"),
      signToken(payload, "refresh"),
    ]);

    const response = NextResponse.json({ message: "Authenticated." }, { status: 200 });

    response.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 15,
      path: "/",
    });

    response.cookies.set("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/api/auth",
    });

    return response;
  } catch (error) {
    console.error("[auth] Login error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again.", code: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
