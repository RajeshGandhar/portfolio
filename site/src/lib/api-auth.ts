import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import { JWT_SECRET } from "@/lib/jwt-secret";



export interface AuthContext {
  sub: string;
  email: string;
  role: string;
  type: "access" | "refresh";
}

type RouteHandler = (
  req: NextRequest,
  ctx: AuthContext,
  params?: Record<string, string>
) => Promise<NextResponse> | NextResponse;

/**
 * Wraps an API route handler with JWT authentication.
 * Returns 401 if the token is missing or invalid.
 */
export function withAuth(handler: RouteHandler) {
  return async (
    req: NextRequest,
    context?: { params?: Promise<Record<string, string>> }
  ): Promise<NextResponse> => {
    const token = req.cookies.get("access_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    try {
      const { payload } = await jwtVerify(token, JWT_SECRET);
      const authCtx = payload as unknown as AuthContext;

      // A valid signature is not enough. Without these two checks a
      // 7-day refresh token presented as `access_token` would pass
      // every admin route, silently turning a 15-minute session into
      // a week-long one.
      if (authCtx.type !== "access" || authCtx.role !== "admin") {
        return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
      }

      const params = context?.params ? await context.params : undefined;
      return await handler(req, authCtx, params);
    } catch {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
  };
}

export function successResponse<T>(data: T, status = 200): NextResponse {
  return NextResponse.json({ data }, { status });
}

export function errorResponse(message: string, status = 400): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

export function paginatedResponse<T>(
  data: T[],
  total: number,
  page: number,
  pageSize: number
): NextResponse {
  return NextResponse.json({
    data,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  });
}
