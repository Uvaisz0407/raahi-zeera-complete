/* eslint-disable @typescript-eslint/no-explicit-any */
let prismaInstance: any;

function createMockPrisma() {
  const handler: ProxyHandler<object> = {
    get(_target, prop) {
      if (prop === "then") return undefined;
      // Return a proxy for any model access
      return new Proxy({}, {
        get(_t, method) {
          return (..._args: any[]) => Promise.resolve(
            method === "findMany" ? [] : 
            method === "count" ? 0 : 
            null
          );
        }
      });
    }
  };
  return new Proxy({}, handler);
}

try {
  const { PrismaClient } = require("@prisma/client");
  const globalForPrisma = globalThis as unknown as { prisma: any };
  prismaInstance = globalForPrisma.prisma ?? new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });
  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prismaInstance;
} catch {
  // Prisma client not generated yet — use mock (safe for build)
  prismaInstance = createMockPrisma();
}

export const prisma = prismaInstance;
