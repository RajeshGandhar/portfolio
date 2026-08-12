import { describe, it, expect, beforeEach } from "vitest";
import { SignJWT } from "jose";
import { NextRequest } from "next/server";

/** NextRequest is required: the routes read `req.cookies`, which a
 *  plain Request does not expose. */
function nextRequest(url: string, headers: Record<string, string>) {
  return new NextRequest(new Request(url, { method: "POST", headers }));
}

// Matches the dev fallback in lib/auth.ts. NODE_ENV is not
// "production" under vitest, so no real secret is involved.
const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "dev-only-insecure-secret-do-not-use-in-production"
);

async function mint(
  claims: Record<string, unknown>,
  expiresIn: string | number = "7d"
) {
  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(SECRET);
}

const ADMIN_REFRESH = { sub: "admin", email: "a@b.com", role: "admin", type: "refresh" };

async function post(cookie?: string, ip = "203.0.113.5") {
  const { POST } = await import("./route");
  const headers: Record<string, string> = { "x-forwarded-for": ip };
  if (cookie) headers.cookie = cookie;
  const req = nextRequest("http://localhost/api/auth/refresh", headers);
  const res = await POST(req);
  return { status: res.status, body: await res.json(), headers: res.headers };
}

/** Reads a Set-Cookie entry by name from the response. */
function setCookie(headers: Headers, name: string): string | undefined {
  return headers
    .getSetCookie()
    .find((c) => c.startsWith(`${name}=`));
}

beforeEach(async () => {
  const { vi } = await import("vitest");
  vi.resetModules();
});

describe("POST /api/auth/refresh", () => {
  it("issues a new access token for a valid refresh token", async () => {
    const token = await mint(ADMIN_REFRESH);
    const res = await post(`refresh_token=${token}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Session refreshed.");

    const access = setCookie(res.headers, "access_token");
    expect(access, "an access_token cookie must be set").toBeTruthy();
    expect(access).toContain("HttpOnly");
    expect(access).toContain("SameSite=strict");
    expect(access).toContain("Path=/");
    // 15 minutes.
    expect(access).toMatch(/Max-Age=900\b/);
  });

  it("never returns the token in the response body", async () => {
    const token = await mint(ADMIN_REFRESH);
    const res = await post(`refresh_token=${token}`);

    const serialized = JSON.stringify(res.body);
    expect(serialized).not.toContain("eyJ"); // JWT header prefix
    expect(res.body.accessToken).toBeUndefined();
    expect(res.body.token).toBeUndefined();
  });

  it("rejects a request with no refresh cookie", async () => {
    const res = await post();
    expect(res.status).toBe(401);
    expect(res.body.code).toBe("UNAUTHENTICATED");
  });

  it("rejects an expired refresh token", async () => {
    // Issued and expired in the past.
    const token = await mint(ADMIN_REFRESH, Math.floor(Date.now() / 1000) - 10);
    const res = await post(`refresh_token=${token}`);

    expect(res.status).toBe(401);
    expect(setCookie(res.headers, "access_token")).toMatch(/Max-Age=0\b/);
  });

  it("rejects a token signed with the wrong secret", async () => {
    const wrong = new TextEncoder().encode("a-completely-different-secret-value");
    const token = await new SignJWT(ADMIN_REFRESH)
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(wrong);

    const res = await post(`refresh_token=${token}`);
    expect(res.status).toBe(401);
  });

  it("rejects an ACCESS token presented as a refresh token", async () => {
    // Privilege boundary: an access token must not mint another.
    const token = await mint({ ...ADMIN_REFRESH, type: "access" });
    const res = await post(`refresh_token=${token}`);
    expect(res.status).toBe(401);
    expect(res.body.code).toBe("UNAUTHENTICATED");
  });

  it("rejects a non-admin refresh token", async () => {
    const token = await mint({ ...ADMIN_REFRESH, role: "user" });
    const res = await post(`refresh_token=${token}`);
    expect(res.status).toBe(401);
  });

  it("rejects a malformed token", async () => {
    const res = await post("refresh_token=not-a-jwt");
    expect(res.status).toBe(401);
  });

  it("clears the access cookie when refresh fails", async () => {
    const res = await post("refresh_token=garbage");
    const access = setCookie(res.headers, "access_token");
    expect(access, "a failed refresh must clear the stale access cookie").toBeTruthy();
    expect(access).toMatch(/Max-Age=0\b/);
  });

  it("rate-limits repeated failed refresh attempts", async () => {
    const { POST } = await import("./route");
    const attempt = async () => {
      const req = nextRequest("http://localhost/api/auth/refresh", {
        "x-forwarded-for": "198.51.100.77",
        cookie: "refresh_token=bad",
      });
      return (await POST(req)).status;
    };

    let sawLimit = false;
    for (let i = 0; i < 40; i++) {
      if ((await attempt()) === 429) {
        sawLimit = true;
        break;
      }
    }
    expect(sawLimit, "refresh endpoint must be rate limited").toBe(true);
  });
});

describe("token type boundary", () => {
  it("withAuth rejects a refresh token used as an access token", async () => {
    const { withAuth } = await import("@/lib/api-auth");
    const { NextResponse } = await import("next/server");

    const handler = withAuth(async () => NextResponse.json({ ok: true }));
    const token = await mint(ADMIN_REFRESH);

    const req = nextRequest("http://localhost/api/v1/admin/projects", {
      cookie: `access_token=${token}`,
    });
    const res = await handler(req);

    // Without the type check this returned 200 — a 7-day refresh
    // token would have granted a week of admin API access.
    expect(res.status).toBe(401);
  });

  it("withAuth accepts a genuine admin access token", async () => {
    const { withAuth } = await import("@/lib/api-auth");
    const { NextResponse } = await import("next/server");

    const handler = withAuth(async () => NextResponse.json({ ok: true }));
    const token = await mint({ ...ADMIN_REFRESH, type: "access" }, "15m");

    const req = nextRequest("http://localhost/api/v1/admin/projects", {
      cookie: `access_token=${token}`,
    });
    const res = await handler(req);

    expect(res.status).toBe(200);
  });

  it("withAuth rejects a non-admin access token", async () => {
    const { withAuth } = await import("@/lib/api-auth");
    const { NextResponse } = await import("next/server");

    const handler = withAuth(async () => NextResponse.json({ ok: true }));
    const token = await mint({ ...ADMIN_REFRESH, type: "access", role: "user" }, "15m");

    const req = nextRequest("http://localhost/api/v1/admin/projects", {
      cookie: `access_token=${token}`,
    });
    const res = await handler(req);

    expect(res.status).toBe(401);
  });

  it("withAuth rejects a request with no cookie at all", async () => {
    const { withAuth } = await import("@/lib/api-auth");
    const { NextResponse } = await import("next/server");

    const handler = withAuth(async () => NextResponse.json({ ok: true }));
    const req = nextRequest("http://localhost/api/v1/admin/projects", {});
    const res = await handler(req);

    expect(res.status).toBe(401);
  });
});
