import { NextRequest, NextResponse } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

export const GET = withAuth(async (_req: NextRequest) => {
  try {
    const [
      totalProjects,
      completedProjects,
      inDevProjects,
      plannedProjects,
      totalExperience,
      totalSkills,
      totalBlogPosts,
      draftPosts,
      unreadContacts,
      totalContacts,
    ] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: "COMPLETED" } }),
      prisma.project.count({ where: { status: "IN_DEVELOPMENT" } }),
      prisma.project.count({ where: { status: "PLANNED" } }),
      prisma.experience.count(),
      prisma.skill.count(),
      prisma.blogPost.count(),
      prisma.blogPost.count({ where: { status: "DRAFT" } }),
      prisma.contactMessage.count({ where: { status: "UNREAD" } }),
      prisma.contactMessage.count(),
    ]);

    return successResponse({
      projects: { total: totalProjects, completed: completedProjects, inDev: inDevProjects, planned: plannedProjects },
      experience: { total: totalExperience },
      skills: { total: totalSkills },
      blog: { total: totalBlogPosts, drafts: draftPosts },
      contacts: { total: totalContacts, unread: unreadContacts },
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return errorResponse("Failed to load dashboard stats.", 500);
  }
});
