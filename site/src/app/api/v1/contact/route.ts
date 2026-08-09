import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";

// In-memory rate limit store (use Redis in production)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const max = Number(process.env.CONTACT_RATE_LIMIT_MAX || "3");
  const windowMs = Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS || "3600000");
  const now = Date.now();

  const entry = rateLimitMap.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs });
    return false;
  }
  if (entry.count >= max) return true;
  entry.count++;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many messages. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();

    // Validate input
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid input", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, company, message, honeypot } = result.data;

    // Honeypot check
    if (honeypot && honeypot.length > 0) {
      // Silently return success to bots
      return NextResponse.json({ message: "Message received." }, { status: 200 });
    }

    // Store in database when Supabase is connected
    // For now, log and attempt EmailJS notification
    console.log("Contact form submission:", { name, email, company, message: message.slice(0, 100) });

    // TODO: Store in DB via Prisma once DATABASE_URL is configured
    // await prisma.contactMessage.create({
    //   data: { name, email, company, message, ipAddress: ip, userAgent: req.headers.get('user-agent') || '' }
    // });

    return NextResponse.json({ message: "Message received." }, { status: 200 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
