import { NextResponse } from "next/server";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  ACCESS_COOKIE_PATH,
  REFRESH_COOKIE_PATH,
  authCookieOptions,
} from "@/lib/auth";

export async function POST() {
  const response = NextResponse.redirect(
    new URL("/login", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    { status: 303 } // 303 so the browser follows with GET, not POST.
  );

  // Both cookies must be cleared with the same path they were set
  // with. The previous implementation called cookies.delete() with no
  // path, which cannot clear the refresh cookie scoped to /api/auth —
  // it survived logout and stayed valid for its full 7 days.
  response.cookies.set(ACCESS_COOKIE, "", authCookieOptions(ACCESS_COOKIE_PATH, 0));
  response.cookies.set(REFRESH_COOKIE, "", authCookieOptions(REFRESH_COOKIE_PATH, 0));

  return response;
}
