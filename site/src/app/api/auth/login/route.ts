import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { signToken, setAuthCookies, isAdminEmail } from "@/lib/auth";
import { loginSchema } from "@/lib/validations";

// In-memory rate limiting (use Redis in production)
const loginAttempts = new Map<string, { count: number; lockedUntil: number }>();

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfter?: number } {
  const max = Number(process.env.LOGIN_RATE_LIMIT_MAX || "5");
  const windowMs = Number(process.env.LOGIN_RATE_LIMIT_WINDOW_MS || "900000");
  const now = Date.now();

  const entry = loginAttempts.get(ip);

  if (entry?.lockedUntil && entry.lockedUntil > now) {
    return { allowed: false, retryAfter: Math.ceil((entry.lockedUntil - now) / 1000) };
  }

  if (!entry || entry.lockedUntil <= now) {
    loginAttempts.set(ip, { count: 1, lockedUntil: 0 });
    return { allowed: true };
  }

  entry.count++;

  if (entry.count >= max) {
    entry.lockedUntil = now + windowMs;
    return { allowed: false, retryAfter: Math.ceil(windowMs / 1000) };
  }

  return { allowed: true };
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const { allowed, retryAfter } = checkRateLimit(ip);

  if (!allowed) {
    return NextResponse.json(
      { error: `Too many login attempts. Try again in ${retryAfter} seconds.` },
      {
        status: 429,
        headers: { "Retry-After": String(retryAfter) },
      }
    );
  }

  try {
    const body = await req.json();
    const result = loginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 400 });
    }

    const { email, password } = result.data;

    // Check admin email
    if (!isAdminEmail(email)) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    // Check password hash
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;
    if (!passwordHash) {
      console.error("ADMIN_PASSWORD_HASH environment variable not set.");
      return NextResponse.json({ error: "Admin not configured." }, { status: 500 });
    }

    const passwordValid = await bcrypt.compare(password, passwordHash);
    if (!passwordValid) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    // Issue tokens
    const payload = { sub: "admin", email, role: "admin" };
    const [accessToken, refreshToken] = await Promise.all([
      signToken(payload, "access"),
      signToken(payload, "refresh"),
    ]);

    const response = NextResponse.json({ message: "Authenticated." }, { status: 200 });

    // Set cookies via response (edge-compatible)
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

    // Reset rate limit on success
    loginAttempts.delete(ip);

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
