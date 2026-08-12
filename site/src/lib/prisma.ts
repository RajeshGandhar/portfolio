import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.warn(
      "[prisma] DATABASE_URL is not set. Database features will not work until configured."
    );
    // Return a proxy that throws at query time instead of at import time.
    // This lets the app build and serve static pages without a database.
    return new Proxy({} as PrismaClient, {
      get(_, prop) {
        if (prop === "then" || typeof prop === "symbol") return undefined;
        throw new Error(
          `DATABASE_URL is not configured. Cannot access prisma.${String(prop)}.`
        );
      },
    });
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter } as ConstructorParameters<typeof PrismaClient>[0]);
}

export const prisma: PrismaClient =
  globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
