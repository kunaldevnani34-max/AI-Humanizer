import "./env";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

const withSsl = (url: string): string => {
  if (/[?&]sslmode=/i.test(url)) {
    return url;
  }
  return `${url}${url.includes("?") ? "&" : "?"}sslmode=require`;
};

/**
 * Render and most PaaS hosts are IPv4-only. Supabase direct hosts
 * (`db.<ref>.supabase.co`) are IPv6-only on the free plan, which surfaces as
 * Prisma P1001 / "Database is unavailable". Rewrite those URLs to the
 * IPv4 session pooler so the same DATABASE_URL works locally and in production.
 */
const toReachableDatabaseUrl = (raw: string): string => {
  const trimmed = raw.trim();
  const alreadyPooled = /pooler\.supabase\.com/i.test(trimmed);
  const direct = trimmed.match(
    /^postgres(?:ql)?:\/\/postgres:([^@]+)@db\.([a-z0-9]+)\.supabase\.co:5432\/([^?]*)(\?.*)?$/i
  );

  if (!alreadyPooled && direct) {
    const password = direct[1];
    const projectRef = direct[2];
    const database = direct[3] || "postgres";
    const poolerHost =
      process.env.SUPABASE_POOLER_HOST?.trim() ||
      "aws-1-ap-northeast-1.pooler.supabase.com";
    return withSsl(
      `postgresql://postgres.${projectRef}:${password}@${poolerHost}:5432/${database}`
    );
  }

  return withSsl(trimmed);
};

const databaseUrl = process.env.DATABASE_URL?.trim();

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL is missing. Add it to server/.env and restart the server."
  );
}

const prismaUrl = toReachableDatabaseUrl(databaseUrl);

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: prismaUrl,
      },
    },
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export const connectDatabase = async (retries = 3): Promise<void> => {
  let lastError: unknown;

  for (let attempt = 1; attempt <= retries; attempt += 1) {
    try {
      await prisma.$connect();
      await prisma.$queryRaw`SELECT 1`;
      return;
    } catch (error) {
      lastError = error;
      console.error(
        `Database connection attempt ${attempt}/${retries} failed:`,
        error instanceof Error ? error.message : error
      );
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
      }
    }
  }

  throw lastError;
};
