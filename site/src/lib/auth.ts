import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { JWT_SECRET } from "@/lib/jwt-secret";

const ACCESS_TOKEN_EXPIRY = "15m";
const REFRESH_TOKEN_EXPIRY = "7d";

export const ACCESS_TOKEN_MAX_AGE = 60 * 15; // 15 minutes
export const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

// Cookie paths live here so every route agrees on them. They
// previously disagreed: setAuthCookies() scoped the refresh cookie
// to "/api/auth/refresh" while the login route used "/api/auth",
// and logout deleted it with no path at all — which silently failed
// to clear it, because a Set-Cookie deletion only matches when the
// path matches.
export const ACCESS_COOKIE = "access_token";
export const REFRESH_COOKIE = "refresh_token";
export const ACCESS_COOKIE_PATH = "/";

// Scoped to /api/auth so the refresh token is sent only to the two
// endpoints that need it — refresh and logout — and never on ordinary
// page or admin API requests.
export const REFRESH_COOKIE_PATH = "/api/auth";

/** Shared cookie flags. httpOnly keeps tokens out of client JS. */
export function authCookieOptions(path: string, maxAge: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
    maxAge,
    path,
  };
}

export interface JWTPayload {
  sub: string;
  email: string;
  role: string;
  type: "access" | "refresh";
}

export async function signToken(
  payload: Omit<JWTPayload, "type">,
  type: "access" | "refresh"
): Promise<string> {
  return new SignJWT({ ...payload, type })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(type === "access" ? ACCESS_TOKEN_EXPIRY : REFRESH_TOKEN_EXPIRY)
    .sign(JWT_SECRET);
}

export async function verifyToken(token: string): Promise<JWTPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as JWTPayload;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<JWTPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ACCESS_COOKIE)?.value;
  if (!token) return null;
  const payload = await verifyToken(token);
  // A refresh token must never satisfy an access check.
  return payload?.type === "access" ? payload : null;
}

export async function setAuthCookies(
  accessToken: string,
  refreshToken: string
): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.set(
    ACCESS_COOKIE,
    accessToken,
    authCookieOptions(ACCESS_COOKIE_PATH, ACCESS_TOKEN_MAX_AGE)
  );

  cookieStore.set(
    REFRESH_COOKIE,
    refreshToken,
    authCookieOptions(REFRESH_COOKIE_PATH, REFRESH_TOKEN_MAX_AGE)
  );
}

export async function clearAuthCookies(): Promise<void> {
  const cookieStore = await cookies();
  // Deleting must repeat the original path, or the browser keeps the cookie.
  cookieStore.set(ACCESS_COOKIE, "", authCookieOptions(ACCESS_COOKIE_PATH, 0));
  cookieStore.set(REFRESH_COOKIE, "", authCookieOptions(REFRESH_COOKIE_PATH, 0));
}

export function isAdminEmail(email: string): boolean {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) return false;
  return email.toLowerCase() === adminEmail.toLowerCase();
}

const BCRYPT_HASH = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/;

/**
 * Returns the admin password hash, or null if it is missing or
 * malformed.
 *
 * The format check is not paranoia. A bcrypt hash starts `$2b$12$`,
 * and dotenv performs variable expansion on unescaped `$`, so a hash
 * pasted verbatim into an env file silently collapses to an empty
 * string — which is exactly what had happened here. Login failed
 * with "not configured" for every request and nothing pointed at the
 * cause. Escape each `$` as `\$` in .env files, or set the variable
 * directly in the hosting platform where no expansion occurs.
 */
export function getAdminPasswordHash(): string | null {
  const hash = process.env.ADMIN_PASSWORD_HASH;

  if (!hash) {
    console.error(
      "[auth] ADMIN_PASSWORD_HASH is empty or unset. If it is present in " +
        ".env.local, its `$` characters are being expanded — escape them as `\\$`."
    );
    return null;
  }

  if (!BCRYPT_HASH.test(hash)) {
    console.error(
      "[auth] ADMIN_PASSWORD_HASH is set but is not a valid bcrypt hash " +
        `(got ${hash.length} chars). Likely "$" expansion in a .env file — escape each as "\\$".`
    );
    return null;
  }

  return hash;
}
