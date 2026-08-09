import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { skillSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";

export const PUT = withAuth(async (req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);
    const body = await req.json();
    const result = skillSchema.partial().safeParse(body);
    if (!result.success) return errorResponse("Validation failed.", 400);
    const skill = await prisma.skill.update({ where: { id }, data: result.data });
    return successResponse(skill);
  } catch (error) {
    console.error("Skill PUT error:", error);
    return errorResponse("Failed to update skill.", 500);
  }
});

export const DELETE = withAuth(async (_req: NextRequest, _ctx, params) => {
  const id = params?.id;
  if (!id) return errorResponse("Missing id.", 400);
  await prisma.skill.delete({ where: { id } });
  return successResponse({ deleted: true });
});
