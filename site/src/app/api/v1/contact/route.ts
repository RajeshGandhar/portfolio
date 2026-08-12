import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations";
import { prisma } from "@/lib/prisma";
import { RateLimiter, getClientKey } from "@/lib/rate-limit";

// This endpoint previously validated the payload, logged it to the
// server console and returned 200. Every message a visitor sent was
// discarded while the UI reported "Message sent." Persistence is now
// mandatory: the success response is only produced after the row is
// committed.

const contactLimiter = new RateLimiter({
  max: Number(process.env.CONTACT_RATE_LIMIT_MAX || "3"),
  windowMs: Number(process.env.CONTACT_RATE_LIMIT_WINDOW_MS || "3600000"),
});

export type ContactErrorCode =
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "SERVER_ERROR";

function fail(
  code: ContactErrorCode,
  error: string,
  status: number,
  extra?: Record<string, unknown>,
  headers?: Record<string, string>
) {
  return NextResponse.json({ code, error, ...extra }, { status, headers });
}

export async function POST(req: NextRequest) {
  const key = getClientKey(req.headers);

  const gate = contactLimiter.check(key);
  if (!gate.allowed) {
    const retryAfterSec = gate.retryAfterSec ?? 3600;
    return fail(
      "RATE_LIMITED",
      "You've sent several messages already. Please try again later, or email me directly.",
      429,
      { retryAfterSec },
      { "Retry-After": String(retryAfterSec) }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail("VALIDATION_ERROR", "Invalid request body.", 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    // Field-level messages are safe to return: they come from our
    // own schema, not from the database or the runtime.
    return fail("VALIDATION_ERROR", "Please check the highlighted fields.", 400, {
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
  }

  const { name, email, company, message, honeypot } = parsed.data;

  // Honeypot: a bot filled the hidden field. Return the same shape a
  // human would see so the bot learns nothing, but persist nothing
  // and do not spend the sender's rate-limit budget.
  if (honeypot && honeypot.length > 0) {
    return NextResponse.json({ message: "Message received." }, { status: 200 });
  }

  try {
    const created = await prisma.contactMessage.create({
      data: {
        name,
        email,
        company: company || null,
        message,
        ipAddress: key === "unknown" ? null : key,
        userAgent: req.headers.get("user-agent")?.slice(0, 512) ?? null,
      },
      select: { id: true },
    });

    // Only count against the limit once a message is genuinely
    // stored, so a database outage cannot burn a visitor's quota.
    contactLimiter.recordFailure(key);

    return NextResponse.json(
      { message: "Message received.", id: created.id },
      { status: 200 }
    );
  } catch (error) {
    // Log the real cause server-side; return nothing internal.
    console.error("[contact] Failed to persist message:", error);
    return fail(
      "SERVER_ERROR",
      "We couldn't save your message right now. Please email me directly at rajeshgandhar303@gmail.com.",
      503
    );
  }
}
