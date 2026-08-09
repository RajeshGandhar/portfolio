import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { blogPostSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";
import { estimateReadingTime } from "@/lib/utils";

export const GET = withAuth(async (_req: NextRequest, _ctx, params) => {
  const id = params?.id;
  if (!id) return errorResponse("Missing id.", 400);
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) return errorResponse("Not found.", 404);
  return successResponse(post);
});

export const PUT = withAuth(async (req: NextRequest, _ctx, params) => {
  try {
    const id = params?.id;
    if (!id) return errorResponse("Missing id.", 400);

    const body = await req.json();
    const result = blogPostSchema.partial().safeParse(body);
    if (!result.success) return errorResponse("Validation failed.", 400);

    const data = result.data;
    const readingTime = data.content ? estimateReadingTime(data.content) : undefined;

    // Auto-set publishedAt when publishing
    let publishedAt: Date | null | undefined;
    if (data.status === "PUBLISHED") {
      const current = await prisma.blogPost.findUnique({ where: { id }, select: { publishedAt: true } });
      publishedAt = current?.publishedAt ?? new Date();
    }

    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        ...data,
        readingTime,
        publishedAt,
        scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : undefined,
      },
    });

    return successResponse(post);
  } catch (error) {
    console.error("Writing PUT error:", error);
    return errorResponse("Failed to update post.", 500);
  }
});

export const DELETE = withAuth(async (_req: NextRequest, _ctx, params) => {
  const id = params?.id;
  if (!id) return errorResponse("Missing id.", 400);
  await prisma.blogPost.delete({ where: { id } });
  return successResponse({ deleted: true });
});
