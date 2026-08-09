import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse, paginatedResponse } from "@/lib/api-auth";
import { experienceSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";

export const GET = withAuth(async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page") || "1"));
    const pageSize = Number(searchParams.get("pageSize") || "20");

    const [items, total] = await Promise.all([
      prisma.experience.findMany({
        orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.experience.count(),
    ]);

    return paginatedResponse(items, total, page, pageSize);
  } catch (error) {
    console.error("Experience GET error:", error);
    return errorResponse("Failed to fetch experience.", 500);
  }
});

export const POST = withAuth(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = experienceSchema.safeParse(body);

    if (!result.success) {
      return errorResponse("Validation failed.", 400);
    }

    const data = result.data;
    const item = await prisma.experience.create({
      data: {
        ...data,
        startDate: new Date(data.startDate),
        endDate: data.endDate ? new Date(data.endDate) : null,
      },
    });

    return successResponse(item, 201);
  } catch (error) {
    console.error("Experience POST error:", error);
    return errorResponse("Failed to create experience entry.", 500);
  }
});
