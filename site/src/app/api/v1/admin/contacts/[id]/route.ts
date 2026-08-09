import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const updateSchema = z.object({
  status: z.enum(["UNREAD", "READ", "REPLIED", "ARCHIVED"]),
});

export const PUT = withAuth(async (req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);

    const body = await req.json();
    const result = updateSchema.safeParse(body);
    if (!result.success) return errorResponse("Validation failed.", 400);

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { status: result.data.status },
    });

    return successResponse(message);
  } catch (error) {
    console.error("Contact PUT error:", error);
    return errorResponse("Failed to update message.", 500);
  }
});

export const DELETE = withAuth(async (_req: NextRequest, _ctx, params) => {
  const id = params?.id;
  if (!id) return errorResponse("Missing id.", 400);
  await prisma.contactMessage.update({ where: { id }, data: { status: "ARCHIVED" } });
  return successResponse({ archived: true });
});
