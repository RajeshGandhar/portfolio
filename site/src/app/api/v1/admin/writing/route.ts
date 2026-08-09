import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse, paginatedResponse } from "@/lib/api-auth";
import { blogPostSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";
import { slugify, estimateReadingTime } from "@/lib/utils";

export const GET = withAuth(async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page") || "1"));
    const pageSize = Number(searchParams.get("pageSize") || "20");
    const status = searchParams.get("status") || undefined;

    const where = status ? { status: status as never } : {};

    const [posts, total] = await Promise.all([
      prisma.blogPost.findMany({
        where,
        orderBy: [{ createdAt: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          slug: true,
          title: true,
          excerpt: true,
          status: true,
          tags: true,
          category: true,
          readingTime: true,
          publishedAt: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      prisma.blogPost.count({ where }),
    ]);

    return paginatedResponse(posts, total, page, pageSize);
  } catch (error) {
    console.error("Writing GET error:", error);
    return errorResponse("Failed to fetch posts.", 500);
  }
});

export const POST = withAuth(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = blogPostSchema.safeParse(body);
    if (!result.success) return errorResponse("Validation failed.", 400);

    const data = result.data;
    const slug = data.slug || slugify(data.title);
    const existing = await prisma.blogPost.findUnique({ where: { slug } });
    if (existing) return errorResponse("Slug already exists.", 409);

    const readingTime = estimateReadingTime(data.content);
    const publishedAt =
      data.status === "PUBLISHED" && !data.publishedAt
        ? new Date()
        : data.publishedAt
        ? new Date(data.publishedAt)
        : null;

    const post = await prisma.blogPost.create({
      data: {
        ...data,
        slug,
        readingTime,
        publishedAt,
        scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,
      },
    });

    return successResponse(post, 201);
  } catch (error) {
    console.error("Writing POST error:", error);
    return errorResponse("Failed to create post.", 500);
  }
});
