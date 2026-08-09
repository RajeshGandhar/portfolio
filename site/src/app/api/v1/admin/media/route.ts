import { NextRequest } from "next/server";
import { withAuth, successResponse, errorResponse } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "image/svg+xml",
  "application/pdf",
  "video/mp4",
];

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

export const GET = withAuth(async (req: NextRequest) => {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || undefined;

    const media = await prisma.media.findMany({
      where: search
        ? {
            OR: [
              { originalName: { contains: search, mode: "insensitive" } },
              { alt: { contains: search, mode: "insensitive" } },
            ],
          }
        : undefined,
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    return successResponse(media);
  } catch (error) {
    console.error("Media GET error:", error);
    return errorResponse("Failed to fetch media.", 500);
  }
});

export const POST = withAuth(async (req: NextRequest) => {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) return errorResponse("No file provided.", 400);
    if (!ALLOWED_TYPES.includes(file.type)) {
      return errorResponse(`File type not allowed: ${file.type}`, 400);
    }
    if (file.size > MAX_SIZE_BYTES) {
      return errorResponse("File exceeds 10MB limit.", 400);
    }

    // TODO: Upload to Supabase Storage once credentials are configured
    // const { data, error } = await supabase.storage.from('portfolio').upload(filename, file)
    // For now, return a placeholder response
    const placeholder = {
      id: `temp_${Date.now()}`,
      filename: file.name,
      originalName: file.name,
      url: "",
      mimeType: file.type,
      size: file.size,
      createdAt: new Date().toISOString(),
      note: "Supabase Storage not yet configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to enable uploads.",
    };

    return successResponse(placeholder, 201);
  } catch (error) {
    console.error("Media POST error:", error);
    return errorResponse("Failed to upload media.", 500);
  }
});
