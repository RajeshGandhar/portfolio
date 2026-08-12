import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

export const GET = withAuth(async () => {
  try {
    const settings = await prisma.siteSettings.findMany({
      orderBy: { key: "asc" },
    });
    // Convert array to key-value map for easier frontend consumption
    const map = Object.fromEntries(settings.map((s: { key: string; value: string }) => [s.key, s.value]));
    return successResponse(map);
  } catch (error) {
    console.error("Settings GET error:", error);
    return errorResponse("Failed to fetch settings.", 500);
  }
});

const settingsUpdateSchema = z.record(z.string(), z.string());

export const PUT = withAuth(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = settingsUpdateSchema.safeParse(body);
    if (!result.success) return errorResponse("Validation failed.", 400);

    const updates = Object.entries(result.data);
    await Promise.all(
      updates.map(([key, value]) =>
        prisma.siteSettings.upsert({
          where: { key },
          update: { value },
          create: { key, value, type: "TEXT" },
        })
      )
    );

    return successResponse({ updated: updates.length });
  } catch (error) {
    console.error("Settings PUT error:", error);
    return errorResponse("Failed to update settings.", 500);
  }
});
