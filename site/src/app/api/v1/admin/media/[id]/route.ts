import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

export const DELETE = withAuth(async (_req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);

    // TODO: Delete from Supabase Storage as well
    await prisma.media.delete({ where: { id } });
    return successResponse({ deleted: true });
  } catch (error) {
    console.error("Media DELETE error:", error);
    return errorResponse("Failed to delete media.", 500);
  }
});
