import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { projectSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";

type Params = { id: string };

export const GET = withAuth(async (_req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) return errorResponse("Project not found.", 404);

    return successResponse(project);
  } catch (error) {
    console.error("Project GET error:", error);
    return errorResponse("Failed to fetch project.", 500);
  }
});

export const PUT = withAuth(async (req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);

    const body = await req.json();
    const result = projectSchema.partial().safeParse(body);

    if (!result.success) {
      return errorResponse("Validation failed.", 400);
    }

    const data = result.data;
    const project = await prisma.project.update({
      where: { id },
      data: {
        ...data,
        startDate: data.startDate ? new Date(data.startDate) : undefined,
        endDate: data.endDate ? new Date(data.endDate) : undefined,
      },
    });

    return successResponse(project);
  } catch (error) {
    console.error("Project PUT error:", error);
    return errorResponse("Failed to update project.", 500);
  }
});

export const DELETE = withAuth(async (_req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);

    await prisma.project.delete({ where: { id } });
    return successResponse({ deleted: true });
  } catch (error) {
    console.error("Project DELETE error:", error);
    return errorResponse("Failed to delete project.", 500);
  }
});

// Satisfy TS — params type used via withAuth context
export type { Params };
