import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { experienceSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";

export const GET = withAuth(async (_req: NextRequest, _ctx, params) => {
  const id = params?.id;
  if (!id) return errorResponse("Missing id.", 400);
  const item = await prisma.experience.findUnique({ where: { id } });
  if (!item) return errorResponse("Not found.", 404);
  return successResponse(item);
});

export const PUT = withAuth(async (req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);

    const body = await req.json();
    const result = experienceSchema.partial().safeParse(body);
    if (!result.success) return errorResponse("Validation failed.", 400);

    const data = result.data;
    const item = await prisma.experience.update({
      where: { id },
      data: {
        ...data,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : null,
      },
    });
    return successResponse(item);
  } catch (error) {
    console.error("Experience PUT error:", error);
    return errorResponse("Failed to update experience.", 500);
  }
});

export const DELETE = withAuth(async (_req: NextRequest, _ctx, params) => {
  const id = params?.id;
  if (!id) return errorResponse("Missing id.", 400);
  await prisma.experience.delete({ where: { id } });
  return successResponse({ deleted: true });
});
