import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse, paginatedResponse } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

export const GET = withAuth(async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page") || "1"));
    const pageSize = Number(searchParams.get("pageSize") || "20");
    const status = searchParams.get("status") || undefined;

    const where = status ? { status: status as never } : {};

    const [messages, total] = await Promise.all([
      prisma.contactMessage.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.contactMessage.count({ where }),
    ]);

    return paginatedResponse(messages, total, page, pageSize);
  } catch (error) {
    console.error("Contacts GET error:", error);
    return errorResponse("Failed to fetch messages.", 500);
  }
});
