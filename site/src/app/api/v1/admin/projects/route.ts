import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse, paginatedResponse } from "@/lib/api-auth";
import { projectSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

export const GET = withAuth(async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const page = Math.max(1, Number(searchParams.get("page") || "1"));
    const pageSize = Math.min(50, Number(searchParams.get("pageSize") || "20"));
    const status = searchParams.get("status") || undefined;
    const search = searchParams.get("search") || undefined;

    const where = {
      ...(status ? { status: status as never } : {}),
      ...(search ? {
        OR: [
          { title: { contains: search, mode: "insensitive" as const } },
          { shortDescription: { contains: search, mode: "insensitive" as const } },
        ],
      } : {}),
    };

    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        where,
        orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        skip: (page - 1) * pageSize,
        take: pageSize,
        select: {
          id: true,
          slug: true,
          title: true,
          category: true,
          status: true,
          featured: true,
          sortOrder: true,
          technologies: true,
          liveUrl: true,
          coverImage: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      prisma.project.count({ where }),
    ]);

    return paginatedResponse(projects, total, page, pageSize);
  } catch (error) {
    console.error("Projects GET error:", error);
    return errorResponse("Failed to fetch projects.", 500);
  }
});

export const POST = withAuth(async (req: NextRequest) => {
  try {
    const body = await req.json();
    const result = projectSchema.safeParse(body);

    if (!result.success) {
      return errorResponse("Validation failed.", 400);
    }

    const data = result.data;
    const slug = data.slug || slugify(data.title);

    // Check slug uniqueness
    const existing = await prisma.project.findUnique({ where: { slug } });
    if (existing) {
      return errorResponse("A project with this slug already exists.", 409);
    }

    const project = await prisma.project.create({
      data: {
        ...data,
        slug,
        startDate: data.startDate ? new Date(data.startDate) : null,
        endDate: data.endDate ? new Date(data.endDate) : null,
      },
    });

    return successResponse(project, 201);
  } catch (error) {
    console.error("Projects POST error:", error);
    return errorResponse("Failed to create project.", 500);
  }
});
