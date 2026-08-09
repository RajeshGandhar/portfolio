import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { skillSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";

export const GET = withAuth(async () => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ category: "asc" }, { sortOrder: "asc" }],
    });
    return successResponse(skills);
  } catch (error) {
    console.error("Skills GET error:", error);
    return errorResponse("Failed to fetch skills.", 500);
  }
});

export const POST = withAuth(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = skillSchema.safeParse(body);
    if (!result.success) return errorResponse("Validation failed.", 400);

    const skill = await prisma.skill.create({ data: result.data });
    return successResponse(skill, 201);
  } catch (error) {
    console.error("Skills POST error:", error);
    return errorResponse("Failed to create skill.", 500);
  }
});
