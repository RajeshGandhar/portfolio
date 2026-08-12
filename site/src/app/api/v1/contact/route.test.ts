import { describe, it, expect, vi, beforeEach } from "vitest";

// Prisma is mocked at the module boundary: no Postgres is reachable
// in this environment, and these tests are about the route's
// contract — that it persists before reporting success, and that a
// database failure never produces a success response.
const create = vi.fn();
vi.mock("@/lib/prisma", () => ({
  prisma: { contactMessage: { create: (...args: unknown[]) => create(...args) } },
}));

async function post(
  body: unknown,
  headers: Record<string, string> = { "x-forwarded-for": "203.0.113.1" }
) {
  // Imported per-call so each test gets a fresh module registry,
  // and therefore a fresh in-memory rate limiter.
  const { POST } = await import("./route");
  const req = new Request("http://localhost/api/v1/contact", {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  // The route only reads .json() and .headers off the request.
  const res = await POST(req as never);
  return { status: res.status, body: await res.json(), headers: res.headers };
}

const VALID = {
  name: "Priya Sharma",
  email: "priya@example.com",
  company: "Acme Commerce",
  message: "We're hiring a commerce engineer and your VedaGlow case study stood out.",
};

beforeEach(() => {
  vi.resetModules();
  create.mockReset();
});

describe("POST /api/v1/contact", () => {
  it("TEST 1 — a valid message is persisted and only then reported as received", async () => {
    create.mockResolvedValue({ id: "cm_123" });

    const res = await post(VALID);

    expect(create).toHaveBeenCalledTimes(1);
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Message received.");
    expect(res.body.id).toBe("cm_123");

    // The row carries the submitted content plus request metadata.
    const arg = create.mock.calls[0][0] as {
      data: Record<string, unknown>;
    };
    expect(arg.data.name).toBe(VALID.name);
    expect(arg.data.email).toBe(VALID.email);
    expect(arg.data.message).toBe(VALID.message);
    expect(arg.data.ipAddress).toBe("203.0.113.1");
  });

  it("TEST 2 — an invalid email is rejected and nothing is written", async () => {
    const res = await post({ ...VALID, email: "not-an-email" });

    expect(create).not.toHaveBeenCalled();
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
    expect(res.body.fieldErrors.email).toBeTruthy();
  });

  it("TEST 3 — a missing message is rejected and nothing is written", async () => {
    const { message, ...withoutMessage } = VALID;
    void message;
    const res = await post(withoutMessage);

    expect(create).not.toHaveBeenCalled();
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
    expect(res.body.fieldErrors.message).toBeTruthy();
  });

  it("TEST 4 — a honeypot submission is silently accepted but never persisted", async () => {
    const res = await post({ ...VALID, honeypot: "spam-bot-filled-this" });

    // The bot must not learn it was detected...
    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Message received.");
    // ...but nothing reaches the database.
    expect(create).not.toHaveBeenCalled();
  });

  it("TEST 5 — submissions beyond the limit are rate-limited", async () => {
    create.mockResolvedValue({ id: "cm_x" });
    const { POST } = await import("./route");

    const send = async () => {
      const req = new Request("http://localhost/api/v1/contact", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-forwarded-for": "198.51.100.7",
        },
        body: JSON.stringify(VALID),
      });
      const res = await POST(req as never);
      return { status: res.status, body: await res.json(), headers: res.headers };
    };

    // CONTACT_RATE_LIMIT_MAX defaults to 3: the 3rd send trips it.
    const first = await send();
    const second = await send();
    expect(first.status).toBe(200);
    expect(second.status).toBe(200);

    const third = await send();
    const fourth = await send();

    // Whichever call trips the limit, a subsequent one must be refused.
    const refused = [third, fourth].find((r) => r.status === 429);
    expect(refused, "expected a 429 within the first four sends").toBeTruthy();
    expect(refused!.body.code).toBe("RATE_LIMITED");
    expect(refused!.headers.get("Retry-After")).toBeTruthy();
  });

  it("TEST 6 — a database failure returns an error, never a fake success", async () => {
    create.mockRejectedValue(
      new Error("connect ECONNREFUSED 127.0.0.1:5432 — database unreachable")
    );

    const res = await post(VALID);

    expect(create).toHaveBeenCalledTimes(1);
    expect(res.status).toBe(503);
    expect(res.body.code).toBe("SERVER_ERROR");
    // This is the regression that mattered: the old route returned
    // 200 "Message received." with no database write at all.
    expect(res.body.message).toBeUndefined();
  });

  it("TEST 6b — internal error details never reach the client", async () => {
    create.mockRejectedValue(
      new Error("connect ECONNREFUSED 127.0.0.1:5432 at PrismaClient._request")
    );

    const res = await post(VALID);
    const serialized = JSON.stringify(res.body);

    for (const leak of [
      "ECONNREFUSED",
      "127.0.0.1",
      "5432",
      "PrismaClient",
      "_request",
      "stack",
      "Error:",
    ]) {
      expect(serialized, `response must not leak "${leak}"`).not.toContain(leak);
    }
  });

  it("TEST 7 — persistence is what gates the success response", async () => {
    // Success is claimed only after create() resolves. Proven by
    // resolving late: the response must wait for the write.
    let resolved = false;
    create.mockImplementation(async () => {
      await new Promise((r) => setTimeout(r, 20));
      resolved = true;
      return { id: "cm_late" };
    });

    const res = await post(VALID);

    expect(resolved, "create() must have completed before responding").toBe(true);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe("cm_late");
  });

  it("a malformed JSON body is rejected cleanly", async () => {
    const res = await post("{ not json");
    expect(create).not.toHaveBeenCalled();
    expect(res.status).toBe(400);
    expect(res.body.code).toBe("VALIDATION_ERROR");
  });

  it("company is optional and stored as null when omitted", async () => {
    create.mockResolvedValue({ id: "cm_nc" });
    const { company, ...withoutCompany } = VALID;
    void company;

    const res = await post(withoutCompany);

    expect(res.status).toBe(200);
    const arg = create.mock.calls[0][0] as { data: Record<string, unknown> };
    expect(arg.data.company).toBeNull();
  });
});
