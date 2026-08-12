import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { JWT_SECRET } from "@/lib/jwt-secret";



const ADMIN_PATHS = ["/admin"];
const PUBLIC_ADMIN_PATHS = ["/login"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Only protect /admin/* routes (not /login)
  const isAdminPath = ADMIN_PATHS.some((p) => pathname.startsWith(p));
  const isPublicAdminPath = PUBLIC_ADMIN_PATHS.some((p) => pathname === p);

  if (!isAdminPath || isPublicAdminPath) {
    return NextResponse.next();
  }

  // Check access token
  const token = req.cookies.get("access_token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);

    // Only an access token issued to an admin may reach /admin/*.
    if (payload.type !== "access" || payload.role !== "admin") {
      const response = NextResponse.redirect(new URL("/login", req.url));
      response.cookies.delete("access_token");
      return response;
    }

    return NextResponse.next();
  } catch {
    // Token invalid or expired — redirect to login
    const response = NextResponse.redirect(new URL("/login", req.url));
    response.cookies.delete("access_token");
    return response;
  }
}

export const config = {
  matcher: ["/admin/:path*"],
};
